// The tunes of La Bohème, by Puccini (1896), for the toy theatre's orchestra.  The melodies follow two sources:
// the openings in Barlow and Morgenstern's Dictionary of Opera and Song Themes, as set in **kern by Eva and Daniel
// Shanahan (github.com/shanahdt/bm_vocal_themes), and Attilio Nuti's manuscript pot-pourri from the opera (Scuola
// Verdi, Prato; on the Internet Archive).  The accompaniments are simplified for four or five players.
// name: [title, beats a minute, voice, melody, chords, how the chords are played, moved up by so many semitones, more]
// A chord is name:beats, and "-" is a rest.  sounds.js has the notation of the melodies.
const love = "a5q. g#5e f#5q a5q g#5e f#5e e5q+t b4t b4t b4t c#5t d5t c#5u b4t a4q", loved = "A:2 D:2 A:2 E7:2 A:2";
const sleeping = "g4e. g4s c5q c5q re. c5s c5s d5s eb5s c5s bb4q bb4q+e re bb4e. c5s ab4q ab4e g4e f4e g4e ab4e. rs rh.", slept = "-:1 Cm:4 Bb:4 Ab:2 Fm:2 G:3";
const vo = "c5h c4s e4s g4s c5s b4h c4s e4s g4s b4s a4h.+e a4e b4e c5e b4e a4e";
// The last six are not Puccini's.  They were written for The King in Yellow, and Cassilda's Song goes to its tune.
const kiy = { from: "The King in Yellow" };
export const SCORES = {
  bohemians: ["The Bohemians", 168, "string", "a5q. a5q. g5e g5e g5e g5q d5e f#5q. f#5q f#5e e5q e5e e5q b4e d5q. d5q.+e re re rq d5e c#5q c#5e e5q c#5e c#5q. b4q b4e c#5q e5e g#5q a5e c#6q a5e g#5q f#5e a5q. e5q.+q e5e d5q c#5e f#5q g#5e a5q c#6e b5q.+q e5e a5q. a4e d5e f#5e",
    "D:3 Em7:3 D:3 E7:3 D:6 A:3 E7:3 A:3 F#m:3 A:3 A:1.5 D:1.5 F#m:3 E7:3 A7:3", "lilt", -4],
  hand: ["Your Tiny Hand", 52, "string", "ab4e ab4e ab4e ab4e ab4e ab4e ab4q ab4s ab4s eb5e eb5e db5e c5e bb4q re ab5e f5q.", "-:0.5 Db:4 Ab7:2 Ebm:2 Db:1.5", "harp", 0],
  mimi: ["They Call Me Mimì", 54, "string", "e4q re f#4e g4e a4e bb4e e5e d5q f5e. f5s g#4q e5e. e5s e5e a4q re rq re. a4s a4q f#4q e4q g4q f#4q a4q rt b4t c#5t d5t b4t d5t c#5q c#5e re rq",
    "A7:2 Em7b5:2 Gm:2 E7:2 A7:4 D:2 A7:2 D:2 Em7:2 A7:3", "hold", 0],
  love: ["Love Theme", 58, "string", "e5q " + love + " rq", "-:1 " + loved + " A:1", "harp", -1, { eight: true }],
  moonlight: ["O Lovely Girl", 58, "string", "rt a4t a4t a4t b4t c#5t g#4q g#4q+e re g#4t a4t b4t c#5q c#5e re rq e5q " + love, "-:2 C#m:2 E:2 A:4 " + loved, "harp", 0, { eight: true }],
  flowers: ["The Flower Girl", 150, "flute", "a4e c5e e5e b4q. a4e c5e e5e b4q. b4e re b4e g5q g5e e5q f#5e d5q. d5q. rq.", "-:1.5 G:6 C:1.5 A7:1.5 D7:4.5", "lilt", 0],
  bonnet: ["The Pink Bonnet", 88, "flute", "e4e f#4e g#4e a4e b4e c#5e d5e e5e c#5e f#5q. c#5e e5q. c#5e b4e re a4q.", "-:1.5 A:3 D:2 A:2 E7:1 A:1.5", "pizz", 0],
  musetta: ["Musetta's Waltz", 126, "string", `${vo} c5e f4e f4q f4q+e g4e a4e b4e a4e g4e b4e e4e e4q e4q+e g3e a3e c4e e4e g4e ${vo} g5e e5e d5e c5e a4e e4e+e g4e+q d4e e4e c4q+e g3e c4e e4e c5e c4e g4e g3e c4q re c4e d4q e4q+e f4q d4e e4e f4e e4e d4e c4e d4e e4e f4e g4e a4e bb4e c5e c#5e d5e re c4e d4q e4q+e f4q d4e e4e f4e e4e d4e c4q e4e f4e g4q a4e d5e c5q. re`,
    "C:3 Em:3 F:3 Dm7:3 G7:6 C:6 C:3 Em:3 F:3 Dm7:3 C:1 G7:1 F:1 C:1 G7:2 C:6 F:3 Dm:3 C7:6 F:3 Dm:3 C7:3 Gm:1 G7:1 C:2", "waltz", 4],
  tollgate: ["The Toll Gate", 96, "flute", "rq a5e re g5e re f5e re e5e re d5e f5e e5e re rq rq f5e re e5e re d5e re c5e re bb4e d5e a4e re rq d4e re rq d5e re rq d5e re rq d6e re rq rw", "D5:28", "shiver", 0, { fifth: true }],
  farewell: ["Mimì's Farewell", 58, "string", "re ab4s ab4s ab4e ab4s ab4s bb4e bb4s bb4s c5e c5s ab4s eb5q db5e re re ab4e gb4e f4e eb4q eb4q db5q c5e bb4e c5e ab4e f4e gb4e ab4q eb4e f4e db4q db4q rh",
    "Db:2 Ebm:1 Ab7:1 Ab7:1 Db:3 Ab7:2 Ebm:2 Fm:1 Bbm:1 Ab7:2 Db:4", "hold", 0],
  goodbye: ["Goodbye, Sweet Waking", 54, "string", "re bb4e db5e eb5e ab4s bb4s cb5s db5s bb4q db4e eb4e f4t gb4t ab4t gb4q gb4q+e re", "Gb:2 Abm:1 Gb:1 Ebm:1 Db7:1 Gb:3", "harp", 0],
  absent: ["O Mimì, You Return No More", 72, "string", "g4q. a4e b4e c5e a4e c5e b4e a4e g4e a4e b4e d5e f5e a5e g5q. e5e d5e c5e a4e c5e d5q d5e d5e c5e b4e g4e b4e a4e g4q a4e b4e c5e a4e c5e b4e a4e g4e a4e b4e d5e f5e a5e g5q. g5e f5e e5e d5e c5e f5e a4e b4e c5e d5q e5q c5q c5e. c5s",
    "C:4 G7:4 C:2 D7:2 Dm7:2 G7:2 C:4 G7:4 C:2 F:2 Dm7:2 G7:2 C:2", "hold", 0],
  coat: ["The Old Coat", 58, "reed", "g#3e g#3s g#3s g#3e g#3e g#3e g#3e rs g#3s a#3s b#3s c#4q b3q g#3e g#3s g#3s rq", "C#m:2 G#7:2 C#m:1 E:1 C#m:2", "pizz", 0],
  sleeping: ["Have They Gone?", 50, "string", sleeping, slept, "hold", 0],
  lament: ["The Last Chords", 56, "brass", sleeping, slept, "hold", 1, { eight: true }],
  tea: ["A Fine Afternoon", 116, "flute", "c5q a4e c5e f5q c5q d5q bb4e d5e c5h a4q f4e a4e g4q c5q a4e bb4e g4e e4e f4h", "F:4 Bb:2 F:2 F:2 C7:4 F:2", "pizz", 0, kiy],
  again: ["The Same Afternoon", 66, "reed", "c5q a4e c5e f5q c5q d5q bb4e d5e c5h a4q f4e a4e g4q c5q a4e bb4e g4e e4e f4h", "Fm:4 Bb:2 F:2 Fm:2 C7:4 Fm:2", "pizz", -5, kiy],
  pallid: ["The Masque", 164, "string", "d5h f5q a5h g#5q a5h f5q d5h. e5h g5q bb5h a5q g5h e5q c#5h. d5h f5q a5h g#5q a5h d6q bb5h. a5q g5q f5q e5q c#5q a4q d5h. d5q rh", "Dm:12 A7:3 Gm:3 A7:6 Dm:6 D7:3 Gm:3 Dm:3 A7:3 Dm:6", "waltz", 0, kiy],
  cassilda: ["Cassilda's Song", 76, "flute", "e4e a4q b4e c5q b4e a4q e5e d5q b4e e5q d5e c5q b4e a4q g#4e b4q e4e a4q b4e c5q d5e e5q f5e e5q d5e c5q b4e a4q. a4q. re re", "-:0.5 Am:4.5 E7:1.5 Am:3 E7:3 Am:1.5 F:1.5 C:1.5 E7:1.5 Am:3 Dm:1.5 Am:1", "harp", 0, kiy],
  hali: ["The Lake of Hali", 50, "flute", "e5h. d#5q e5h. b4q c5h. b4q a4w e5h. d#5q e5h g5h f#5h. e5q d#5w", "Am:8 F:4 Am:8 Em:4 B7:8", "hold", 0, kiy],
  yellow: ["The King Comes", 52, "brass", "e4h. bb4q a4h. e4q f4h. b4q bb4w", "E5:4 A5:4 F5:4 E5:4", "shiver", -5, { ...kiy, eight: true }],
};
