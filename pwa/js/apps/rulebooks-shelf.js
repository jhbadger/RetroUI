// Rulebook Shelf's categories: what each one asks the Internet Archive for.  The Archive has a
// shelf or two of role-playing books, and the rest lies about everywhere, so a category is a list
// of games and of the words people file them under.  This knows nothing of the browser.
//
// The Archive takes no question longer than 2046 letters, and what somebody types, the language
// and the years go in it too: a category and what is left out must stay well under that
// (tools/check_rulebooks.mjs looks).
import { READABLE } from "./magazines-core.js";

export const LONGEST = 2046;
const words = (list) => `(${list.split("|").map((s) => (/[^\p{L}\p{N}]/u.test(s) ? `"${s}"` : s)).join(" OR ")})`;
const title = (list) => `title:${words(list)}`;
const subject = (list) => `subject:${words(list)}`;
const all = (...parts) => `(${parts.join(" OR ")})`;

// Books that are about role-playing, or about playing at all.  "role playing" finds
// "Role-Playing Games" too.
const SHELVES = "collection:(role-playing-gamebooks OR rpg_swedish OR drakar_och_demoner)";
const PLAYED = all(SHELVES, subject("rpg|ttrpg|rpgs|roleplaying|role playing|dnd|tabletop|juego de rol|jeu de rôle|rollenspiel"));
// Names that other things have too count only beside a word about playing.
const games = (list) => `(${title(list)} AND ${PLAYED})`;

// The search takes & for a space, and "d d" alone finds everybody with those initials, as "ad d"
// finds a great deal of Latin.
const DND = "dungeons dragons|dungeons and dragons|d d 5e|d d 3 5";
const PLAY = [
  ["dnd", "Dungeons & Dragons", all(title(DND + "|forgotten realms|ravenloft|dark sun|spelljammer|planescape|greyhawk|mystara"), subject(DND + "|dnd|tsr"), games("d d|ad d|tsr|monster manual|player's handbook|faerun|dragonlance|eberron|birthright"))],
  ["pathfinder", "Pathfinder & d20", all(title("pathfinder adventure path|pathfinder module|pathfinder core|starfinder core|dungeon crawl classics"), games("pathfinder|starfinder|d20|osr|osric|labyrinth lord|swords wizardry|castles crusades|old school essentials|shadowdark"))],
  ["fantasy", "Other Fantasy", all("collection:drakar_och_demoner", title("runequest|rolemaster|merp|middle earth role playing|warhammer fantasy roleplay|harnmaster|das schwarze auge|earthdawn|7th sea|numenera"), games("rune quest|glorantha|tunnels trolls|middle earth|harn|stormbringer|pendragon|ars magica|talislanta|palladium|exalted|five rings|one ring|dungeon world|dark eye|midgard|tormenta|conan|jorune|dragonbane|symbaroum|burning wheel|dragonquest"))],
  ["space", "Science Fiction", all(title("shadowrun|cyberpunk 2020|star frontiers|heavy gear|dark heresy|west end games"), games("traveller|star wars|star trek|gamma world|metamorphosis alpha|paranoia|cyberpunk|eclipse phase|fading suns|rifts|robotech|alternity|stars without number|mutant|twilight 2000|morrow project|fallout|alien|lancer|dune|doctor who|2300 ad|torg|mekton|transhuman space|babylon 5|judge dredd|rogue trader|deathwatch"))],
  ["horror", "Horror", all(title("call of cthulhu rpg|vampire the masquerade|werewolf the apocalypse|mage the ascension|world of darkness|delta green|trail of cthulhu|deadlands"), subject("call of cthulhu|world of darkness"), games("cthulhu|vampire|werewolf|mage|wraith|changeling|hunter|chill|kult|beyond the supernatural|nephilim|in nomine|unknown armies|ordem paranormal|ghostbusters|vaesen|mothership|mörk borg|horror"))],
  ["universal", "GURPS & Any World", all(title("gurps|savage worlds"), subject("gurps|savage worlds"), games("hero system|basic roleplaying|fate core|fate accelerated|fudge|cortex|genesys|d6 system|cypher system|besm|big eyes small mouth|microlite|risus|fate system"))],
  ["other", "Heroes & Westerns", all(title("mutants masterminds|marvel multiverse|marvel super heroes rpg"), games("marvel|dc heroes|mutants and masterminds|villains and vigilantes|heroes unlimited|ninja turtles|superhero|superheroes|super heroes|aberrant|james bond|top secret|spycraft|boot hill|gangbusters|indiana jones|feng shui|toon|bunnies burrows|wild west|aces eights|pirates|flashing blades|fiasco|castle falkenstein|space 1889|victorian"))],
  ["adventures", "Adventures", games("adventure|adventures|module|modules|scenario|scenarios|campaign|quest|tomb|temple|dungeon|aventura|aventuras|abenteuer|äventyr")],
  ["solo", "Solo Gamebooks", all("collection:gamebooks", title("fighting fantasy|librojuego|gamebook|gamebooks"), subject("fighting fantasy|librojuego|lone wolf|joe dever|choose your own adventure"), "creator:(\"joe dever\" OR \"ian livingstone\")", games("solo|solitaire|lone wolf")) + " AND NOT collection:drakar_och_demoner"],
];
const WARGAMES = subject("wargame|wargames|wargaming|war gaming|tabletop|miniatures|board game|board games|rules");
const WAR = [
  ["board", "Board Wargames", all(subject("board wargame|board wargames|board wargaming|avalon hill|simulations publications|hex and counter"), "creator:(\"avalon hill\" OR \"simulations publications\" OR \"game designers workshop\")", title("squad leader|avalon hill|campaign for north africa|star fleet battles|panzerblitz|tactics ii"), `(${title("ogre|kingmaker|axis allies|diplomacy|battle|war|campaign")} AND ${subject("wargame|wargames|board game|board games")})`)],
  ["miniatures", "Miniatures", all(subject("miniature wargaming|miniature wargames|wargames rules|wargame rules|tabletop wargame|tabletop wargames|miniatures game|miniatures rules|miniature game|skirmish game|warmachine"), title("wargames rules|miniatures rules|miniatures game|flames of war|de bellis antiquitatis|warmachine|battlesystem|trench crusade|frostgrave|hail caesar|full thrust|stargrunt|heroclix"), `(${title("bolt action|chainmail|rules|rulebook|infinity|napoleonic|ancients")} AND ${subject("wargame|wargames|wargaming|miniatures")})`)],
  ["warhammer", "Warhammer", all(title("warhammer|40k|wh40k|necromunda|mordheim|battlefleet gothic|space hulk|gorkamorka|adeptus titanicus|horus heresy"), subject("warhammer|warhammer 40k|games workshop|40k"), `(${title("codex|blood bowl|kill team|epic")} AND ${WARGAMES})`)],
  ["mechs", "BattleTech", all(title("battletech|mechwarrior|aerotech"), subject("battletech|mechwarrior"))],
  ["krieg", "Early War Games", all(title("kriegsspiel|kriegs spiel|floor games"), "(title:\"little wars\" AND (title:game OR creator:wells))", `((${title("war game|jeu de guerre|strategos|naval war game")} OR ${subject("kriegsspiel|war games")}) AND date:[1780-01-01 TO 1939-12-31])`)],
];

const RPGS = all(SHELVES, subject("ttrpg|rpg|role playing|roleplaying|juegos de rol|jeu de rôle|rollspel|rollenspiel|gurps|dungeons dragons|dungeons and dragons"), title("rpg|roleplaying|gurps|shadowrun|forgotten realms|ravenloft|dark sun|greyhawk|earthdawn|heavy gear|starfinder|delta green|" + DND));
const WARS = all(subject("wargame|wargames|wargaming|miniature wargaming|warhammer|battletech|avalon hill"), title("wargame|wargames|warhammer|battletech|kriegsspiel|little wars|avalon hill"));
const under = (list) => list.map(([id, name, query]) => ({ id, name, query, level: 1 }));
export const CATEGORIES = [
  { id: "all", name: "All Rulebooks", query: all("collection:gamebooks", RPGS, WARS) },
  { id: "rpg", name: "Role-Playing", query: RPGS }, ...under(PLAY),
  { id: "war", name: "Wargames", query: WARS }, ...under(WAR),
];

// Magazines are in Magazine Rack.  The books of video games, web comics, the army's own papers
// (it has rocket-propelled grenades) and those on IBM's language RPG are something else.
const NEVER = [
  "collection:(magazine_rack OR dticarchive OR navalpostgraduateschoollibrary OR government-documents OR military-manuals OR nasa_techdocs OR strategyguides OR manual_packs OR gamemanuals OR consolemanuals OR trs80manuals OR manuals_atari OR softwarelibrary OR catalogs OR readerservice OR folkscanomy_computer OR folkscanomy_art OR folkscanomy_gameartbooks OR individual-image-collections OR bitsavers OR journals OR ericarchive OR comics)",
  subject("video game|video games|videogame|playstation|nintendo|strategy guide|comics|manga|magazine|fanfiction|novel|novels|military manual|us army"),
  title("magazine|novel|novels|catalog|catalogue|strategy guide|artbook|rifle|rifles"),
].join(" OR ");
// What somebody has marked as being for adults, or named so.
const ADULT = all(subject("adult|erotic|erotica|porn|sex|hentai|bdsm|nsfw"), title("erotic|sex|lewd|f a t a l|nude|lechery|hentai"));

// Swedish games are in collections of their own; hardly any others are.
const SERIES = new Set(["drakar_och_demoner", "rpg_swedish"]);
// "Tsr 09022b S 1 Tomb Of Horrors (green Cover)" and "Ad& D 2nd Dungeon Masters Guide ( Tsr 2100)"
// are how a machine spelt the names of files.
export const tidy = (name) => {
  const s = name.replace(/\bA ?d ?& ?D\b/gi, "AD&D").replace(/\bD ?& ?D\b/gi, "D&D").replace(/\(\s+/g, "(").replace(/\s+\)/g, ")").replace(/\s*\((OCR|Tsr ?\d+)\)/gi, "").replace(/^Tsr \d{4,}[a-z]?\d? (?=\S)/i, "").replace(/ (Gothmog|HQJonas(RC)?)$/, "").replace(/\s+/g, " ").trim();
  return s || name;
};

export const RULEBOOKS = { categories: CATEGORIES, base: READABLE, adult: ADULT, never: NEVER, first: 1780, titleYears: true, isShelf: (c) => !SERIES.has(c), tidy };
const TONGUES = ["Any language", "English", "French", "Swedish", "Spanish", "Portuguese", "German", "Japanese", "Italian", "Russian", "Hungarian", "Polish", "Dutch"], MORE = [["Swedish", "swe OR Swedish OR sv"], ["Hungarian", "hun OR Hungarian OR hu"]];
export const languages = (known) => TONGUES.map((t) => [...known, ...MORE].find((l) => l[0] === t)).filter(Boolean);
