import type { Album, AlbumSamples, GenreMap } from "../types";

import AbstractExperimental from "./genres/abstract-experimental.json";
import AbstractHipHop from "./genres/abstract-hip-hop.json";
import AcidRave from "./genres/acid-rave.json";
import AfricaOccidentaleGriotMbalax from "./genres/africa-occidentale-griot-mbalax.json";
import Afrobeat from "./genres/afrobeat.json";
import AfrobeatsAfroPop from "./genres/afrobeats-afro-pop.json";
import AltCountryAmericana from "./genres/alt-country-americana.json";
import AlternativeAnni80 from "./genres/alternative-anni-80.json";
import AlternativeMetal from "./genres/alternative-metal.json";
import AlternativeRB from "./genres/alternative-r-b.json";
import AlternativeRnb from "./genres/alternative-rnb.json";
import AmapianoAfroHouse from "./genres/amapiano-afro-house.json";
import Ambient from "./genres/ambient.json";
import AnarchoCrustPunk from "./genres/anarcho-crust-punk.json";
import AnatolianRockMusicaTurca from "./genres/anatolian-rock-musica-turca.json";
import ArtPop from "./genres/art-pop.json";
import ArtRock from "./genres/art-rock.json";
import AvantFolk from "./genres/avant-folk.json";
import AvantGardeJazz from "./genres/avant-garde-jazz.json";
import BalkanGypsyBrass from "./genres/balkan-gypsy-brass.json";
import Barocca from "./genres/barocca.json";
import BeatBritishInvasion from "./genres/beat-british-invasion.json";
import Bebop from "./genres/bebop.json";
import BedroomPopLoFiPop from "./genres/bedroom-pop-lo-fi-pop.json";
import BerlinSchoolKosmische from "./genres/berlin-school-kosmische.json";
import BerlinSchool from "./genres/berlin-school.json";
import BigBeatBreakbeat from "./genres/big-beat-breakbeat.json";
import BlackMetal from "./genres/black-metal.json";
import BluegrassOldTime from "./genres/bluegrass-old-time.json";
import BluesModernoRevival from "./genres/blues-moderno-revival.json";
import BluesRock from "./genres/blues-rock.json";
import BollywoodFilmi from "./genres/bollywood-filmi.json";
import BoogiePostDisco from "./genres/boogie-post-disco.json";
import BoomBapRevivalUnderground from "./genres/boom-bap-revival-underground.json";
import BoomBap from "./genres/boom-bap.json";
import BossaNova from "./genres/bossa-nova.json";
import BrasileFunkBoogieOltre from "./genres/brasile-funk-boogie-oltre.json";
import BreakcoreHardcoreDigitale from "./genres/breakcore-hardcore-digitale.json";
import BrillBuildingGirlGroups from "./genres/brill-building-girl-groups.json";
import BritishBlues from "./genres/british-blues.json";
import BritishFolkFolkRockUk from "./genres/british-folk-folk-rock-uk.json";
import Britpop from "./genres/britpop.json";
import CalypsoSoca from "./genres/calypso-soca.json";
import CanzoneDAutoreItaliana from "./genres/canzone-d-autore-italiana.json";
import ChamberFolk from "./genres/chamber-folk.json";
import ChamberPop from "./genres/chamber-pop.json";
import ChansonFrancaise from "./genres/chanson-francaise.json";
import ChicagoBluesElettrico from "./genres/chicago-blues-elettrico.json";
import CinaAsiaOrientale from "./genres/cina-asia-orientale.json";
import CityPop from "./genres/city-pop.json";
import ClassicRock from "./genres/classic-rock.json";
import ClassicaIndiana from "./genres/classica-indiana.json";
import Classicismo from "./genres/classicismo.json";
import CloudRapEmoRap from "./genres/cloud-rap-emo-rap.json";
import ColonneSonore from "./genres/colonne-sonore.json";
import ConsciousPolitical from "./genres/conscious-political.json";
import Contemporanea from "./genres/contemporanea.json";
import ContemporaryFolk from "./genres/contemporary-folk.json";
import CoolJazzWestCoast from "./genres/cool-jazz-west-coast.json";
import CoolJazz from "./genres/cool-jazz.json";
import CountryClassicoHonkyTonk from "./genres/country-classico-honky-tonk.json";
import CountrySouthernRock from "./genres/country-southern-rock.json";
import Cumbia from "./genres/cumbia.json";
import DancePopTeenPop from "./genres/dance-pop-teen-pop.json";
import DancehallRagga from "./genres/dancehall-ragga.json";
import DarkAmbient from "./genres/dark-ambient.json";
import DeathMetal from "./genres/death-metal.json";
import DeltaCountryBlues from "./genres/delta-country-blues.json";
import DesertBluesMusicaTuareg from "./genres/desert-blues-musica-tuareg.json";
import Disco from "./genres/disco.json";
import DooWop from "./genres/doo-wop.json";
import DoomMetal from "./genres/doom-metal.json";
import DreamPop from "./genres/dream-pop.json";
import Drill from "./genres/drill.json";
import Drone from "./genres/drone.json";
import Dub from "./genres/dub.json";
import DubstepPostDubstep from "./genres/dubstep-post-dubstep.json";
import EarlyJazzSwing from "./genres/early-jazz-swing.json";
import EcmJazzEuropeo from "./genres/ecm-jazz-europeo.json";
import Electro from "./genres/electro.json";
import ElectropopHyperpop from "./genres/electropop-hyperpop.json";
import EmoMidwestEmo from "./genres/emo-midwest-emo.json";
import EthioJazz from "./genres/ethio-jazz.json";
import Fado from "./genres/fado.json";
import FieldRecordingsSoundArt from "./genres/field-recordings-sound-art.json";
import Flamenco from "./genres/flamenco.json";
import FolkNordicoScandinavo from "./genres/folk-nordico-scandinavo.json";
import FolkRevivalAmericano from "./genres/folk-revival-americano.json";
import FolkRock from "./genres/folk-rock.json";
import FolkVikingMetal from "./genres/folk-viking-metal.json";
import FootworkJuke from "./genres/footwork-juke.json";
import FreakFolkNewWeirdAmerica from "./genres/freak-folk-new-weird-america.json";
import FreeImprovisation from "./genres/free-improvisation.json";
import FreeJazzAvantGarde from "./genres/free-jazz-avant-garde.json";
import FrenchPopYeYe from "./genres/french-pop-ye-ye.json";
import Funk from "./genres/funk.json";
import Fusion from "./genres/fusion.json";
import GamelanSudEstAsiatico from "./genres/gamelan-sud-est-asiatico.json";
import GarageRock from "./genres/garage-rock.json";
import GiapponeRockSperimentazione from "./genres/giappone-rock-sperimentazione.json";
import GlamRock from "./genres/glam-rock.json";
import GlobalClubBass from "./genres/global-club-bass.json";
import GoldenAgeEastCoast from "./genres/golden-age-east-coast.json";
import Gospel from "./genres/gospel.json";
import GothicRockDarkwave from "./genres/gothic-rock-darkwave.json";
import GothicSymphonicMetal from "./genres/gothic-symphonic-metal.json";
import GrimeUkRap from "./genres/grime-uk-rap.json";
import Grindcore from "./genres/grindcore.json";
import Grunge from "./genres/grunge.json";
import HardBop from "./genres/hard-bop.json";
import HardRock from "./genres/hard-rock.json";
import HardcoreHorrorcore from "./genres/hardcore-horrorcore.json";
import HardcorePunk from "./genres/hardcore-punk.json";
import HeartlandRootsRock from "./genres/heartland-roots-rock.json";
import HeavyMetalClassicoNwobhm from "./genres/heavy-metal-classico-nwobhm.json";
import HighlifePalmWine from "./genres/highlife-palm-wine.json";
import HipHopInternazionale from "./genres/hip-hop-internazionale.json";
import House from "./genres/house.json";
import IdmBraindance from "./genres/idm-braindance.json";
import Idm from "./genres/idm.json";
import ImpressionismoPrimo900 from "./genres/impressionismo-primo-900.json";
import IndieFolk2010s from "./genres/indie-folk-2010s.json";
import IndieFolk from "./genres/indie-folk.json";
import IndiePopTwee from "./genres/indie-pop-twee.json";
import IndieRockAnni2000 from "./genres/indie-rock-anni-2000.json";
import IndieRockAnni90 from "./genres/indie-rock-anni-90.json";
import IndustrialEbm from "./genres/industrial-ebm.json";
import IndustrialMetal from "./genres/industrial-metal.json";
import InstrumentalTurntablism from "./genres/instrumental-turntablism.json";
import JPop from "./genres/j-pop.json";
import JShoegaze from "./genres/j-shoegaze.json";
import JazzContemporaneoUkJazz from "./genres/jazz-contemporaneo-uk-jazz.json";
import JazzFusion from "./genres/jazz-fusion.json";
import JazzRapNativeTongues from "./genres/jazz-rap-native-tongues.json";
import JumpBluesRBPrimordiale from "./genres/jump-blues-r-b-primordiale.json";
import JungleDrumNBass from "./genres/jungle-drum-n-bass.json";
import KPopCorea from "./genres/k-pop-corea.json";
import Klezmer from "./genres/klezmer.json";
import Krautrock from "./genres/krautrock.json";
import LatinJazzAfroCuban from "./genres/latin-jazz-afro-cuban.json";
import LatinRockChicano from "./genres/latin-rock-chicano.json";
import LoversRockUkReggae from "./genres/lovers-rock-uk-reggae.json";
import MathRock from "./genres/math-rock.json";
import MedievaleRinascimentale from "./genres/medievale-rinascimentale.json";
import MerengueBachata from "./genres/merengue-bachata.json";
import MetalcoreAffini from "./genres/metalcore-affini.json";
import MinimalMicrohouse from "./genres/minimal-microhouse.json";
import Minimalismo from "./genres/minimalismo.json";
import ModalJazz from "./genres/modal-jazz.json";
import ModernismoAvanguardie from "./genres/modernismo-avanguardie.json";
import MotownNorthernSoul from "./genres/motown-northern-soul.json";
import MpbTropicalia from "./genres/mpb-tropicalia.json";
import MusicaArabaClassicaTarab from "./genres/musica-araba-classica-tarab.json";
import MusicaCeltica from "./genres/musica-celtica.json";
import MusicaPersiana from "./genres/musica-persiana.json";
import MusiqueConcreteElettroacustica from "./genres/musique-concrete-elettroacustica.json";
import NashvilleSoundCountrypolitan from "./genres/nashville-sound-countrypolitan.json";
import NeoPsichedelia from "./genres/neo-psichedelia.json";
import NeoPsychedelia from "./genres/neo-psychedelia.json";
import NeoSoul from "./genres/neo-soul.json";
import NeoclassicaModernaPiano from "./genres/neoclassica-moderna-piano.json";
import NeofolkApocalypticFolk from "./genres/neofolk-apocalyptic-folk.json";
import NewAge from "./genres/new-age.json";
import NewJackSwing from "./genres/new-jack-swing.json";
import NewRomanticSophistiPop from "./genres/new-romantic-sophisti-pop.json";
import NewWave from "./genres/new-wave.json";
import NoWave from "./genres/no-wave.json";
import NoiseJapanoise from "./genres/noise-japanoise.json";
import NoiseRock from "./genres/noise-rock.json";
import NordAfricaRaiGnawa from "./genres/nord-africa-rai-gnawa.json";
import NuDiscoFrenchTouch from "./genres/nu-disco-french-touch.json";
import NuJazzJazztronica from "./genres/nu-jazz-jazztronica.json";
import NuLondonJazz from "./genres/nu-london-jazz.json";
import NuMetal from "./genres/nu-metal.json";
import NuevaCancionFolkloreAndino from "./genres/nueva-cancion-folklore-andino.json";
import OldSchool from "./genres/old-school.json";
import Opera from "./genres/opera.json";
import OutlawCountry from "./genres/outlaw-country.json";
import OutsiderLoFiSperimentale from "./genres/outsider-lo-fi-sperimentale.json";
import PFunkSpaceFunk from "./genres/p-funk-space-funk.json";
import PhillySoul from "./genres/philly-soul.json";
import PionieriLibraryMusic from "./genres/pionieri-library-music.json";
import PlunderphonicsSampledelia from "./genres/plunderphonics-sampledelia.json";
import PopPunk from "./genres/pop-punk.json";
import PopRockItaliano from "./genres/pop-rock-italiano.json";
import PostBop from "./genres/post-bop.json";
import PostHardcore from "./genres/post-hardcore.json";
import PostPunkRevival from "./genres/post-punk-revival.json";
import PostPunk from "./genres/post-punk.json";
import PostRock from "./genres/post-rock.json";
import PowerPop from "./genres/power-pop.json";
import PowerSpeedMetal from "./genres/power-speed-metal.json";
import ProgressiveMetal from "./genres/progressive-metal.json";
import ProgressiveRock from "./genres/progressive-rock.json";
import ProtoPunk from "./genres/proto-punk.json";
import PsychedelicSoul from "./genres/psychedelic-soul.json";
import Punk77 from "./genres/punk-77.json";
import QawwaliSufi from "./genres/qawwali-sufi.json";
import QuietStormSmoothSoul from "./genres/quiet-storm-smooth-soul.json";
import RBAnni90 from "./genres/r-b-anni-90.json";
import RebetikoMusicaGreca from "./genres/rebetiko-musica-greca.json";
import ReggaetonUrbano from "./genres/reggaeton-urbano.json";
import RegionalMexicanoCorridos from "./genres/regional-mexicano-corridos.json";
import RiotGrrrlQueercore from "./genres/riot-grrrl-queercore.json";
import RockContemporaneo2010 from "./genres/rock-contemporaneo-2010.json";
import RockNRollRockabilly from "./genres/rock-n-roll-rockabilly.json";
import RockPsichedelico from "./genres/rock-psichedelico.json";
import Romanticismo from "./genres/romanticismo.json";
import RootsReggae from "./genres/roots-reggae.json";
import RumbaCongoleseSoukous from "./genres/rumba-congolese-soukous.json";
import SacraCorale from "./genres/sacra-corale.json";
import SalsaSonCubano from "./genres/salsa-son-cubano.json";
import Samba from "./genres/samba.json";
import Shoegaze from "./genres/shoegaze.json";
import SingerSongwriterAnni70 from "./genres/singer-songwriter-anni-70.json";
import SkaPunk from "./genres/ska-punk.json";
import SkaRocksteady from "./genres/ska-rocksteady.json";
import SlowcoreSadcore from "./genres/slowcore-sadcore.json";
import SludgePostMetal from "./genres/sludge-post-metal.json";
import SoftRockYachtRock from "./genres/soft-rock-yacht-rock.json";
import SoulJazzJazzFunk from "./genres/soul-jazz-jazz-funk.json";
import Soul from "./genres/soul.json";
import SouthernDeepSoul from "./genres/southern-deep-soul.json";
import SouthernMemphis from "./genres/southern-memphis.json";
import SpaceRock from "./genres/space-rock.json";
import SpiritualJazz from "./genres/spiritual-jazz.json";
import StonerDesertRock from "./genres/stoner-desert-rock.json";
import SudafricaTownshipJazz from "./genres/sudafrica-township-jazz.json";
import SunshineBaroquePop from "./genres/sunshine-baroque-pop.json";
import SurfStrumentale from "./genres/surf-strumentale.json";
import SynthPop from "./genres/synth-pop.json";
import SynthwaveRetrowave from "./genres/synthwave-retrowave.json";
import Tango from "./genres/tango.json";
import Techno from "./genres/techno.json";
import TexasWestCoastBlues from "./genres/texas-west-coast-blues.json";
import ThrashMetal from "./genres/thrash-metal.json";
import TraditionalPopCrooner from "./genres/traditional-pop-crooner.json";
import TranceProgressive from "./genres/trance-progressive.json";
import Trap from "./genres/trap.json";
import TripHopDowntempo from "./genres/trip-hop-downtempo.json";
import Tropicalia from "./genres/tropicalia.json";
import UkGarage2Step from "./genres/uk-garage-2-step.json";
import VaporwaveChillwave from "./genres/vaporwave-chillwave.json";
import VocalJazz from "./genres/vocal-jazz.json";
import WestCoastGFunk from "./genres/west-coast-g-funk.json";
import ZamrockAfroRock from "./genres/zamrock-afro-rock.json";
import ZoukKompaAntille from "./genres/zouk-kompa-antille.json";
import samplesData from "./samples.json";

export const GENRES: GenreMap[] = [
  AbstractExperimental,
  AbstractHipHop,
  AcidRave,
  AfricaOccidentaleGriotMbalax,
  Afrobeat,
  AfrobeatsAfroPop,
  AltCountryAmericana,
  AlternativeAnni80,
  AlternativeMetal,
  AlternativeRB,
  AlternativeRnb,
  AmapianoAfroHouse,
  Ambient,
  AnarchoCrustPunk,
  AnatolianRockMusicaTurca,
  ArtPop,
  ArtRock,
  AvantFolk,
  AvantGardeJazz,
  BalkanGypsyBrass,
  Barocca,
  BeatBritishInvasion,
  Bebop,
  BedroomPopLoFiPop,
  BerlinSchoolKosmische,
  BerlinSchool,
  BigBeatBreakbeat,
  BlackMetal,
  BluegrassOldTime,
  BluesModernoRevival,
  BluesRock,
  BollywoodFilmi,
  BoogiePostDisco,
  BoomBapRevivalUnderground,
  BoomBap,
  BossaNova,
  BrasileFunkBoogieOltre,
  BreakcoreHardcoreDigitale,
  BrillBuildingGirlGroups,
  BritishBlues,
  BritishFolkFolkRockUk,
  Britpop,
  CalypsoSoca,
  CanzoneDAutoreItaliana,
  ChamberFolk,
  ChamberPop,
  ChansonFrancaise,
  ChicagoBluesElettrico,
  CinaAsiaOrientale,
  CityPop,
  ClassicRock,
  ClassicaIndiana,
  Classicismo,
  CloudRapEmoRap,
  ColonneSonore,
  ConsciousPolitical,
  Contemporanea,
  ContemporaryFolk,
  CoolJazzWestCoast,
  CoolJazz,
  CountryClassicoHonkyTonk,
  CountrySouthernRock,
  Cumbia,
  DancePopTeenPop,
  DancehallRagga,
  DarkAmbient,
  DeathMetal,
  DeltaCountryBlues,
  DesertBluesMusicaTuareg,
  Disco,
  DooWop,
  DoomMetal,
  DreamPop,
  Drill,
  Drone,
  Dub,
  DubstepPostDubstep,
  EarlyJazzSwing,
  EcmJazzEuropeo,
  Electro,
  ElectropopHyperpop,
  EmoMidwestEmo,
  EthioJazz,
  Fado,
  FieldRecordingsSoundArt,
  Flamenco,
  FolkNordicoScandinavo,
  FolkRevivalAmericano,
  FolkRock,
  FolkVikingMetal,
  FootworkJuke,
  FreakFolkNewWeirdAmerica,
  FreeImprovisation,
  FreeJazzAvantGarde,
  FrenchPopYeYe,
  Funk,
  Fusion,
  GamelanSudEstAsiatico,
  GarageRock,
  GiapponeRockSperimentazione,
  GlamRock,
  GlobalClubBass,
  GoldenAgeEastCoast,
  Gospel,
  GothicRockDarkwave,
  GothicSymphonicMetal,
  GrimeUkRap,
  Grindcore,
  Grunge,
  HardBop,
  HardRock,
  HardcoreHorrorcore,
  HardcorePunk,
  HeartlandRootsRock,
  HeavyMetalClassicoNwobhm,
  HighlifePalmWine,
  HipHopInternazionale,
  House,
  IdmBraindance,
  Idm,
  ImpressionismoPrimo900,
  IndieFolk2010s,
  IndieFolk,
  IndiePopTwee,
  IndieRockAnni2000,
  IndieRockAnni90,
  IndustrialEbm,
  IndustrialMetal,
  InstrumentalTurntablism,
  JPop,
  JShoegaze,
  JazzContemporaneoUkJazz,
  JazzFusion,
  JazzRapNativeTongues,
  JumpBluesRBPrimordiale,
  JungleDrumNBass,
  KPopCorea,
  Klezmer,
  Krautrock,
  LatinJazzAfroCuban,
  LatinRockChicano,
  LoversRockUkReggae,
  MathRock,
  MedievaleRinascimentale,
  MerengueBachata,
  MetalcoreAffini,
  MinimalMicrohouse,
  Minimalismo,
  ModalJazz,
  ModernismoAvanguardie,
  MotownNorthernSoul,
  MpbTropicalia,
  MusicaArabaClassicaTarab,
  MusicaCeltica,
  MusicaPersiana,
  MusiqueConcreteElettroacustica,
  NashvilleSoundCountrypolitan,
  NeoPsichedelia,
  NeoPsychedelia,
  NeoSoul,
  NeoclassicaModernaPiano,
  NeofolkApocalypticFolk,
  NewAge,
  NewJackSwing,
  NewRomanticSophistiPop,
  NewWave,
  NoWave,
  NoiseJapanoise,
  NoiseRock,
  NordAfricaRaiGnawa,
  NuDiscoFrenchTouch,
  NuJazzJazztronica,
  NuLondonJazz,
  NuMetal,
  NuevaCancionFolkloreAndino,
  OldSchool,
  Opera,
  OutlawCountry,
  OutsiderLoFiSperimentale,
  PFunkSpaceFunk,
  PhillySoul,
  PionieriLibraryMusic,
  PlunderphonicsSampledelia,
  PopPunk,
  PopRockItaliano,
  PostBop,
  PostHardcore,
  PostPunkRevival,
  PostPunk,
  PostRock,
  PowerPop,
  PowerSpeedMetal,
  ProgressiveMetal,
  ProgressiveRock,
  ProtoPunk,
  PsychedelicSoul,
  Punk77,
  QawwaliSufi,
  QuietStormSmoothSoul,
  RBAnni90,
  RebetikoMusicaGreca,
  ReggaetonUrbano,
  RegionalMexicanoCorridos,
  RiotGrrrlQueercore,
  RockContemporaneo2010,
  RockNRollRockabilly,
  RockPsichedelico,
  Romanticismo,
  RootsReggae,
  RumbaCongoleseSoukous,
  SacraCorale,
  SalsaSonCubano,
  Samba,
  Shoegaze,
  SingerSongwriterAnni70,
  SkaPunk,
  SkaRocksteady,
  SlowcoreSadcore,
  SludgePostMetal,
  SoftRockYachtRock,
  SoulJazzJazzFunk,
  Soul,
  SouthernDeepSoul,
  SouthernMemphis,
  SpaceRock,
  SpiritualJazz,
  StonerDesertRock,
  SudafricaTownshipJazz,
  SunshineBaroquePop,
  SurfStrumentale,
  SynthPop,
  SynthwaveRetrowave,
  Tango,
  Techno,
  TexasWestCoastBlues,
  ThrashMetal,
  TraditionalPopCrooner,
  TranceProgressive,
  Trap,
  TripHopDowntempo,
  Tropicalia,
  UkGarage2Step,
  VaporwaveChillwave,
  VocalJazz,
  WestCoastGFunk,
  ZamrockAfroRock,
  ZoukKompaAntille,
] as GenreMap[];

export const FAMILIES: { id: string; label: string; tagline: string }[] = [
  { id: "rock", label: "The Rock Wing", tagline: "Fuzz, distortion & rebellion" },
  { id: "metal", label: "The Metal Wing", tagline: "Heavier, darker, louder" },
  { id: "punk", label: "The Punk Wing", tagline: "Three chords, no rules" },
  { id: "pop", label: "The Pop Wing", tagline: "Hooks built to last" },
  { id: "hiphop", label: "The Hip-Hop Wing", tagline: "Kick, snare, dictionary" },
  { id: "electronic", label: "The Electronic Wing", tagline: "Machines that dream" },
  { id: "jazz", label: "The Jazz Wing", tagline: "From cool to cosmic" },
  { id: "blues", label: "The Blues Wing", tagline: "Twelve bars, one truth" },
  { id: "soul-rnb", label: "The Soul, Funk & R&B Wing", tagline: "Gospel gone electric" },
  { id: "folk", label: "The Country & Folk Wing", tagline: "Wood, wire & grief" },
  { id: "classical", label: "The Classical Wing", tagline: "Centuries of craft" },
  { id: "jamaica", label: "The Reggae & Caribbean Wing", tagline: "Roots & echo" },
  { id: "latin", label: "The Latin America Wing", tagline: "Clave & saudade" },
  { id: "africa", label: "The Africa Wing", tagline: "Rhythms & spirits" },
  { id: "asia", label: "The Asia & Middle East Wing", tagline: "Ancient & electric" },
  { id: "europe", label: "The Europe & Mediterranean Wing", tagline: "Old world songs" },
  { id: "experimental", label: "The Experimental Wing", tagline: "Boundaries pushed" },
];

const genreIndex = new Map(GENRES.map((g) => [g.id, g]));

export function genreById(id: string): GenreMap | undefined {
  return genreIndex.get(id);
}

export function genresOfFamily(family: string): GenreMap[] {
  return GENRES.filter((g) => g.family === family);
}

export function allFamilies(): string[] {
  const families = new Set<string>();
  GENRES.forEach((g) => families.add(g.family as string));
  return Array.from(families).sort();
}

// Funzioni helper per ricerca e indici globali
export function globalAlbumId(genreId: string, albumId: string): string {
  return `${genreId}:${albumId}`;
}

export function albumByGlobalId(id: string): AlbumRef | undefined {
  const [genreId, albumId] = id.split(":");
  const genre = genreById(genreId);
  if (!genre) return undefined;
  const album = genre.albums.find((a) => a.id === albumId);
  return album ? { genre, album, globalId: id } : undefined;
}

export const ALL_ALBUMS: AlbumRef[] = GENRES.flatMap((genre) =>
  genre.albums.map((album) => ({
    genre,
    album,
    globalId: `${genre.id}:${album.id}`
  }))
);

export function yearRange(genre: GenreMap): [number, number] {
  let min = Infinity,
    max = -Infinity;
  genre.albums.forEach((a) => {
    if (a.year) {
      min = Math.min(min, a.year);
      max = Math.max(max, a.year);
    }
  });
  return [min === Infinity ? 1900 : min, max === -Infinity ? 2025 : max];
}

export function samplesFor(albumId: string): SampleLink[] {
  const sample = SAMPLES.find((s) => s.albumId === albumId);
  return sample?.samples ?? [];
}

export type SampleLink = { direction: "contains_sample" | "sampled_in"; trackTitle: string; byArtist: string; inTrack: string; whoSampledUrl?: string };

export type AlbumRef = { genre: GenreMap; album: Album; globalId: string };

export const SAMPLES: AlbumSamples[] = samplesData as AlbumSamples[];
