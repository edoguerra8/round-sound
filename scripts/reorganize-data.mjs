// One-off data reorganization: merge duplicate rooms, rename Italian ids/titles
// to English, drop the unused `grid` field, remap samples.json, and emit
// src/data/redirects.json (old id -> new id) for client-side redirects.
import fs from "node:fs";
import path from "node:path";

const GENRES_DIR = "src/data/genres";
const SAMPLES = "src/data/samples.json";

// loser -> winner (winner keeps id, title, palette, intro)
const MERGES = [
  ["neo-psichedelia", "neo-psychedelia"],
  ["berlin-school", "berlin-school-kosmische"],
  ["cool-jazz", "cool-jazz-west-coast"],
  ["idm", "idm-braindance"],
  ["indie-folk-2010s", "indie-folk"],
  ["tropicalia", "mpb-tropicalia"],
  ["alternative-rnb", "alternative-r-b"],
];

// old id -> [new id, new English title]
const RENAMES = {
  "africa-occidentale-griot-mbalax": ["west-africa-griot-mbalax", "West Africa: Griot & Mbalax"],
  "alternative-anni-80": ["80s-alternative", "'80s Alternative"],
  "anatolian-rock-musica-turca": ["anatolian-rock-turkish-music", "Anatolian Rock & Turkish Music"],
  "barocca": ["baroque", "Baroque"],
  "blues-moderno-revival": ["modern-blues-revival", "Modern Blues & Revival"],
  "brasile-funk-boogie-oltre": ["brazil-funk-boogie-beyond", "Brazil: Funk, Boogie & Beyond"],
  "breakcore-hardcore-digitale": ["breakcore-digital-hardcore", "Breakcore & Digital Hardcore"],
  "canzone-d-autore-italiana": ["italian-singer-songwriters", "Italian Singer-Songwriters"],
  "chanson-francaise": ["french-chanson", "French Chanson"],
  "chicago-blues-elettrico": ["electric-chicago-blues", "Electric Chicago Blues"],
  "cina-asia-orientale": ["china-east-asia", "China & East Asia"],
  "classica-indiana": ["indian-classical", "Indian Classical"],
  "classicismo": ["classical-era", "The Classical Era"],
  "colonne-sonore": ["film-scores", "Film Scores"],
  "contemporanea": ["contemporary-classical", "Contemporary Classical"],
  "country-classico-honky-tonk": ["classic-country-honky-tonk", "Classic Country & Honky Tonk"],
  "desert-blues-musica-tuareg": ["desert-blues-tuareg", "Desert Blues & Tuareg Music"],
  "ecm-jazz-europeo": ["ecm-european-jazz", "ECM & European Jazz"],
  "folk-nordico-scandinavo": ["nordic-folk", "Nordic & Scandinavian Folk"],
  "folk-revival-americano": ["american-folk-revival", "American Folk Revival"],
  "gamelan-sud-est-asiatico": ["gamelan-southeast-asia", "Gamelan & Southeast Asia"],
  "giappone-rock-sperimentazione": ["japan-rock-experimental", "Japan: Rock & Experimentation"],
  "heavy-metal-classico-nwobhm": ["classic-heavy-metal-nwobhm", "Classic Heavy Metal & NWOBHM"],
  "hip-hop-internazionale": ["international-hip-hop", "International Hip-Hop"],
  "impressionismo-primo-900": ["impressionism-early-20th-century", "Impressionism & Early 20th Century"],
  "indie-rock-anni-2000": ["2000s-indie-rock", "2000s Indie Rock"],
  "indie-rock-anni-90": ["90s-indie-rock", "'90s Indie Rock"],
  "jazz-contemporaneo-uk-jazz": ["contemporary-uk-jazz", "Contemporary & UK Jazz"],
  "jump-blues-r-b-primordiale": ["jump-blues-early-rb", "Jump Blues & Early R&B"],
  "k-pop-corea": ["k-pop-korea", "K-Pop & Korea"],
  "medievale-rinascimentale": ["medieval-renaissance", "Medieval & Renaissance"],
  "metalcore-affini": ["metalcore", "Metalcore"],
  "minimalismo": ["minimalism", "Minimalism"],
  "modernismo-avanguardie": ["modernism-avant-garde", "Modernism & the Avant-Garde"],
  "musica-araba-classica-tarab": ["arabic-classical-tarab", "Arabic Classical & Tarab"],
  "musica-celtica": ["celtic-music", "Celtic Music"],
  "musica-persiana": ["persian-music", "Persian Music"],
  "musique-concrete-elettroacustica": ["musique-concrete-electroacoustic", "Musique concrète & Electroacoustic"],
  "nord-africa-rai-gnawa": ["north-africa-rai-gnawa", "North Africa: Raï & Gnawa"],
  "nueva-cancion-folklore-andino": ["nueva-cancion-andean-folk", "Nueva Canción & Andean Folk"],
  "outsider-lo-fi-sperimentale": ["outsider-lo-fi", "Outsider & Lo-fi Experimental"],
  "pionieri-library-music": ["pioneers-library-music", "Pioneers & Library Music"],
  "pop-rock-italiano": ["italian-pop-rock", "Italian Pop & Rock"],
  "r-b-anni-90": ["90s-rb", "'90s R&B"],
  "rebetiko-musica-greca": ["rebetiko-greek-music", "Rebetiko & Greek Music"],
  "rock-contemporaneo-2010": ["contemporary-rock-2010s", "Contemporary Rock (2010s–)"],
  "rock-psichedelico": ["psychedelic-rock", "Psychedelic Rock"],
  "romanticismo": ["romanticism", "Romanticism"],
  "sacra-corale": ["sacred-choral", "Sacred & Choral"],
  "singer-songwriter-anni-70": ["70s-singer-songwriter", "'70s Singer-Songwriters"],
  "sudafrica-township-jazz": ["south-africa-township-jazz", "South Africa: Township & Jazz"],
  "surf-strumentale": ["surf-instrumental", "Surf & Instrumental"],
  "zouk-kompa-antille": ["zouk-kompa-antilles", "Zouk, Kompa & the Antilles"],
};

const load = (id) => JSON.parse(fs.readFileSync(path.join(GENRES_DIR, `${id}.json`), "utf8"));
const save = (id, data) =>
  fs.writeFileSync(path.join(GENRES_DIR, `${id}.json`), JSON.stringify(data, null, 1) + "\n");

const norm = (s) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
const key = (a) => `${norm(a.artist)}|${norm(a.title)}`;

const redirects = {}; // old id -> new id
const report = [];

// ---- 1. merges ----
for (const [loserId, winnerId] of MERGES) {
  const winner = load(winnerId);
  const loser = load(loserId);
  const seen = new Map(winner.albums.map((a) => [key(a), a]));
  const usedIds = new Set(winner.albums.map((a) => a.id));
  let added = 0,
    dups = 0;
  for (const album of loser.albums) {
    const existing = seen.get(key(album));
    if (existing) {
      dups++;
      // borrow artwork/blurb when the winner's copy is missing them
      if (!existing.artworkUrl && album.artworkUrl) existing.artworkUrl = album.artworkUrl;
      if (!existing.blurb && album.blurb) existing.blurb = album.blurb;
      continue;
    }
    const copy = { ...album };
    delete copy.startHere; // a room keeps a single START HERE (the winner's)
    while (usedIds.has(copy.id)) copy.id = `${copy.id}-2`;
    usedIds.add(copy.id);
    seen.set(key(copy), copy);
    winner.albums.push(copy);
    added++;
  }
  save(winnerId, winner);
  fs.unlinkSync(path.join(GENRES_DIR, `${loserId}.json`));
  redirects[loserId] = winnerId;
  report.push(`MERGE ${loserId} -> ${winnerId}: +${added} records, ${dups} duplicates folded, now ${winner.albums.length}`);
}

// ---- 2. renames ----
for (const [oldId, [newId, newTitle]] of Object.entries(RENAMES)) {
  const g = load(oldId);
  g.id = newId;
  g.title = newTitle;
  save(newId, g);
  if (newId !== oldId) fs.unlinkSync(path.join(GENRES_DIR, `${oldId}.json`));
  redirects[oldId] = newId;
  report.push(`RENAME ${oldId} -> ${newId} ("${newTitle}")`);
}

// ---- 3. drop unused grid field everywhere ----
for (const file of fs.readdirSync(GENRES_DIR)) {
  const g = JSON.parse(fs.readFileSync(path.join(GENRES_DIR, file), "utf8"));
  let touched = false;
  for (const a of g.albums) if ("grid" in a) (delete a.grid, (touched = true));
  if (touched) save(g.id, g);
}

// ---- 4. remap samples.json global ids ----
const samples = JSON.parse(fs.readFileSync(SAMPLES, "utf8"));
for (const entry of samples) {
  const [gid, aid] = entry.albumId.split(":");
  if (redirects[gid]) entry.albumId = `${redirects[gid]}:${aid}`;
}
fs.writeFileSync(SAMPLES, JSON.stringify(samples, null, 1) + "\n");

// ---- 5. redirects map for the client ----
fs.writeFileSync("src/data/redirects.json", JSON.stringify(redirects, null, 1) + "\n");

console.log(report.join("\n"));
console.log(`\n${fs.readdirSync(GENRES_DIR).length} rooms after reorganization`);
