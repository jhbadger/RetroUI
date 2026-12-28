#!/usr/bin/env node
// Makes js/apps/radio-shelf.js, the series on Radio Theatre's shelf.
//
//     node pwa/tools/make_radio.mjs [--keep]
//
// The list below says what each series is and which item at the Internet Archive holds it
// best.  Its years and the number of its broadcasts are counted there, from the names of the
// files.  With --keep, only series that are not on the shelf yet are looked up.  It needs a
// network (behind a proxy, set NODE_USE_ENV_PROXY=1).
import { readFileSync, writeFileSync } from "node:fs";
import { CATEGORIES, COUNTRIES, details, yearsOf } from "../js/apps/radio-core.js";

// kinds, country | the item | the name | other words to find it by | years, if the files don't say (0 0: nobody knows)
// The best known come first: this is the order of the shelf.
const LIST = `
detective us | OTRR_YoursTrulyJohnnyDollar_Singles | Yours Truly, Johnny Dollar | Bob Bailey insurance
mystery,plays us | OTRR_Suspense_Singles | Suspense
western us | OTRR_Gunsmoke_Singles | Gunsmoke | William Conrad Matt Dillon
crime us | OTRR_Dragnet_Singles | Dragnet | Jack Webb Joe Friday
sf us | OTRR_X_Minus_One_Singles | X Minus One
mystery,adventure us | the-shadow-1938-10-09-141-death-stalks-the-shadow | The Shadow | Lamont Cranston Orson Welles
detective us | HQSherlockRathboneTCS | Sherlock Holmes: Basil Rathbone | Nigel Bruce Watson Conan Doyle
detective uk | SherlockHolmes-CliveMerrissonBBCAudiodramas | Sherlock Holmes: Clive Merrison | Michael Williams Watson Conan Doyle BBC | 1989 1998
detective us | tcssherlockholmesjohnstanleyhq | Sherlock Holmes: John Stanley | Watson Conan Doyle
detective us | OTRR_Philip_Marlowe_Singles | The Adventures of Philip Marlowe | Raymond Chandler Gerald Mohr
mystery us | OTRR_Whistler_Singles | The Whistler
plays us | OrsonWelles_MercuryTheatre | The Mercury Theatre on the Air | Orson Welles War of the Worlds
plays us | otr_campbellplayhouse | The Campbell Playhouse | Orson Welles
horror us | LightsOutoldTimeRadio | Lights Out | Arch Oboler Wyllis Cooper
horror,mystery us | OTRR_Inner_Sanctum_Mysteries_Singles | Inner Sanctum Mysteries | creaking door
adventure,plays us | OTRR_Escape_Singles | Escape
mystery,horror us | cbsrmt-74-02-08-33-conspiracy-to-defraud | CBS Radio Mystery Theater | E. G. Marshall Himan Brown
sf us | OTRR_Dimension_X_Singles | Dimension X
detective us | OTRR_Richard_Diamond_Private_Detective_Singles | Richard Diamond, Private Detective | Dick Powell
detective us | OTRR_Sam_Spade_Singles | The Adventures of Sam Spade | Howard Duff Dashiell Hammett
comedy us | TheJackBennyProgram | The Jack Benny Program | Rochester Mary Livingstone Dennis Day
comedy us | fibber-mc-gee-and-molly | Fibber McGee and Molly
comedy uk | TheGoonShow1950to1960 | The Goon Show | Spike Milligan Peter Sellers Harry Secombe BBC | 1951 1960
plays us | OTRR_Lux_Radio_Theater_Singles | Lux Radio Theater | Hollywood films Cecil B. DeMille
western us | HaveGunWillTravel_543 | Have Gun, Will Travel | Paladin John Dehner
western us | OTRR_The_Six_Shooter_Singles | The Six Shooter | James Stewart
detective us | OTRR_New_Adventures_of_Nero_Wolfe_Singles | The New Adventures of Nero Wolfe | Sydney Greenstreet Rex Stout Archie Goodwin
detective us | OTRR_Boston_Blackie_Singles | Boston Blackie
detective us | OTRR_Let_George_Do_It_Singles | Let George Do It | Bob Bailey George Valentine
detective us | TheSaintVincentPriceOTR | The Saint | Vincent Price Simon Templar | 1947 1951
crime us | OTRR_Broadway_Is_My_Beat_Singles | Broadway Is My Beat
comedy us | Our_Miss_Brooks_190_Episodes | Our Miss Brooks | Eve Arden
comedy us | Otrr_The_Great_Gildersleeve_Singles | The Great Gildersleeve | Harold Peary
comedy us | the-burns-and-allen-show-1934-09-26-2-leaving-for-america | The Burns and Allen Show | George Burns Gracie Allen
adventure,young us | TheAdventuresOfSuperman_201805 | The Adventures of Superman | Clark Kent Bud Collyer
young,adventure us | TheGreenHornet | The Green Hornet | Britt Reid Kato
western,young us | OTRR_LoneRanger_Singles | The Lone Ranger | Tonto Silver
horror us | Quiet_Please | Quiet, Please | Wyllis Cooper Ernest Chappell
mystery us | OTRR_Mysterious_Traveler_Singles | The Mysterious Traveler
horror ca | Nightfall-cbcRadioProgram-episodesMp3Format | Nightfall | CBC | 1980 1983
sf,horror ca | VanishingPoint-CBC | Vanishing Point | CBC | 1984 1986
crime us | OTRR_Black_Museum_Singles | The Black Museum | Orson Welles Scotland Yard | 1951 1952
detective us | OTRR_Box_13_Singles | Box 13 | Alan Ladd Dan Holiday
detective us | NightBeat | Night Beat | Frank Lovejoy Randy Stone newspaper
detective us | OTRR_Pat_Novak_Singles | Pat Novak, For Hire | Jack Webb
adventure us | OTRR_Bold_Venture_Singles | Bold Venture | Humphrey Bogart Lauren Bacall | 1951 1952
adventure uk | OTRR_Harey_Lime_Singles | The Lives of Harry Lime | Orson Welles The Third Man
adventure us | RockyJordan | Rocky Jordan | Cairo
adventure us | otr_iloveamystery | I Love a Mystery | Carlton E. Morse Jack Doc Reggie
adventure us | VoyageOfTheScarletQueen | The Voyage of the Scarlet Queen | ship
adventure us | Otrr_Dangerous_Assignment_Singles | Dangerous Assignment | Brian Donlevy Steve Mitchell
adventure us | OTRR_Man_Called_X_Singles | The Man Called X | Herbert Marshall
adventure us | OTRR_Cloak_and_Dagger_Singles | Cloak and Dagger | OSS spies
adventure us | OTRR_Counterspy_Singles | Counterspy | David Harding
adventure us | RichManPoorMan | I Was a Communist for the FBI | Dana Andrews | 1952 1954
adventure us | OTRR_Adventures_Morse_Singles | Adventures by Morse | Carlton E. Morse Captain Friday | 1944 1945
adventure us | OTRR_Frank_Race_Singles | The Adventures of Frank Race | | 1949 1950
adventure us | OTRR_High_Adventure_Singles | High Adventure
adventure us | OTRR_John_Steele_Adventurer_Singles | John Steele, Adventurer
adventure uk | OTRR_Horatio_Hornblower_Singles | Horatio Hornblower | Michael Redgrave C. S. Forester navy
adventure uk | otr_dickbartonspecialagent | Dick Barton, Special Agent | BBC | 1946 1951
adventure us | OTRR_Tarzan_Singles_TLotJ | Tarzan, Lord of the Jungle | Edgar Rice Burroughs
adventure us | otr_chanduthemagician | Chandu the Magician
adventure us | JungleJim01 | Jungle Jim
adventure us | Bulldog_Drummond | Bulldog Drummond
adventure us | 390903-102-the-joy-shop | The Shadow of Fu Manchu | Sax Rohmer
adventure us | OTRR_World_Adventurer_Club_Singles | World Adventurers' Club
adventure us | OTRR_Moon_Over_Africa_Singles | Moon Over Africa
detective us | OTRR_Falcon_Singles | The Adventures of the Falcon | Michael Waring
detective us | OTRR_Nick_Carter_Master_Detective_Singles | Nick Carter, Master Detective
detective us | OTRR_Casey_Crime_Photographer_Singles | Casey, Crime Photographer | Flashgun newspaper
detective us | OTRR_Mr_and_Mrs_North_Singles | Mr. and Mrs. North
detective us | OTRR_Mr_Keen_Tracer_Of_Lost_Persons_Singles | Mr. Keen, Tracer of Lost Persons
detective us | OTRR_Philo_Vance_Singles | Philo Vance | S. S. Van Dine
detective us | OTRR_Barrie_Craig_Singles | Barrie Craig, Confidential Investigator
detective us | OTRR_Rogues_Gallery_Singles | Rogue's Gallery | Dick Powell Richard Rogue
detective us | OTRR_Jeff_Regan_Singles | Jeff Regan, Investigator | Jack Webb
detective us | OTRR_Candy_Matson_Singles | Candy Matson, YUkon 2-8209 | San Francisco
detective us | OTRR_Rocky_Fortune_Singles | Rocky Fortune | Frank Sinatra
detective us | OTRR_Crime_and_Peter_Chambers_Singles | Crime and Peter Chambers
detective us | OTRR_Danger_Dr_Danfield_Singles | Danger, Dr. Danfield
detective us | ElleryQueen | Ellery Queen
detective us | Michael_Shayne | Michael Shayne
detective us | otr_fatman | The Fat Man | Dashiell Hammett | 1946 1951
detective us | ThinManOtr | The Thin Man | Nick Nora Charles Dashiell Hammett
detective us | MrMoto | Mr. Moto
detective us | otr_herculepoirot-us | Hercule Poirot | Agatha Christie Harold Huber
detective us | CasebookOfGregoryHood | The Casebook of Gregory Hood
detective us | MysteryIsMyHobby2 | Mystery Is My Hobby | | 1945 1951
detective us | InspectorThorne | Inspector Thorne
detective us | TheAdventuresOfFatherBrown | The Adventures of Father Brown | Chesterton
detective us | OTRR_Stand_By_For_Crime_Singles | Stand By for Crime
detective uk | PaulTemple_201407 | Paul Temple Intervenes | Francis Durbridge BBC | 1942 1942
detective uk | paul-temple-and-the-spencer-affair | Paul Temple and the Spencer Affair | Francis Durbridge Peter Coke BBC | 1957 1958
detective uk | LPW_CloudsOfWitness_Complete | Lord Peter Wimsey: Clouds of Witness | Dorothy L. Sayers Ian Carmichael BBC | 1974 1974
detective uk | OTRR_Dr_Morelle_Singles | A Case for Dr. Morelle | Cecil Parker BBC
detective uk | BBCRadioCastMaigret | Maigret | Georges Simenon BBC | 1976 1977
detective au | OTRR_Wlk_Softly_Peter_Troy_Singles | Walk Softly, Peter Troy
crime us | OTRR_This_Is_Your_FBI_Singles | This Is Your FBI
crime us | Gangbusters-Otr | Gang Busters | | 1936 1957
crime us | OTRR_Calling_All_Cars_Singles | Calling All Cars
crime us | OTRR_21st_Precinct_Singles | 21st Precinct | New York
crime us | OTRR_Line_Up_Singles | The Line Up
crime us | OTRR_Mr_District_Attorney_Singles | Mr. District Attorney
crime us | OTRR_Crime_Classics_Singles | Crime Classics | true crime
crime us | Perry_Mason_Radio_Show | Perry Mason
crime uk | OTRR_Whitehall_1212_Singles | Whitehall 1212 | Scotland Yard Wyllis Cooper
crime uk | OTRR_Secrets_Of_Scotland_Yard_Singles | Secrets of Scotland Yard | | 1949 1951
crime us | OTRR_Damon_Runyon_Singles | The Damon Runyon Theatre | | 1948 1949
crime us | OTRR_Big_Story_Singles | The Big Story | newspaper
crime us | FBI_In_Peace_And_War | The FBI in Peace and War
crime us | TrueDetectiveMysteries | True Detective Mysteries
crime us | OTRR_Police_Headquarters_Singles | Police Headquarters
crime us | OTRR_In_The_Name_Of_The_Law_Singles | In the Name of the Law
crime us | OTRR_Case_Dismissed_Singles | Case Dismissed | law
crime us | DiaryOfFate | Diary of Fate
crime us | TheChaseOTR | The Chase | | 1952 1953
crime za | SquadCars | Squad Cars
crime uk | SpyCatcher | Spy Catcher | Bernard Archard BBC
western,crime us | OTRR_Tales_of_the_Texas_Rangers_Single | Tales of the Texas Rangers | Joel McCrea
mystery us | OTRR_Molle_Mystery_Theatre_Singles | Mollé Mystery Theatre
mystery us | OTRR_Murder_at_Midnight_Singles | Murder at Midnight
mystery us | OTRR_Murder_By_Experts_Singles | Murder by Experts
mystery us | OTRR_Crime_Club_Singles | Crime Club
mystery us | OTRR_Mystery_House_Singles | Mystery House
mystery us | TheClock | The Clock
mystery us | MysteryintheAir | Mystery in the Air | Peter Lorre
mystery us | Murder_Clinic | Murder Clinic
mystery us | FiveMinuteMysteries | Five Minute Mysteries | | 0 0
mystery us | OTRR_Sealed_Book_Singles | The Sealed Book
mystery,horror us | OTRR_Dark_Fantasy_Singles | Dark Fantasy
horror us | OTRR_Weird_Circle_Singles | The Weird Circle | | 1943 1945
horror us | OTRR_Strange_Dr_Weird_Singles | The Strange Dr. Weird
horror us | 470213ThePerfectScript | The Hall of Fantasy
horror us | The_Hermits_Cave | The Hermit's Cave | | 1935 1944
horror us | TheWitchsTale | The Witch's Tale | Old Nancy
horror us | OTRR_The_Devil_And_Mr_O_Singles | The Devil and Mr. O | Arch Oboler
horror uk | price-of-fearUPGRADES | The Price of Fear | Vincent Price BBC | 1973 1983
horror za | otr_beyondmidnight | Beyond Midnight | | 1968 1970
horror za | otr_creakingdoor | The Creaking Door | | 1964 1965
horror us | Macabre_35 | Macabre
sf us | otr_2000Plus | 2000 Plus
sf us | Exploring_Tomorrow | Exploring Tomorrow | John W. Campbell
sf,young us | OTRR_Space_Patrol_Singles | Space Patrol
sf,young us | SpaceCadet2 | Tom Corbett, Space Cadet
sf,young us | OTRR_Planet_Man_Ver2_Singles | The Planet Man
sf,young us | otr_buckrogers | Buck Rogers
sf,young us | Flash_Gordon1935 | The Amazing Interplanetary Adventures of Flash Gordon | | 1935 1935
sf us | Mindwebs_230 | Mind Webs | Michael Hanson stories
sf uk | journey-into-space-operation-luna-1958 | Journey into Space: Operation Luna | Jet Morgan Charles Chilton BBC | 1958 1958
sf uk | journey_into_space_1955-02-16_the_red_planet_-_episode_20_of_20_ep20of20 | Journey into Space: The Red Planet | Jet Morgan Charles Chilton BBC
sf uk | journey-into-space-the-world-in-peril | Journey into Space: The World in Peril | Jet Morgan Charles Chilton BBC | 1955 1956
sf za | Sf_68 | SF 68 | | 1968 1968
sf us | BBC_Bradbury | Ray Bradbury on the Radio | BBC
sf us | alien-worlds-1979-radio-series | Alien Worlds | | 1979 1980
western us | OTRR_Fort_Laramie_Singles | Fort Laramie | Raymond Burr cavalry
western us | FrontierGentleman-All41Episodes | Frontier Gentleman | John Dehner J. B. Kendall
western us | OTRR_Hopalong_Singles | Hopalong Cassidy | William Boyd
western us | OTRR_Luke_Slaughter_Of_Tombstone_Singles | Luke Slaughter of Tombstone
western us | OTRR_Wild_Bill_Hickock_Singles | Wild Bill Hickok
western us | The-Cisco-Kid-VER.2 | The Cisco Kid | Pancho
western,young us | red-ryder | Red Ryder
western us | OTRR_Frontier_Town_Singles | Frontier Town
western us | OTRR_Lightning_Jim_Singles | Lightning Jim
western us | OTRR_Roy_Rogers_Singles | The Roy Rogers Show | Dale Evans
western us | OTRR_All_Star_Western_Theatre_Singles | All Star Western Theatre
western,history us | OTRR_Frontier_Fighters_Singles | Frontier Fighters
western,history us | OTRR_Romance_Ranchos_Singles | Romance of the Ranchos | California
western,serial us | OTRR_Red_Horse_Ranch_Singles | Red Horse Ranch
western,young us | OTRR_Challenge_of_the_Yukon_Singles | Challenge of the Yukon | Sergeant Preston King dog
adventure,young ca | OTRR_Blair_of_the_Mounties_Singles | Blair of the Mounties
comedy us | MyFavoriteHusband_866 | My Favorite Husband | Lucille Ball
comedy us | TheLifeOfRiley | The Life of Riley | William Bendix
comedy us | OTRR_Harris_Faye_Singles | The Phil Harris–Alice Faye Show
comedy us | OTRR_Abbott_Costello_Singles | Abbott and Costello | Bud Lou
comedy us | Father_Knows_Best | Father Knows Best | Robert Young
comedy us | OzzieHarriet | The Adventures of Ozzie and Harriet
comedy us | TheAldrichFamily | The Aldrich Family | Henry
comedy us | OTRR_Halls_Of_Ivy_Singles | The Halls of Ivy | Ronald Colman
comedy us | DuffysTavern_524 | Duffy's Tavern
comedy us | l-a-1953-11-20-xx-thanksgiving-in-pine-ridge | Lum and Abner | Pine Ridge
comedy us | vic-and-sade-1946-10-10-xx-mr.-zee-moves-in | Vic and Sade | Paul Rhymer
comedy us | otr_easyaces | Easy Aces | Goodman Jane | 1930 1945
comedy us | edgar-bergen-1937-12-12-32-guest-mae-west | Edgar Bergen and Charlie McCarthy
comedy us | town-hall-tonight-1938-06-08-232-music-publisher-needs-a-tune | The Fred Allen Show | Allen's Alley Town Hall Tonight
comedy us | red-skelton-show_202008 | The Red Skelton Show
comedy us | bob-and-ray-1948-08-26-roving-reporter-ray-goulding | Bob and Ray | Elliott Goulding
comedy us | stan_freberg_show | The Stan Freberg Show
comedy us | bickersons-1947-03-02-12-blanche-has-a-stomach-ache | The Bickersons | Don Ameche Frances Langford
comedy us | BabySnooksOldTimeRadio | Baby Snooks | Fanny Brice
comedy us | Life_With_Luigi | Life with Luigi
comedy us | OtrMyFriendIrma | My Friend Irma
comedy us | AdventuresOfMaisie | The Adventures of Maisie | Ann Sothern
comedy us | OtrBlondie | Blondie | Dagwood
comedy us | OtrArchieAndrews50Episodes | Archie Andrews | comics
comedy us | OTRR_Mel_Blanc_Singles | The Mel Blanc Show
comedy us | OTRR_Harold_Peary_Show_Singles | The Harold Peary Show | Honest Harold
comedy us | OTRR_Old_Gold_Comedy_Theater_Singles | Old Gold Comedy Theater | Harold Lloyd
comedy us | ItsHigginsSir | It's Higgins, Sir
comedy us | MartinAndLewis_OldTimeRadio | Martin and Lewis | Dean Jerry
comedy uk | the-navy-lark-collection-1 | The Navy Lark | Jon Pertwee Leslie Phillips BBC | 1959 1977
comedy uk | completeroundthehorne | Round the Horne | Kenneth Williams BBC | 1965 1968
comedy uk | take-it-from-here | Take It from Here | The Glums BBC | 1948 1960
comedy uk | ALifeOfBlissBbc | A Life of Bliss | George Cole BBC
plays us | OTRR_CBS_Radio_Workshop_Singles | The CBS Radio Workshop | Brave New World
plays us | ColumbiaWorkshop | The Columbia Workshop | Norman Corwin
plays us | OTRR_Screen_Directors_Playhouse_Singles | Screen Directors Playhouse | Hollywood films
plays us | ScreenGuildTheater | The Screen Guild Theater | Hollywood films
plays us | OTRR_Academy_Award_Theater_Singles | Academy Award Theater | Hollywood films
plays us | NBC_University_Theater | NBC University Theater | novels literature
plays us | OTRR_Cavalcade_of_America_Singles | Cavalcade of America | history DuPont
plays us | TheaterGuildontheAir | Theatre Guild on the Air | Broadway
plays us | HallmarkPlayhouse | Hallmark Playhouse
plays us | FordTheater | The Ford Theater
plays us | StudioOne | Studio One | Fletcher Markle
plays us | 1946MercurySummerTheatre | The Mercury Summer Theatre | Orson Welles
plays us | OrsonWelles-LesMiserables1937 | Les Misérables | Orson Welles Victor Hugo | 1937 1937
plays us | OTRR_Theater_Five_Singles | Theater Five
plays us | OTRR_Sears_Radio_Theater_Singles | Sears Radio Theater
plays,mystery us | zero-hour-1974-02-06-38-a-die-in-the-country-chapter-3 | The Zero Hour | Rod Serling
plays us | NBC_short_story | NBC Short Story
plays us | BestPlays | Best Plays | Broadway
plays us | OTRR_On_Stage_Singles_201901 | On Stage | Cathy Elliott Lewis
plays us | RadioReadersDigest | Radio Reader's Digest
plays uk | OTRR_Theatre_Royal_Singles | Theatre Royal | Laurence Olivier Ralph Richardson
plays us | OTRR_Matinee_Theater_Singles | Matinee Theater | Victor Jory
plays us | OTRR_Dangerously_Yours_Singles | Dangerously Yours | Victor Jory
plays uk | SaturdayNightTheatre | Saturday Night Theatre | BBC
plays za | springbok-theater-of-the-air-sa-xx-xx-xx-x-respect-your | Springbok Theatre of the Air
plays us | TheGeneralMillsRadioAdventureTheater77042424JourneyToTheCenterOfTheEarth | The General Mills Radio Adventure Theater | Tom Bosley
serial,plays us | OTRR_Certified_Romance_Singles | Romance
serial us | Dr.Christian_911 | Dr. Christian | Jean Hersholt
serial us | OTRR_Dr_Kildare_Singles | The Story of Dr. Kildare | Lew Ayres Lionel Barrymore
serial us | one-mans-family-1959-04-01-b-134-c-03-big-news-for-pinky | One Man's Family | Carlton E. Morse Barbour
serial us | MaPerkins021950 | Ma Perkins | soap opera
serial us | backstage-wife-1944-10-20-xx-tom-makes-plans-to-speak-with-philip-farnsworth | Backstage Wife | Mary Noble soap opera
serial us | otr_guidinglight | The Guiding Light | soap opera | 1937 1956
serial us | RomanceOfHelenTrent | The Romance of Helen Trent | soap opera | 1933 1960
serial us | OTRR_Claudia_Singles | Claudia | David
serial us | OTRR_Bright_Star_Singles | Bright Star | Irene Dunne Fred MacMurray
serial us | OTTR_The_Marriage_Singles | The Marriage | Hume Cronyn Jessica Tandy
serial uk | OTRR_Family_Doctor_Singles | Family Doctor
serial us | OTRR_Redbook_Dramas_Singles | Redbook Dramas
young us | LittleOrphanAnnie1 | Little Orphan Annie
young,adventure us | otr_captainmidnight | Captain Midnight
young,adventure us | JackArmstrong | Jack Armstrong, the All-American Boy
young,adventure us | Speed_Gibson_Of_The_International_Secret_Police | Speed Gibson of the International Secret Police
young,adventure us | Dick_Tracy_20161023 | Dick Tracy
young,adventure us | OTRR_Blue_Beetle_Singles | The Blue Beetle
young,adventure us | mark_trail | Mark Trail | nature
young,adventure us | OTRR_Ranger_Bill_Singles | Ranger Bill | forest
young,adventure us | OTRR_Magic_Island_Singles | Magic Island
young,adventure us | OTRR_Cruise_Of_The_Poll_Parrot_Singles | Cruise of the Poll Parrot | ship
young,adventure au | OTRR_Afloat_With_Henry_Morgan_Singles | Afloat with Henry Morgan | pirates
young,adventure us | OTRR_Adventure_Ahead_Singles | Adventure Ahead
young us | Lets_Pretend | Let's Pretend | fairy tales Nila Mack
young us | OTRR_Jerry_of_the_Circus_Singles | Jerry of the Circus
young us | AdventuresofFrankMerriwell | The Adventures of Frank Merriwell
young us | OTRR_Firefighters_Singles | Fire Fighters
young us | OTRR_Tales_From_The_Diamond_K_Singles | Tales of the Diamond K
history us | You_Are_There_OTR | You Are There | CBS Is There
history us | OTRR_American_History_Singles | American History Through the Eyes of Radio | | 0 0
history us | OTRR_Words_At_War_Singles | Words at War | books
history us | OTRR_Hello_Americans_Singles | Hello Americans | Orson Welles
history us | OTRR_Pacific_Story_Singles | The Pacific Story
history us | OTRR_Soldiers_Of_The_Press_Singles | Soldiers of the Press
history us | OTRR_You_Cant_Do_Business_With_Hitler_Singles | You Can't Do Business with Hitler
history us | OTRR_Proudly_We_Hail_Singles | Proudly We Hail | army
history us | OTRR_Ports_Of_Call_Singles | Ports of Call | travel
history au | TheDambusters1954OtrAustralianRadio | The Dam Busters | | 1954 1954
`;

const OUT = new URL("../js/apps/radio-shelf.js", import.meta.url), keep = process.argv.includes("--keep"), kinds = new Set(CATEGORIES.map((c) => c.id)), lands = new Set(COUNTRIES.map((c) => c[1]));
const seeds = LIST.trim().split("\n").map((line) => {
  const [what, id, name, also = "", years = ""] = line.split("|").map((x) => x.trim()), [k, country] = what.split(" ");
  if (!id || !name || !lands.has(country) || !k.split(",").every((x) => kinds.has(x))) throw new Error(`What is this?  ${line}`);
  return { id, name, kinds: k.split(","), country, also, years: years ? years.split(" ").map(Number) : [] };
});
for (const [i, s] of seeds.entries()) if (seeds.findIndex((x) => x.id === s.id) !== i) throw new Error(`${s.id} is there twice`);
let old = [];
if (keep) try {
  old = (await import(OUT)).SHELF;
} catch {}

const lines = new Array(seeds.length), queue = [...seeds.entries()], wrong = [];
async function worker() {
  for (let next; (next = queue.shift()); ) {
    const [i, s] = next, had = old.find((x) => x.id === s.id);
    let count = had?.count, from = had?.from, to = had?.to;
    if (!had) for (let go = 1; go <= 3; go++) try {
      const { episodes } = await details(s.id, undefined, s.name), all = episodes.map((e) => +e.date.slice(0, 4)).filter(Boolean).sort((a, b) => a - b);
      count = episodes.length;
      // one wrong year among hundreds is a slip of the pen: a fiftieth at each end is not counted
      const cut = Math.floor(all.length / 50);
      [from, to] = s.years.length === 2 ? s.years : [all[cut], all[all.length - 1 - cut]];
      if (from === undefined) console.log(`${s.name} (${s.id}): no dates in ${count} files, such as ${episodes[0]?.file}`);
      if (!count) wrong.push(`${s.name} (${s.id}): nothing to hear`);
      else if (!s.years.length && all.length < count / 2) console.log(`${s.name}: dates for only ${all.length} of ${count} (${yearsOf(episodes).join(" ")})`);
      break;
    } catch (e) {
      if (go === 3) wrong.push(`${s.name} (${s.id}): ${e.message}`);
      else await new Promise((r) => setTimeout(r, 2000 * go));
    }
    if (count) lines[i] = `  [${[s.id, s.name, s.kinds.join(" "), s.country, from || 0, to || 0, count, s.also].map((x) => JSON.stringify(x)).join(", ")}],\n`;
  }
}
await Promise.all(Array.from({ length: 6 }, worker));
if (wrong.length) console.log("LEFT OUT:\n  " + wrong.join("\n  "));
const good = lines.filter(Boolean);
writeFileSync(OUT, `// The series on Radio Theatre's shelf: written by tools/make_radio.mjs, which holds the list
// and says how it is counted.  The best known come first.
//   the item at the Internet Archive, name, kinds, country, first and last year, broadcasts, other words
export const SHELF = [
${good.join("")}].map(([id, name, kinds, country, from, to, count, also]) => ({ id, name, kinds: kinds.split(" "), country, from, to, count, also }));
`);
console.log(`${good.length} series of ${seeds.length}`);
