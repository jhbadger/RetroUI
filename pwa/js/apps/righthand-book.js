// Right-Hand Piano's lessons and songs.  The order of things, the exercises and the way of writing
// music down follow the book "Right-Handed Piano: A Complete Tutorial"; the words are the program's
// own, and the tunes are traditional or long out of copyright.
//   music: letter notation; f: fingers, a chord's written together; m: beats in a bar; bpm: beats a
//   minute; unit: a beat as a part of a crotchet, when it is not one; pedal: it wants the pedal
const x = (title, music, f = "", more = {}) => ({ title, music, f, m: 4, bpm: 66, ...more });
const drill = (title, game, more = {}) => ({ title, game, ...more });
const C5 = "1 2 3 4 5 4 3 2 1";

export const PARTS = [
  ["Getting Started", [
    { id: "setup", title: "Sitting Comfortably", ch: 2, say: [
      "One hand can play melody, harmony and bass.  It will do more travelling than either of two hands would, so begin by making it easy for it.",
      "Sit high enough that your forearm is about level with the keys, and far enough back that your elbow is a little in front of you.  Try sitting slightly to the left of the middle: that puts the notes you play most in front of your right shoulder, and the low ones within reach.",
      "Let your arm hang, and look at the shape your hand takes by itself.  That loose curve is the one to bring to the keys.",
      "Stop for a minute every ten or fifteen, and at once if anything hurts.  If you are recovering from an injury, what your doctor or therapist says comes before anything here."],
      items: [x("The relaxed drop", "E – – – | E – – – | G – – – | C – – –", "3 3 3 3", { bpm: 60, say: "Lift your forearm, and let the hand fall onto the key with the middle finger.  The weight of the arm plays the note; the finger only passes it on." })] },
    { id: "keys", title: "Finding Your Way", ch: 3, say: [
      "The black keys come in twos and threes, all the way along.  They are your landmarks: the white key just left of a pair is always C, and the one just left of a group of three is always F.",
      "White keys are named A to G, over and over.  To the right is up, to the left is down.  The C nearest the middle of a piano is called middle C, and is marked on the keyboard below.",
      "In the music here, plain letters are the notes from middle C upwards.  C' is an octave higher, and C, an octave lower.  Each lasts a beat; a dash holds it for another."],
      items: [drill("Find the key", "find", { keys: "C F", say: "Find every one of these.  Look for the black keys first." }), drill("Find any white key", "find", { keys: "C D E F G A B" }),
        x("Middle C and its neighbours", "C D E F | G A B C' | C' B A G | F E D C", "", { say: "Any finger will do.  Say the names as you play." }), x("Jumping an octave", "C C' C C' | C – – –", "1 5 1 5 1"), x("Below middle C", "G, – C – | G, – C –", "1 4 1 4")] },
    { id: "five", title: "Five Fingers, Five Keys", ch: 4, say: [
      "Fingers are numbered from the thumb: 1 is the thumb, 5 the little finger.  Put your thumb on middle C, and let each finger rest on the next white key.  This is home.",
      "Listen for evenness.  The fourth and fifth fingers will be quieter than the others at first, and the thumb will thump.  Notice it, and don't force anything."],
      items: [x("Up and down", "C D E F | G F E D | C – – –", C5), x("One finger at a time", "C C C C | D D D D | E E E E | F F F F | G G G G", "1 1 1 1 2 2 2 2 3 3 3 3 4 4 4 4 5 5 5 5"),
        x("Neighbours", "(C D) (C D) (C D) (C D) | (D E) (D E) (D E) (D E)\n(E F) (E F) (E F) (E F) | (F G) (F G) (F G) (F G)", "1 2 1 2 1 2 1 2 2 3 2 3 2 3 2 3 3 4 3 4 3 4 3 4 4 5 4 5 4 5 4 5", { bpm: 50, say: "Two notes to a beat, like “one-and two-and”." }),
        x("Skips", "C E D F | E G F D | C – – –", "1 3 2 4 3 5 4 2 1"), x("The same hand on G", "G A B C' | D' C' B A | G – – –", C5), x("The same hand on F", "F G A Bb | C' Bb A G | F – – –", C5, { say: "The fourth finger is on a black key: B flat, just left of B." }), x("The same hand on A", "A B C' D' | E' D' C' B | A – – –", C5, { say: "All white keys, and yet it sounds sadder.  This is a minor key." })] },
    { id: "pulse", title: "A Steady Beat", ch: 5, say: [
      "Count aloud: 1, 2, 3, 4, and round again, like walking.  The beat goes on whatever happens.  If you miss a note, let it go and play the next one in its place.",
      "Learn waits for you, which is for finding the notes.  In Time doesn't: it is for keeping the beat.  Choose a tempo at which you can play the hardest bar."],
      items: [x("A note on every beat", "C D E F | G F E D | C D E F | G F E D | C – – –", "1 2 3 4 5 4 3 2 1 2 3 4 5 4 3 2 1"), x("Holding", "C – E – | G – – – | G – E – | C – – –", "1 3 5 5 3 1"),
        x("Silences", "C R C R | E R E R | G R G R | C – – R", "1 1 3 3 5 5 1", { say: "R is a beat of rest: lift the finger, and go on counting." }), x("Two to a beat", "(C D) (E F) (G F) (E D) | (C D) (E F) (G F) (E D) | C – – –", "1 2 3 4 5 4 3 2 1 2 3 4 5 4 3 2 1", { bpm: 54 }),
        x("Long and short together", "C E G – | (G F) (E D) C – | E (E F) G G | C – – –", "1 3 5 5 4 3 2 1 3 3 4 5 5 1"), x("In three", "C E G | C E G | G E C | C – –", "1 3 5 1 3 5 5 3 1 1", { m: 3, bpm: 84, say: "A little weight on each 1, and it begins to swing." }),
        x("In six", "C – – E – – | G – – E – – | C – E G – E | C – – – – –", "1 3 5 3 1 3 5 3 1", { m: 6, unit: 0.5, bpm: 132, say: "Six quick counts, felt as two slow ones: ONE two three FOUR five six." }), x("The long and the short", "E· D/ C – | E· D/ C – | G· F/ E D | C – – –", "3 2 1 3 2 1 5 4 3 2 1", { say: "The dot adds half a beat.  The short note belongs to the next beat, and leads into it." })] },
    { id: "tunes", title: "First Tunes", ch: 6, say: [
      "Look at a tune before you play it: where it climbs, where it repeats, where the long notes are.  Tap its rhythm.  Then play a line at a time, and only then join them.",
      "Once the notes are safe, sing it with your hand: a little louder as it climbs, softer as it falls, and a small breath between the phrases."],
      items: [{ song: "buns" }, { song: "twinkle" }, { song: "mary" }, { song: "row" }, { song: "jacques" }, { song: "ode" }] }]],
  ["Widening the Hand", [
    { id: "thumb", title: "Beyond Five Notes", ch: 7, say: [
      "There are four ways out of the five-finger position: stretch to a note, move the whole hand, pass the thumb under, or cross a finger over it.",
      "Going up, the thumb starts to travel as soon as it has played, and is waiting under the hand when it is needed.  Coming down, the third finger steps over the thumb.  The arm glides along; the wrist stays level."],
      items: [x("Moving house", "C D E F | G F E D | C – – – | R R R R\nG A B C' | D' C' B A | G – – – | R R R R", "1 2 3 4 5 4 3 2 1 1 2 3 4 5 4 3 2 1", { say: "Use the empty bar to look where the thumb must land, and carry the hand there with your arm." }),
        x("Thumb under", "E F E F | E F E F | C D E F | G – – –", "3 1 3 1 3 1 3 1 1 2 3 1 2", { bpm: 54, say: "Only the one place where it is hard.  There should be no gap and no bump." }), x("C major, up and down", "C D E F | G A B C' | B A G F | E D C –", "1 2 3 1 2 3 4 5 4 3 2 1 3 2 1", { bpm: 60 }),
        x("C major, twice as quick", "(C D) (E F) (G A) (B C') | (B A) (G F) (E D) C", "1 2 3 1 2 3 4 5 4 3 2 1 3 2 1", { bpm: 50 }),
        x("Two octaves", "C D E F | G A B C' | D' E' F' G' | A' B' C'' –\nB' A' G' F' | E' D' C' B | A G F E | D C – –", "1 2 3 1 2 3 4 1 2 3 1 2 3 4 5 4 3 2 1 3 2 1 4 3 2 1 3 2 1"),
        x("G major", "G A B C' | D' E' F#' G' | F#' E' D' C' | B A G –", "1 2 3 1 2 3 4 5 4 3 2 1 3 2 1"), x("F major", "F G A Bb | C' D' E' F' | E' D' C' Bb | A G F –", "1 2 3 4 1 2 3 4 3 2 1 4 3 2 1", { say: "The thumb dislikes black keys, so here it goes under after the fourth finger." })] },
    { id: "black", title: "Black Keys and New Keys", ch: 8, say: [
      "A sharp (#) is the next key to the right, a flat (b) the next to the left, black or white.  From one key to the very next is a half step; two of them make a whole step.",
      "Every major scale climbs in the same way: whole, whole, half, whole, whole, whole, half.  From C that needs only white keys.  From G it needs an F sharp, and from F a B flat.",
      "The same tune can start on any note, if you keep its steps.  Moving it is called transposing."],
      items: [x("All twelve notes", "C C# D D# | E F F# G | G# A A# B | C' – – –", "1 3 1 3 1 2 3 1 3 1 3 1 2", { say: "Third finger on every black key.  The thumb takes the white ones, and the second helps where two white keys touch." }), drill("Find the black keys", "find", { keys: "C# Eb F# Ab Bb" }),
        x("D major", "D E F# G | A B C#' D' | C#' B A G | F# E D –", "1 2 3 1 2 3 4 5 4 3 2 1 3 2 1"), x("Bright and dark", "C D E F | G – C – | C D Eb F | G – C –", "1 2 3 4 5 1 1 2 3 4 5 1", { say: "One note is a half step lower, and the weather changes." }),
        x("Ode to Joy, in G", "B B C' D' | D' C' B A | G G A B | B· A/ A –\nB B C' D' | D' C' B A | G G A B | A· G/ G –", "3 3 4 5 5 4 3 2 1 1 2 3 3 2 2 3 3 4 5 5 4 3 2 1 1 2 3 2 1 1", { bpm: 80 }), x("Jingle Bells, in F", "A A A – | A A A – | A C' F G | A – – –\nBb Bb Bb Bb | Bb A A (A A) | C' C' Bb G | F – – –", "3 3 3 3 3 3 3 5 1 2 3 4 4 4 4 4 3 3 3 3 5 5 4 2 1", { bpm: 100 }), { song: "greensleeves" }] },
    { id: "reading", title: "Reading Notes", ch: 9, say: [
      "Written music puts notes on five lines and in the spaces between them: the higher on the page, the higher the sound.  The curl of the treble clef winds round the line of G.",
      "The lines, from the bottom, are E G B D F, and the spaces spell F A C E.  Middle C has a short line of its own, below.",
      "Don't name every note.  From a line to the next space is a step; from a line to the next line is a skip.  Read the first note, then follow the shape.",
      "Any music here can be shown on the staff: choose Staff above the music.  Sharps and flats are written beside each note, so there is no key signature to remember."],
      items: [drill("Five notes", "read", { keys: "C D E F G", say: "Play the note you see." }), drill("An octave", "read", { keys: "C D E F G A B C'" }), drill("The whole treble staff", "read", { keys: "C D E F G A B C' D' E' F' G'" }), drill("The bass staff", "read", { keys: "C, D, E, F, G, A, B, C" }),
        x("Steps and skips", "C D E D | C E G E | F D E C | D – C –", "1 2 3 2 1 3 5 3 4 2 3 1 2 1", { staff: true })] },
    { id: "touch", title: "Touch", ch: 10, say: [
      "How loud a note is depends only on how fast the key goes down.  Pressing it harder afterwards does nothing but tire you.",
      "Legato joins notes: one key comes up as the next goes down, like walking.  Staccato lets go at once, as if the key were hot.",
      "Voicing is the skill to spend time on.  In a chord, lean your hand a little towards the note you want heard, and keep the other fingers light.  In the right hand the tune is mostly under the weakest fingers, so it needs the help.",
      "Loudness is only measured on a keyboard connected by MIDI, or when you strike the keys on the screen nearer their front edge for louder."],
      items: [x("Loud and soft", "C – C – | C – C – | C D E F | G F E D | C – – –", "1 1 1 1 1 2 3 4 5 4 3 2 1", { say: "Grow through the first four notes.  Then the five-finger pattern three times: softly, middling, and loud." }), x("Two notes, one of them louder", "[C G] – – – | [C G] – – – | [C G] – – – | [C G] – – –", "15 15 15 15", { say: "First as it comes.  Then bring out the G; then the C; then the G again." }),
        x("A tune above a held note", "[C E] F G F | E – – –\n[C E] F G F | E D C –", "13 4 5 4 3 13 4 5 4 3 2 1", { say: "Keep the thumb down on C, quietly, all through the bar." }), x("Pairs", "(C D) R (E F) R | (G F) R (E D) R | C – – –", "1 2 3 4 5 4 3 2 1", { say: "Fall into the first note of each pair, and lift off the second, like a sigh." })] }]],
  ["Harmony in One Hand", [
    { id: "chords", title: "Chords", ch: 11, say: [
      "Play a key, miss one, play one, miss one, play one: that is a triad.  From C it is C E G, and takes its name from the note it stands on.",
      "Four half steps to the middle note make it major; three make it minor.  The outer notes are the same.",
      "The chords on the first, fourth and fifth notes of a scale, C, F and G in C major, will go with most of the tunes you know.  G pulls you back to C, and an F added to it (G7) pulls harder.",
      "If you can't press three keys together comfortably, play them one after another.  It is just as good."],
      items: [x("Home, away, and back", "[C E G] – – – | [F A C'] – – – | [G B D'] – – – | [C E G] – – –", "135 135 135 135"), x("One note at a time", "C E G – | F A C' – | G B D' – | C E G –", "1 3 5 1 3 5 1 3 5 1 3 5"), x("Major to minor", "[C E G] – [C Eb G] – | [F A C'] – [F Ab C'] – | [G B D'] – [G Bb D'] – | [C E G] – – –", "135 135 135 135 135 135 135"),
        x("With a minor chord", "[C E G] – – – | [A C' E'] – – – | [F A C'] – – – | [G B D'] – – – | [C E G] – – –", "135 135 135 135 135"), drill("Build the chord", "chord", { chords: "C F G Am Dm Em", say: "Press all three notes, in any order and any octave." }), drill("Major or minor?", "ear", { say: "Listen, and say which it is." })] },
    { id: "inversions", title: "Chords That Fit the Hand", ch: 12, say: [
      "A chord is the same chord whichever of its notes is lowest.  Putting another one at the bottom is called an inversion.",
      "That saves you a great deal of jumping.  Keep the notes two chords have in common, and let the others go to the nearest place.",
      "It also lets you choose the top note, which is where the tune will be."],
      items: [x("Climbing", "[C E G] – [E G C'] – | [G C' E'] – [C' E' G'] – | [G C' E'] – [E G C'] – | [C E G] – – –", "135 125 135 135 135 125 135"), x("Hardly moving", "[C E G] – – – | [C F A] – – – | [B, D G] – – – | [C E G] – – –", "135 135 125 135"), x("With G7", "[C E G] – – – | [C F A] – – – | [B, F G] – – – | [C E G] – – –", "135 145 145 135"),
        x("Smooth as can be", "[C E G] – – – | [C E A] – – – | [C F A] – – – | [B, D G] – – – | [C E G] – – –", "135 135 135 125 135"), x("In G", "[G B D'] – – – | [G C' E'] – – – | [F# C' D'] – – – | [G B D'] – – –", "135 135 145 135"), x("In F", "[F A C'] – – – | [F Bb D'] – – – | [E Bb C'] – – – | [F A C'] – – –", "135 135 145 135"),
        drill("Put this note on top", "top", { chords: "C F G", say: "Play the chord with the note asked for as its highest, and the other two close beneath it." })] },
    { id: "patterns", title: "Accompaniments", ch: 13, say: [
      "The same chord can murmur, march or dance.  These patterns are what the left hand usually does; learn them on their own before you put a tune to them.",
      "When the bass lies out of reach, don't stretch: move.  Play it, let it go, and carry the hand up to the chord."],
      items: [x("Broken chord", "C, C E G | C, C E G | C, C E G | C, – – –", "1 1 3 5 1 1 3 5 1 1 3 5 1"), x("Rolling", "C, C E G E C | C, C E G E C | C, – – – – –", "1 1 3 5 3 1 1 1 3 5 3 1 1", { m: 6, unit: 0.5, bpm: 120 }), x("Alberti's pattern", "(C G) (E G) (C G) (E G) | (C A) (F A) (C A) (F A)\n(B, G) (D G) (B, G) (D G) | (C G) (E G) C –", "1 5 3 5 1 5 3 5 1 5 3 5 1 5 3 5 1 5 2 5 1 5 2 5 1 5 3 5 1", { bpm: 58, say: "Lowest, highest, middle, highest.  Rock the hand like a pendulum; Mozart was fond of this." }),
        x("Waltz, close together", "C [E G] [E G] | C [F A] [F A] | B, [D G] [D G] | C [E G] [E G]", "1 35 35 1 35 35 1 25 25 1 35 35", { m: 3, bpm: 88 }), x("Waltz, with a real bass", "C, [E G] [E G] | F, [F A] [F A] | G, [D G] [D G] | C, [E G] [E G]", "1 24 24 1 24 24 1 25 25 1 24 24", { m: 3, bpm: 72, pedal: true, say: "Look at the chord while you are still playing the bass.  The pedal keeps the low note alive." }),
        x("March", "C, [E G] G, [E G] | F, [F A] C, [F A] | G, [D G] D, [D G] | C, [E G] G, [E G]", "1 24 1 24 1 24 1 24 1 25 1 25 1 24 1 24", { bpm: 72, pedal: true }), x("Arpeggio", "C E G C' | E' G' C'' – | C'' G' E' C' | G E C –", "1 2 3 1 2 3 5 5 3 2 1 3 2 1")] },
    { id: "pedal", title: "The Pedal", ch: 14, say: [
      "The right-hand pedal lets notes ring after you have left them.  For one hand it is the most useful thing on the instrument: the bass goes on sounding while you play somewhere else.",
      "Change it when the harmony changes.  Play the new note first, and then let the pedal up and straight down again, so that the finger holds the new sound while the old one is cleared: play, up, down.",
      "Here it is the space bar, the pedal of a connected keyboard, or the Pedal button, which you tap on and off.  Automatic Pedal, in the Sound menu, does it for you in music that needs it, so that you can learn the notes first.",
      "If it sounds muddy, change more often.  Low notes and scales blur soonest."],
      items: [x("Hearing it", "C R E R | G R C' R | [C E G] – – –", "1 3 5 5 135", { pedal: true, say: "Lift your hand in the rests.  With the pedal down, they all ring together." }), x("Play, up, down", "[C E G] – – – | [C F A] – – – | [B, D G] – – – | [C E G] – – –", "135 135 125 135", { pedal: true, bpm: 60 }),
        x("Bass, leap, chord", "C, [E G C'] – – | F, [F A C'] – – | G, [D G B] – – | C, [E G C'] – –", "1 125 1 135 1 135 1 125", { pedal: true, bpm: 60 }), x("A wave", "C, G, C E G C' | F, C F A C' F' | G, D G B D' G' | C, G, C E G C'", "1 3 1 2 3 5 1 3 1 2 3 5 1 3 1 2 3 5 1 3 1 2 3 5", { m: 6, unit: 0.5, bpm: 120, pedal: true })] },
    { id: "together", title: "Tune and Harmony Together", ch: 15, say: [
      "This is what everything has been leading to.  There are five ways to do it, and here they are with the same tune, from the easiest to the richest.",
      "1: one note under the tune, on the strong beats.  2: a whole chord under it, as in a hymn.  3: a bass note just before the beat, caught in the pedal, and then a leap up to the tune.  4: the thumb sings, and the other fingers answer with light chords.  5: a sweep up from the bass that lands on the tune.",
      "In all of them the tune must be the loudest thing.  Play the bass round, not hard, since it rings for a long time, and everything in between softly.",
      "Notes in { } come just before the beat."],
      items: [x("The leap", "{C,}C' – – – | {F,}A' – – – | {G,}B – – – | {C,}C' – – –", "", { pedal: true, bpm: 60, say: "Hover over the tune's note first.  Dip down for the bass with the thumb, and be back in time for the beat." }),
        ...["harmony", "block", "bass", "thumb", "flow"].map((way) => ({ song: "twinkle", way }))] },
    { id: "leaps", title: "Moving Across the Keyboard", ch: 16, say: [
      "Your eyes leap first.  Look at the key you are going to before you leave the one you are on.",
      "Let the arm carry the hand in a low, flat arc, close to the keys, and let the fingers take the shape of the next chord on the way.",
      "The pedal gives you the time: leave a note as soon as it has sounded."],
      items: [x("Octaves", "C C, C C, | C C,, C C,, | C – – –", "3 3 3 3 3 3 3 3 3", { bpm: 60 }), x("Bass to chord", "C, [E G C'] C, [E G C'] | F, [F A C'] F, [F A C'] | G, [D G B] G, [D G B] | C, [E G C'] – –", "1 125 1 125 1 135 1 135 1 135 1 135 1 125", { pedal: true, bpm: 60 }),
        x("Stride", "C, [E G C'] G,, [E G C'] | F, [F A C'] C, [F A C'] | G, [D G B] D, [D G B] | C, [E G C'] C, –", "1 125 1 125 1 135 1 135 1 135 1 135 1 125 1", { pedal: true, bpm: 60 }), x("Three octaves", "C, E, G, C | E G C' E' | G' C'' G' E' | C' G E C | G, E, C, –", "1 2 3 1 2 3 1 2 3 5 3 2 1 3 2 1 3 2 1", { pedal: true }),
        x("Ode to Joy, with a bass", "{C,}E E F G | {G,}G F E D | {C,}C C D E | {G,}E· D/ D –\n{C,}E E F G | {G,}G F E D | {C,}C C D E | {G,}D· C/ C –", "", { pedal: true })] }]],
  ["Styles", [
    { id: "styles", title: "Hymn, Waltz, Blues", ch: 21, say: [
      "What you know already is enough for several kinds of music: only the pattern and the touch are different.",
      "The blues needs surprisingly little.  Two notes, the third and the seventh, are a whole chord; and from C7 to F7 both just slip down by a half step."],
      items: [x("A chorale", "[E G C'] [F A C'] [G B D'] [G C' E'] | [A C' F'] [G C' E'] [G B D'] –\n[G C' E'] [A C' F'] [G C' E'] [G B D'] | [E G C'] [D G B] [E G C'] –", "", { bpm: 56, pedal: true, say: "Join the top notes, whatever happens underneath." }), x("A waltz", "C, [E G C'] [E G C'] | F, [F A C'] [F A C'] | G, [F G B] [F G B] | C, [E G C'] –", "1 125 125 1 135 135 1 135 135 1 125", { m: 3, bpm: 92, pedal: true }),
        x("The blues scale", "C Eb F F# | G Bb C' – | C' Bb G F# | F Eb C –", "1 2 3 4 1 2 3 3 2 1 4 3 2 1", { bpm: 80 }),
        x("Twelve-bar blues", "C, [E Bb] R [E Bb] | C, [E Bb] R [E Bb] | C, [E Bb] R [E Bb] | C, [E Bb] R [E Bb]\nF, [Eb A] R [Eb A] | F, [Eb A] R [Eb A] | C, [E Bb] R [E Bb] | C, [E Bb] R [E Bb]\nG, [F B] R [F B] | F, [Eb A] R [Eb A] | C, [E Bb] R [E Bb] | G, [F B] R [F B]", "", { bpm: 88, pedal: true }),
        x("A ballad", "{C,}C G E G | {G,}B, G D G | {A,}C A E A | {F,}C A F A | {C,}[C E G] – – –", "", { bpm: 66, pedal: true })] },
    { id: "expression", title: "Making It Yours", ch: 24, say: [
      "Three questions are enough for a lifetime.  Can I hear the tune?  Is the beat steady?  Does it sound comfortable?",
      "Take a tune you know and play it three times: tenderly, joyfully and grandly.  The notes are the same, and the music isn't.",
      "Then find a tune of your own by ear.  Sing the first note, find it on the keyboard, and go on one note at a time.  Write it down with New Piece in the File menu, add the names of its chords, and the program will arrange it for you in all five ways."],
      items: [{ song: "grace" }, { song: "minuet" }, { song: "elise" }] }]],
];

/** the songbook: a tune, its chords bar by bar, and how it goes */
const s = (id, title, from, level, music, chords, f = "", more = {}) => ({ id, title, from, level, music, chords, f, m: 4, bpm: 84, ...more });
export const SONGS = [
  s("buns", "Hot Cross Buns", "An English street cry", 1, "E D C – | E D C –\n(C C) (C C) (D D) (D D) | E D C –", "C G C C | C G C C | C G | C G C C", "3 2 1 3 2 1 1 1 1 1 2 2 2 2 3 2 1"),
  s("twinkle", "Twinkle, Twinkle, Little Star", "French, 18th century", 1, "C C G G | A A G – | F F E E | D D C –\nG G F F | E E D – | G G F F | E E D –\nC C G G | A A G – | F F E E | D D C –", "C | F C | F C | G C | C G7 | C G | C G7 | C G | C | F C | F C | G C", "1 1 4 4 5 5 4 4 4 3 3 2 2 1 5 5 4 4 3 3 2 5 5 4 4 3 3 2 1 1 4 4 5 5 4 4 4 3 3 2 2 1", { say: "Take the first G with the fourth finger, and the fifth is free for A." }),
  s("mary", "Mary Had a Little Lamb", "American, 19th century", 1, "E D C D | E E E – | D D D – | E G G –\nE D C D | E E E E | D D E D | C – – –", "C | C | G | C | C | C | G | C", "3 2 1 2 3 3 3 2 2 2 3 5 5 3 2 1 2 3 3 3 3 2 2 3 2 1"),
  s("row", "Lightly Row", "A European folk tune", 1, "G E E – | F D D – | C D E F | G G G –\nG E E – | F D D – | C E G G | E – – –\nD D D D | D E F – | E E E E | E F G –\nG E E – | F D D – | C E G G | C – – –", "C | G7 | C | C | C | G7 | C | C | G7 | G7 | C | C | C | G7 | C | C", "5 3 3 4 2 2 1 2 3 4 5 5 5 5 3 3 4 2 2 1 3 5 5 3 2 2 2 2 2 3 4 3 3 3 3 3 4 5 5 3 3 4 2 2 1 3 5 5 1"),
  s("jacques", "Frère Jacques", "A French round", 2, "C D E C | C D E C | E F G – | E F G –\n(G A) (G F) E C | (G A) (G F) E C | C G, C – | C G, C –", "C | C | C | C | C | C | C G C C | C G C C", "", { say: "For the low G, let the thumb hop down and back." }),
  s("ode", "Ode to Joy", "Beethoven, from his Ninth Symphony, 1824", 2, "E E F G | G F E D | C C D E | E· D/ D –\nE E F G | G F E D | C C D E | D· C/ C –\nD D E C | D (E F) E C | D (E F) E D | C D G, –\nE E F G | G F E D | C C D E | D· C/ C –", "C | G C | C G | C G | C | G C | C G | G C | G C | G C | G C | C G | C | G C | C G | G C", "3 3 4 5 5 4 3 2 1 1 2 3 3 2 2 3 3 4 5 5 4 3 2 1 1 2 3 2 1 1 2 2 3 1 2 3 4 3 1 2 3 4 3 2 1 2 1 3 3 4 5 5 4 3 2 1 1 2 3 2 1 1", { bpm: 92 }),
  s("moon", "Au Clair de la Lune", "French, 18th century", 1, "C C C D | E – D – | C E D D | C – – –\nC C C D | E – D – | C E D D | C – – –\nD D D D | A, – A, – | D C B, A, | G, – – –\nC C C D | E – D – | C E D D | C – – –", "C | C G | C G | C | C | C G | C G | C | G | D7 | G D7 | G | C | C G | C G | C", "1 1 1 2 3 2 1 3 2 2 1 1 1 1 2 3 2 1 3 2 2 1 5 5 5 5 2 2 5 4 3 2 1 1 1 1 2 3 2 1 3 2 2 1"),
  s("bridge", "London Bridge", "An English nursery song", 1, "G A G F | E F G – | D E F – | E F G –\nG A G F | E F G – | D – G – | E C – –", "C | C | G7 | C | C | C | G7 | C", "4 5 4 3 2 3 4 1 2 3 2 3 4 4 5 4 3 2 3 4 1 4 3 1"),
  s("jingle", "Jingle Bells", "James Lord Pierpont, 1857", 2, "E E E – | E E E – | E G C D | E – – –\nF F F F | F E E (E E) | E D D E | D – G –\nE E E – | E E E – | E G C D | E – – –\nF F F F | F E E (E E) | G G F D | C – – –", "C | C | C | C | F | F C C C | D7 | G | C | C | C | C | F | F C C C | G7 | C", "3 3 3 3 3 3 3 5 1 2 3 4 4 4 4 4 3 3 3 3 3 2 2 3 2 5 3 3 3 3 3 3 3 5 1 2 3 4 4 4 4 4 3 3 3 3 5 5 4 2 1", { bpm: 108 }),
  s("macdonald", "Old MacDonald Had a Farm", "Traditional", 2, "C C C G, | A, A, G, – | E E D D | C – – G,\nC C C G, | A, A, G, – | E E D D | C – – –", "C | F C | C G | C | C | F C | C G | C", "4 4 4 1 2 2 1 5 5 4 4 3 1 4 4 4 1 2 2 1 5 5 4 4 3", { bpm: 100, say: "Put your thumb on the G below middle C, and the whole tune is nearly under your hand." }),
  s("doodle", "Yankee Doodle", "American, 18th century", 2, "C C D E | C E D G, | C C D E | C – B, –\nC C D E | F E D C | B, G, A, B, | C – C –", "C | C G | C | C G | C | F | G | C", "2 2 3 4 2 4 3 1 2 2 3 4 2 1 2 2 3 4 5 4 3 2 3 1 2 3 4 4", { bpm: 112 }),
  s("boat", "Row, Row, Row Your Boat", "American, 1852", 2, "C – – C – – | C – D E – – | E – D E – F | G – – – – –\nC' C' C' G G G | E E E C C C | G – F E – D | C – – – – –", "C | C | C | C | C | C | G7 C | C", "1 1 1 2 3 3 2 3 4 5 5 5 5 3 3 3 2 2 2 1 1 1 5 4 3 2 1", { m: 6, unit: 0.5, bpm: 168 }),
  s("saints", "When the Saints Go Marching In", "An American spiritual", 2, "C E F | G – – – | R C E F | G – – –\nR C E F | G – E – | C – E – | D – – –\nR E E D | C – C E | G – G F | – – E F\nG – E – | C – D – | C – – –", " | C | C | C | C | C | C | G | G | C | C7 | F | C | C G | C", "1 3 4 5 1 3 4 5 1 3 4 5 3 1 3 2 3 3 2 1 1 3 5 5 4 3 4 5 3 1 2 1", { bpm: 116, say: "Three notes lead in, so count “one” and start on two." }),
  s("grace", "Amazing Grace", "The American tune “New Britain”, 1829", 2, "G, | C – (E C) | E – D | C – A, | G, – G,\nC – (E C) | E – D | G – – | – – E\nG – (E C) | E – D | C – A, | G, – G,\nC – (E C) | E – D | C – –", " | C | C | F | C | C | C C G | G | G | C | C | F | C | C | C C G | C", "1 3 5 3 5 4 3 2 1 1 2 4 2 4 3 5 3 5 3 1 3 2 1 2 1 1 3 5 3 5 4 3", { m: 3, bpm: 72 }),
  s("greensleeves", "Greensleeves", "English, 16th century", 3, "A | C' – D' E'· F'/ E' | D' – B G· A/ B | C' – A A· G#/ A | B – G# E – A\nC' – D' E'· F'/ E' | D' – B G· A/ B | C'· B/ A G#· F#/ G# | A – – A – –", " | Am | G | Am | E | Am | G | Am E | Am", "1 2 3 4 5 4 3 2 1 2 3 4 2 2 1 2 3 2 1 1 2 3 4 5 4 3 2 1 2 3 5 4 3 2 1 2 3 3", { m: 6, unit: 0.5, bpm: 126, say: "A minor key, with a G sharp near the end that pulls it home." }),
  s("minuet", "Minuet in G", "Christian Petzold, about 1725", 3, "D' (G A) (B C') | D' G G | E' (C' D') (E' F#') | G' G G\nC' (D' C') (B A) | B (C' B) (A G) | F# (G A) (B G) | A – –\nD' (G A) (B C') | D' G G | E' (C' D') (E' F#') | G' G G\nC' (D' C') (B A) | B (C' B) (A G) | A (B A) (G F#) | G – –", "G | G | C | G | Am | G | D | D | G | G | C | G | Am | G | D | G", "5 1 2 3 4 5 1 1 5 1 2 3 4 5 1 1 4 5 4 3 2 3 4 3 2 1 2 3 4 5 3 4 5 1 2 3 4 5 1 1 5 1 2 3 4 5 1 1 4 5 4 3 2 3 4 3 2 1 3 4 3 2 1 2", { m: 3, bpm: 96, every: 3 }),
  s("elise", "Für Elise: the beginning", "Beethoven, about 1810", 3, "E' D#' | E' D#' E' B D' C' | A – – C E A | B – – E G# B\nC' – – E E' D#' | E' D#' E' B D' C' | A – – C E A | B – – E C' B | A – – – – –", " | Am | Am | E | Am | Am | Am | E | Am", "5 4 5 4 5 2 4 3 1 1 2 4 5 1 2 4 5 1 5 4 5 4 5 2 4 3 1 1 2 4 5 1 4 3 1", { m: 6, unit: 0.25, bpm: 200, every: 6, pedal: true, ways: ["melody", "bass"], say: "Six even quick notes to a bar.  The gaps are where the bass goes: the third version puts one in." }),
];
export const songOf = (id) => SONGS.find((q) => q.id === id);
export const LESSONS = PARTS.flatMap(([part, all]) => all.map((l) => ({ ...l, part })));

// Practice, a stretch at a time
export const SESSIONS = [ // [minutes, what to do, the lesson it is in]
  ["Twenty Minutes, for a Beginner", [[3, "Find C, and name the notes near it", "keys"], [4, "The five-note pattern, slowly", "five"], [4, "Count a steady beat, and play a short rhythm", "pulse"], [7, "Learn a short tune, or go back to one", "tunes"], [2, "Play something you enjoy"]]],
  ["Twenty Minutes, Further On", [[2, "Loosen your shoulder and wrist; then a scale, slowly", "thumb"], [3, "Chords in close position, with the pedal", "pedal"], [3, "A leap, or bringing out one note of a chord", "leaps"], [10, "One arrangement, a line or two of it", "together"], [2, "A piece you know well, for pleasure"]]],
  ["Ten Minutes, Every Finger", [[2, "Drop the hand, and roll the wrist", "setup"], [2, "Five notes, from C, then G, then F", "five"], [2, "A scale and an arpeggio", "thumb"], [2, "Chords, climbing", "inversions"], [1, "Two notes, one of them louder", "touch"], [1, "Bass, leap, chord", "pedal"]]],
];
