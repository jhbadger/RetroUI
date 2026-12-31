// What stands on the shelves of the Comic Shop (comics.js): the Internet Archive's comics,
// manga, graphic novels, light novels and novelizations.  tools/check_comics.mjs runs this.
//
// The Archive has two big shelves of comics and manga that nobody has sorted, so the smaller
// categories go by the subjects people wrote.  Its search takes no question longer than 2046
// letters: the check looks at that too.
import { about, any, isShelf } from "./magazines-core.js";

const either = (...words) => `(${about(...words)} OR title:${any(words)})`;
const all = (...parts) => parts.join(" AND ");

// Books that are not manga have found their way among it.
const MANGA = `(collection:(manga_unsorted OR manga_dojinshi OR vg-manga OR neko-magazine OR afternoon_manga) OR (${about("manga", "manhwa", "manhua", "webtoon")} AND NOT collection:(magazine_rack OR manuals OR manga_library))) AND NOT ${about("language course", "japanese language", "art book", "artbook", "how to draw")} AND NOT collection:manga_novels AND NOT title:(physics OR dictionary OR textbook OR grammar)`;
const COMICS = `(collection:comics OR (${about("comics", "comic book", "comic books", "bd", "fumetti", "historieta")} AND collection:(booksbylanguage OR folkscanomy_miscellaneous OR opensource))) AND NOT collection:(manga_library OR comic_fanzines OR magazine_rack) AND NOT ${about("manga", "novelization", "light novel")}`;
const GRAPHIC = `${either("graphic novel", "graphic novels")} AND NOT collection:(manga_library OR magazine_rack OR manuals)`;
const LIGHT = `((collection:manga_novels AND NOT collection:manga_dojinshi) OR ${either("light novel", "light novels", "ranobe", "ラノベ", "ライトノベル")})`;
const WHO = `(collection:doctorwhobooks AND title:("target book" OR "new adventures" OR "missing adventures" OR "eighth doctor" OR "past doctor" OR novelisation OR "the eight" OR "doctor who and the") AND NOT title:("in vision" OR magazine))`;
const TIE_IN = `(${about("novelization", "novelizations", "novelisation", "novelisations", "movie tie-in", "tie-in novel", "tie-in novels", "junior novelization")} OR title:(novelization OR novelisation OR "movie novel" OR "novelización") OR (collection:comics_inbox AND title:"novel collection" AND NOT title:"graphic novel"))`;
const SPACE = `(${either("star wars", "star trek")} AND ${about("novel", "novels", "novela", "novelas", "paperback", "bantam")} AND NOT ${about("comic", "comics", "graphic novel", "magazine", "fanzine", "script", "games")} AND NOT collection:(comics OR magazine_rack OR manuals OR zines))`;

const kind = (id, name, query, more) => ({ id, name, query, ...more });
const under = (whole) => (id, name, query, more) => kind(id, name, all(whole, query), { level: 1, ...more });
const manga = under(MANGA), comics = under(COMICS), tieIn = under(TIE_IN);
const EVERYTHING = `(collection:comics OR (${GRAPHIC}) OR ${LIGHT} OR ${TIE_IN} OR ${about("manga", "comic book", "comic books")}) AND NOT collection:(comic_fanzines OR magazine_rack)`;

export const CATEGORIES = [
  kind("all", "Everything", EVERYTHING),
  kind("manga", "Manga", MANGA),
  manga("manga-action", "Action & Adventure", about("action", "adventure", "martial arts", "shounen", "shonen")),
  manga("manga-comedy", "Comedy", about("comedy", "gag", "4-koma", "humor")),
  manga("manga-romance", "Romance & Drama", about("romance", "drama")),
  manga("manga-shojo", "For Girls (Shōjo)", about("shoujo", "shojo", "josei", "magical girl")),
  manga("manga-love", "Boys' Love & Yuri", about("yaoi", "boys love", "shounen ai", "yuri", "shoujo ai", "girls love")),
  manga("manga-school", "School & Daily Life", about("school", "school life", "slice of life")),
  manga("manga-fantasy", "Fantasy & Magic", about("fantasy", "supernatural", "magic", "isekai")),
  manga("manga-sf", "Science Fiction", about("sci-fi", "science fiction", "mecha", "gundam", "cyberpunk")),
  manga("manga-horror", "Horror & Mystery", about("horror", "mystery", "psychological", "thriller")),
  manga("manga-history", "History & Samurai", about("historical", "history", "samurai", "ninja")),
  kind("manga-games", "From Video Games", `collection:vg-manga OR (${MANGA} AND ${about("video games", "video game", "nintendo", "sega", "capcom", "pokemon")})`, { level: 1 }),
  manga("manga-korea", "Korean & Chinese", `(${about("manhwa", "manhua", "webtoon")} OR language:(kor OR Korean OR chi OR zho OR Chinese))`),
  kind("manga-fans", "By Fans (Dōjinshi)", `(collection:manga_dojinshi OR ${about("doujinshi", "dojinshi", "doujin")}) AND NOT collection:(magazine_rack OR manga_novels)`, { level: 1 }),
  kind("manga-art", "Art & Drawing Books", "collection:(manga_artbooks OR mangahowto OR manga-drawing-books)", { level: 1 }),
  kind("comics", "Comics", COMICS),
  comics("superheroes", "Superheroes", either("superhero", "superheroes", "marvel", "dc comics", "batman", "superman", "spider-man", "captain marvel", "x-men")),
  kind("golden", "Golden Age", `collection:(webcomicuniverse OR fawcett-comics OR ace-comics) OR (${COMICS} AND (date:[1933-01-01 TO 1956-12-31] OR ${about("golden age", "golden age comics", "pre-code")}))`, { level: 1 }),
  comics("horror", "Horror", either("horror", "tales from the crypt", "creepy", "eerie", "vampirella", "terror", "weird")),
  comics("crime", "Crime & Detectives", either("crime", "detective", "detectives", "noir", "mystery", "police")),
  comics("sf", "SF & Fantasy", either("science fiction", "sci-fi", "scifi", "fantasy", "space", "star wars", "star trek", "conan")),
  comics("western", "Westerns", either("western", "westerns", "cowboy", "lone ranger", "gunsmoke", "lucky luke", "tex willer")),
  comics("war", "War", either("war", "wwii", "world war ii", "commando", "sgt rock")),
  comics("romance", "Romance", either("romance", "love", "romantic")),
  comics("funny", "Humour & Cartoons", either("humor", "humour", "funny", "funnies", "archie", "mad magazine", "cartoon", "disney", "donald duck", "looney tunes", "hanna-barbera", "garfield", "peanuts")),
  comics("strips", "Newspaper Strips", either("comic strip", "comic strips", "newspaper strips", "newspaper comics", "sunday strips", "daily strips", "dailies")),
  comics("underground", "Underground & Indie", either("underground", "comix", "underground comix", "robert crumb", "indie", "independent comics", "small press")),
  kind("web", "Webcomics", either("webcomic", "webcomics", "web comic") + ` AND NOT collection:(webcomicuniverse OR manga_library)`, { level: 1 }),
  comics("french", "French & Belgian", `(language:(fre OR fra OR French) OR ${either("bande dessinée", "tintin", "asterix", "spirou")})`),
  comics("dutch", "Dutch & Flemish", `(collection:(dutchcomicbooks OR donaldducknl OR bessycomics) OR language:(dut OR nld OR Dutch))`),
  comics("italian", "Italian (Fumetti)", `(language:(ita OR Italian) OR ${about("fumetti", "fumetto")} OR collection:(topolinocomics OR corrieredelpiccoli OR corriere_dei_ragazzi))`),
  comics("spanish", "Spanish", `(language:(spa OR Spanish) OR ${about("historieta", "historietas", "tebeo", "tebeos")})`),
  kind("fanzines", "Comic Fanzines", "collection:comic_fanzines", { level: 1 }),
  kind("series", "Whole Series", "collection:(comics OR manga_library) AND NOT identifier:(comics_inbox OR manga_library OR manga_unsorted OR adultcomics OR adultmanga OR comicscollection) AND item_count:[1 TO *]", { level: 1, titles: true }),
  kind("graphic", "Graphic Novels", GRAPHIC),
  kind("light", "Light Novels", LIGHT),
  kind("tie-in", "Novelizations", `${TIE_IN} OR ${WHO} OR ${SPACE}`),
  tieIn("tie-film", "Films", either("movie", "movies", "film", "films", "cinema", "movie tie-in")),
  tieIn("tie-tv", "Television", either("television", "tv", "tv series", "tv show", "saved by the bell", "charlie's angels", "american tv series", "gerry anderson", "novel collection")),
  kind("tie-who", "Doctor Who", WHO, { level: 1 }),
  kind("tie-space", "Star Trek & Star Wars", SPACE, { level: 1 }),
  tieIn("tie-games", "Video Games", either("video games", "video game", "game", "games", "resident evil", "sonic", "sega", "playstation", "nintendo")),
  tieIn("tie-horror", "Horror", either("horror", "slasher", "halloween", "friday the 13th", "nightmare on elm street", "alien")),
];

// The Archive marks what it would rather not show to everybody (no-preview, deemphasize).
const ADULT = `(collection:(adultcomics OR adultmanga OR no-preview OR deemphasize OR adultgamemagazinesmisc) OR ${about("hentai", "porn", "pornographic", "porno", "erotic", "erotica", "nsfw", "sex", "nude", "nudity", "adult", "xxx", "ecchi", "smut", "eros")} OR title:(hentai OR porn OR sex OR nude OR erotic OR erotici OR "for adults" OR "gang bang" OR kamasutra OR druuna))`;
// Left out whatever is asked for.
const NEVER = `subject:(lolicon OR loli OR shotacon OR shota OR toddlercon OR lolita) OR title:(lolicon OR shotacon)`;

// Read from right to left: manga, unless it comes from Korea or China or was drawn elsewhere,
// and novels in Japanese.  (The Archive itself hardly ever says.)
export function rightToLeft(info) {
  const has = (...ids) => ids.some((c) => info.collections.includes(c)), says = (re) => info.subjects.some((s) => re.test(s)), japanese = /\b(jpn|japanese|ja)\b/i.test(info.language);
  if (says(/manhwa|manhua|webtoon|left.to.right/i) || /\b(kor|korean|chi|zho|chinese)\b/i.test(info.language)) return false;
  if (has("manga_novels") || says(/light novel|novelization/i)) return japanese;
  if (has("manga_artbooks", "mangahowto", "manga-drawing-books")) return false;
  return has("manga_unsorted", "manga_dojinshi", "vg-manga", "neko-magazine", "afternoon_manga") || /^\s*manga\b/i.test(info.title) || says(/\bmanga\b|d[oō]u?jinshi|マンガ|漫画/i);
}

const SHELVES = /^(comics|comicscollection|webcomicuniverse|dutchcomicbooks|comic_fanzines|manga_.+|manga-drawing-books|mangahowto|vg-manga|adultcomics|adultmanga|doctorwhobooks|no-preview|deemphasize|booksbylanguage.*|cinemabooks|opensource_media|zines|.+-archive|.+-collections?)$/;
const tidy = (title) => title.replace(/^\s*(MANGA|(LIGHT )?NOVEL|WEBCOMIC|COMIC)\s*:\s*(?=\S)/, "");
// "Yotsuba&! v01 (2009) (Digital) (danke-Empire)": who scanned it is no part of the name.
const tidyPart = (name) => name.replace(/\s*\[(?!\d+\])[^\][]*\]/g, "").replace(/\s*\((?![^()]*\d)[^()]*\)/g, "").replace(/(^|\/ )[!_\s]+/g, "$1").replace(/\s+/g, " ").trim() || name;

export const COMICS_STOCK = {
  categories: CATEGORIES, adult: ADULT, never: NEVER, first: 1830, titleYears: true, rightToLeft, tidy, tidyPart,
  // only what has pictures of its pages can be read here
  base: `format:("Single Page Processed JP2 ZIP" OR "Single Page Processed JPEG ZIP")`,
  isShelf: (c) => isShelf(c) || SHELVES.test(c),
};
export const LANGUAGES = [["Any language", ""], ["English", "eng OR English OR en"], ["Japanese", "jpn OR Japanese OR ja"], ["French", "fre OR fra OR French OR fr"], ["Spanish", "spa OR Spanish OR es"], ["Italian", "ita OR Italian OR it"], ["Portuguese", "por OR Portuguese OR pt"], ["German", "ger OR deu OR German OR de"], ["Dutch", "dut OR nld OR Dutch OR nl"], ["Chinese", "chi OR zho OR Chinese OR zh"], ["Korean", "kor OR Korean OR ko"], ["Arabic", "ara OR Arabic OR ar"], ["Danish", "dan OR Danish OR da"], ["Greek", "gre OR ell OR Greek OR el"], ["Hebrew", "heb OR Hebrew OR he"], ["Hindi", "hin OR Hindi OR hi"], ["Indonesian", "ind OR Indonesian OR id"], ["Polish", "pol OR Polish OR pl"], ["Russian", "rus OR Russian OR ru"], ["Turkish", "tur OR Turkish OR tr"]];

