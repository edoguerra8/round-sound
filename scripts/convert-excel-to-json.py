#!/usr/bin/env python3
"""
Converti Database Musica Excel → 190 JSON per diggers-museum
"""

import openpyxl
import json
import re
from pathlib import Path
from collections import defaultdict
from slugify import slugify  # pip install python-slugify

# Path config
SCRIPT_DIR = Path(__file__).parent
PROJECT_ROOT = SCRIPT_DIR.parent
EXCEL_PATH = PROJECT_ROOT / "musica" / "Database Musica.xlsx"
OUTPUT_DIR = PROJECT_ROOT / "src" / "data" / "genres"

# Le 17 macro-aree della Tassonomia -> wing del museo (id, label, tagline)
# id scelti per coincidere con le family "legacy" già in uso dove possibile
# (jazz, folk, soul-rnb, hiphop, electronic, artist restano invariate)
MACRO_AREA_MAP = {
    "Rock":                        ("rock",         "The Rock Wing",                    "Fuzz, distortion & rebellion"),
    "Metal":                       ("metal",         "The Metal Wing",                   "Heavier, darker, louder"),
    "Punk & Post-Punk":            ("punk",          "The Punk Wing",                    "Three chords, no rules"),
    "Pop":                         ("pop",           "The Pop Wing",                     "Hooks built to last"),
    "Hip-Hop":                     ("hiphop",        "The Hip-Hop Wing",                 "Kick, snare, dictionary"),
    "Elettronica":                 ("electronic",    "The Electronic Wing",              "Machines that dream"),
    "Jazz":                        ("jazz",          "The Jazz Wing",                    "From cool to cosmic"),
    "Blues":                       ("blues",         "The Blues Wing",                   "Twelve bars, one truth"),
    "Soul, Funk & R&B":            ("soul-rnb",      "The Soul, Funk & R&B Wing",        "Gospel gone electric"),
    "Country & Folk":              ("folk",          "The Country & Folk Wing",          "Wood, wire & grief"),
    "Classica":                    ("classical",     "The Classical Wing",               "Centuries of craft"),
    "Reggae & Caraibi":            ("jamaica",       "The Reggae & Caribbean Wing",      "Roots & echo"),
    "America Latina":              ("latin",         "The Latin America Wing",           "Clave & saudade"),
    "Africa":                      ("africa",        "The Africa Wing",                  "Rhythms & spirits"),
    "Asia & Medio Oriente":        ("asia",          "The Asia & Middle East Wing",      "Ancient & electric"),
    "Europa & Mediterraneo":       ("europe",        "The Europe & Mediterranean Wing",  "Old world songs"),
    "Sperimentale & Avanguardia":  ("experimental",  "The Experimental Wing",            "Boundaries pushed"),
}

# Ordine di visualizzazione delle wing (macro-aree Excel)
FAMILY_ORDER = [v[0] for v in MACRO_AREA_MAP.values()]
FAMILY_LABELS = {v[0]: (v[1], v[2]) for v in MACRO_AREA_MAP.values()}

# Mapping paese ISO 2-letter
COUNTRY_MAP = {
    "USA": "us",
    "UK": "gb",
    "Inghilterra": "gb",
    "Irlanda": "ie",
    "Francia": "fr",
    "Germania": "de",
    "Italia": "it",
    "Spagna": "es",
    "Portogallo": "pt",
    "Olanda": "nl",
    "Belgio": "be",
    "Svezia": "se",
    "Norvegia": "no",
    "Danimarca": "dk",
    "Finlandia": "fi",
    "Islanda": "is",
    "Grecia": "gr",
    "Ungheria": "hu",
    "Polonia": "pl",
    "Russia": "ru",
    "Giappone": "jp",
    "Cina": "cn",
    "India": "in",
    "Brasile": "br",
    "Messico": "mx",
    "Argentina": "ar",
    "Cile": "cl",
    "Colombia": "co",
    "Perù": "pe",
    "Bolivia": "bo",
    "Canada": "ca",
    "Australia": "au",
    "Nuova Zelanda": "nz",
    "Sud Africa": "za",
    "Egitto": "eg",
    "Nigeria": "ng",
    "Kenya": "ke",
    "Marocco": "ma",
    "Tunisia": "tn",
    "Turchia": "tr",
    "Iran": "ir",
    "Israele": "il",
    "Libano": "lb",
    "Corea del Sud": "kr",
    "Tailandia": "th",
    "Vietnam": "vn",
    "Indonesia": "id",
    "Malesia": "my",
    "Singapore": "sg",
    "Filippine": "ph",
    "Pakistan": "pk",
    "Bangladesh": "bd",
    "Sri Lanka": "lk",
    "Svezia/USA": "se",  # Primo paese in caso di slash
    "Inghilterra/USA": "gb",
    "Francia/USA": "fr",
    "Germania/USA": "de",
}

def get_country_code(country_str):
    """Estrai codice ISO 2-letter dal paese."""
    if not country_str:
        return "xx"

    # Se contiene slash, prendi il primo
    if "/" in country_str:
        country_str = country_str.split("/")[0].strip()

    return COUNTRY_MAP.get(country_str, "xx")

def slugify_safe(text):
    """Genera slug sicuro."""
    if not text:
        return "unknown"
    slug = slugify(text, separator="-")
    return slug or "unknown"

def main():
    print(f"📖 Leggo {EXCEL_PATH}...")
    wb = openpyxl.load_workbook(EXCEL_PATH)

    # Leggi tassonomia
    ws_tass = wb["Tassonomia"]
    taxonomy = {}  # { genere: macro_area }
    for row in ws_tass.iter_rows(min_row=2, values_only=True):
        macro_area, genere, _, _, _, _, _, _ = row
        if genere:
            taxonomy[genere] = macro_area

    print(f"✅ Tassonomia: {len(taxonomy)} generi")

    # Leggi album e raggruppa per genere
    ws_album = wb["Album"]
    albums_by_genre = defaultdict(list)

    for row in ws_album.iter_rows(min_row=2, values_only=True):
        macro_area, genere, artista, album, anno, paese, tier, essenziale, note, fonte, _, _, _, _, _ = row

        if not genere or not artista or not album:
            continue

        album_entry = {
            "artist": str(artista).strip(),
            "title": str(album).strip(),
            "year": int(anno) if anno else None,
            "country": get_country_code(paese),
            "blurb": str(note).strip() if note else "",
            "startHere": essenziale == "Sì",
            "tier": str(tier).strip() if tier else "C",
        }

        albums_by_genre[genere].append(album_entry)

    print(f"✅ Album: {sum(len(v) for v in albums_by_genre.values())} totali")

    # Genera JSON per ogni genere
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    # Palette color library (ciclo su ~20 palette)
    PALETTES = [
        {"bg": "#fef5e7", "accent": "#d68910", "fg": "#1a1a1a"},
        {"bg": "#f4ecf7", "accent": "#8e44ad", "fg": "#1a1a1a"},
        {"bg": "#ebf5fb", "accent": "#2980b9", "fg": "#1a1a1a"},
        {"bg": "#eafaf1", "accent": "#27ae60", "fg": "#1a1a1a"},
        {"bg": "#fdebd0", "accent": "#e74c3c", "fg": "#1a1a1a"},
        {"bg": "#fef9e7", "accent": "#f39c12", "fg": "#1a1a1a"},
        {"bg": "#f5eef8", "accent": "#9b59b6", "fg": "#1a1a1a"},
        {"bg": "#eaf2f8", "accent": "#3498db", "fg": "#1a1a1a"},
        {"bg": "#e8f8f5", "accent": "#16a085", "fg": "#1a1a1a"},
        {"bg": "#fdf2e9", "accent": "#d35400", "fg": "#1a1a1a"},
    ]

    for idx, (genere, albums) in enumerate(sorted(albums_by_genre.items())):
        # Ordina per tier e essenziale
        tier_order = {"S": 0, "A": 1, "B": 2, "C": 3}
        albums.sort(
            key=lambda x: (
                not x.get("startHere", False),  # startHere prima
                tier_order.get(x.get("tier", "C"), 4),
            )
        )

        # Genera album ID e grid
        for album_idx, album in enumerate(albums):
            album["id"] = slugify_safe(f"{album['artist']} {album['title']}")
            # Grid semplice: posizione sequenziale (d3 lo renderà comunque)
            album["grid"] = {
                "col": (album_idx % 5) + 1,
                "row": (album_idx // 5) + 1,
            }
            # Rimuvi campi temporanei e non definiti nello schema Album
            album.pop("tier", None)
            # appleMusicUrl e artworkUrl rimangono opzionali (non inclusi nel JSON iniziale)

        # Crea genere JSON
        palette = PALETTES[idx % len(PALETTES)]
        macro_area = taxonomy.get(genere, "Altro")
        family_id = MACRO_AREA_MAP.get(macro_area, ("experimental", "", ""))[0]

        genre_data = {
            "id": slugify_safe(genere),
            "title": genere,
            "family": family_id,
            "palette": palette,
            "intro": f"{genere}: {len(albums)} album essenziali.",  # Placeholder
            "albums": albums,
        }

        # Scrivi JSON
        output_file = OUTPUT_DIR / f"{genre_data['id']}.json"
        with open(output_file, "w", encoding="utf-8") as f:
            json.dump(genre_data, f, indent=2, ensure_ascii=False)

        print(f"  ✅ {genre_data['id']}: {len(albums)} album")

    print(f"\n✨ Generati {len(albums_by_genre)} JSON in {OUTPUT_DIR}")

    # Fix family delle room legacy che non collidono con l'Excel (rimappa vecchi id)
    LEGACY_FAMILY_REMAP = {"brazil": "latin", "rock-pop": "rock"}
    for f in OUTPUT_DIR.glob("*.json"):
        data = json.loads(f.read_text(encoding="utf-8"))
        fam = data.get("family")
        if fam in LEGACY_FAMILY_REMAP:
            data["family"] = LEGACY_FAMILY_REMAP[fam]
            f.write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")

    # Genera index.ts (scansiona TUTTI i JSON presenti: Excel + legacy)
    generate_index_ts(PROJECT_ROOT / "src" / "data" / "index.ts", OUTPUT_DIR)

    print(f"📌 Prossimo: npm run build-catalog (enrich-itunes.mjs)")


def generate_index_ts(output_file, genres_dir):
    """Genera src/data/index.ts scansionando tutti i JSON in genres_dir (Excel + legacy)."""

    json_files = sorted(genres_dir.glob("*.json"))

    imports = []
    exports = []

    for f in json_files:
        genere_id = f.stem
        var_name = "".join(word.capitalize() for word in genere_id.split("-"))
        imports.append(f'import {var_name} from "./genres/{genere_id}.json";')
        exports.append(f"  {var_name},")

    imports_str = "\n".join(imports)
    exports_str = "\n".join(exports)

    families_str = ",\n".join(
        f'  {{ id: "{fid}", label: "{FAMILY_LABELS[fid][0]}", tagline: "{FAMILY_LABELS[fid][1]}" }}'
        for fid in FAMILY_ORDER
    )

    content = f'''import type {{ Album, AlbumSamples, GenreMap }} from "../types";

{imports_str}
import samplesData from "./samples.json";

export const GENRES: GenreMap[] = [
{exports_str}
] as GenreMap[];

export const FAMILIES: {{ id: string; label: string; tagline: string }}[] = [
{families_str},
];

const genreIndex = new Map(GENRES.map((g) => [g.id, g]));

export function genreById(id: string): GenreMap | undefined {{
  return genreIndex.get(id);
}}

export function genresOfFamily(family: string): GenreMap[] {{
  return GENRES.filter((g) => g.family === family);
}}

export function allFamilies(): string[] {{
  const families = new Set<string>();
  GENRES.forEach((g) => families.add(g.family as string));
  return Array.from(families).sort();
}}

// Funzioni helper per ricerca e indici globali
export function globalAlbumId(genreId: string, albumId: string): string {{
  return `${{genreId}}:${{albumId}}`;
}}

export function albumByGlobalId(id: string): AlbumRef | undefined {{
  const [genreId, albumId] = id.split(":");
  const genre = genreById(genreId);
  if (!genre) return undefined;
  const album = genre.albums.find((a) => a.id === albumId);
  return album ? {{ genre, album, globalId: id }} : undefined;
}}

export const ALL_ALBUMS: AlbumRef[] = GENRES.flatMap((genre) =>
  genre.albums.map((album) => ({{
    genre,
    album,
    globalId: `${{genre.id}}:${{album.id}}`
  }}))
);

export function yearRange(genre: GenreMap): [number, number] {{
  let min = Infinity,
    max = -Infinity;
  genre.albums.forEach((a) => {{
    if (a.year) {{
      min = Math.min(min, a.year);
      max = Math.max(max, a.year);
    }}
  }});
  return [min === Infinity ? 1900 : min, max === -Infinity ? 2025 : max];
}}

export function samplesFor(albumId: string): SampleLink[] {{
  const sample = SAMPLES.find((s) => s.albumId === albumId);
  return sample?.samples ?? [];
}}

export type SampleLink = {{ direction: "contains_sample" | "sampled_in"; trackTitle: string; byArtist: string; inTrack: string; whoSampledUrl?: string }};

export type AlbumRef = {{ genre: GenreMap; album: Album; globalId: string }};

export const SAMPLES: AlbumSamples[] = samplesData as AlbumSamples[];
'''

    with open(output_file, "w", encoding="utf-8") as f:
        f.write(content)

    print(f"  ✅ Generato {output_file.name} ({len(imports)} generi + helper functions)")

if __name__ == "__main__":
    main()
