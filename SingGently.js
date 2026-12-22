const OCTAVE = 7;
const KEY = "G:major";
const SOUND = "piano";
const BPM = 64;

const MUTES = {
  soprano: true,
  alto: false,
  tenor: false,
  bass: false,
};

const voice = (name, sections, signature, count, shift) => {
  sections = MUTES[name] ? sections.map((s) => silence) : sections;

  return n(arrange(...sections.map((p) => [count, p ?? silence])).add(shift))
    .cpm(BPM / signature)
    .scale(KEY)
    .sound(SOUND);
}

const metronome = (beats) => {
  const count = Math.max(1, beats);
  const firstBeat = seq(1, ...Array(count - 1).fill(0));
  const otherBeats = seq(0, ...Array(count - 1).fill(1));

  return stack(
    s("sine").fast(count).mask(otherBeats).note("e5").decay(0.01).sustain(0),
    s("sine").fast(count).mask(firstBeat).note("d6").decay(0.01).sustain(0)
  ).gain(0.8).cpm(BPM / beats);
};

const soprano = (sections, signature, count = 4) => voice("soprano", sections, signature, count, OCTAVE);
const alto = (sections, signature, count = 4) => voice("alto", sections, signature, count, OCTAVE);
const tenor = (sections, signature, count = 4) => voice("tenor", sections, signature, count, 0);
const bass = (sections, signature, count = 4) => voice("bass", sections, signature, count, -OCTAVE);

const soprano_5 = soprano([
  "<[- 0 0] [0@2 0] [0 0 -] [0 0 -]>",
  "<[- 0 0] [0@2 0] [0@3] [- 1@2]>",
], 3);

const alto_5 = alto([
  "<[- 0 0] [-1@2 -3] [-1 -2 -] [-3 -4 -]>",
  "<[- 0 0] [-1@2 -3] [-2 -1@2] [-@3]>",
], 3);

const stack_5 = stack(
  metronome(3),
  soprano_5,
  alto_5,
)

const soprano_13 = soprano([
  "<[- 2 2] [[2 4] - 4] [4 3 [- 3]] [[3 2] - 1]>",
], 3);

const alto_13 = alto([
  "<[- 1 0] [[-3 0] - -1] [0@3] [- 0 -1]>",
], 3);

const tenor_13 = tenor([
  "<[- 4 4] [[2 2] - [- 2]] [3@2 5] [4 4 1]>",
], 3);

const bass_13 = bass([
  "<[0@2 0] [[-1 -1] - [- -1]] [-2@2 0] [- 0 -3]>",
], 3);

const stack_13 = stack(
  metronome(3),
  soprano_13,
  alto_13,
  tenor_13,
  bass_13
)

const soprano_17 = soprano([
  "<[[0 [- 3]] 2 0 1]>"
], 4, 1);

const alto_17 = alto([
  "<[-2 [- -2] -3 -1]>"
], 4, 1);

const tenor_17 = tenor([
  "<[2 0 2 1]>"
], 4, 0, 1);

const bass_17 = bass([
  "<[-2 -4 -3 -3]>"
], 4, 1);

const stack_17 = stack(
  metronome(4),
  soprano_17,
  alto_17,
  tenor_17,
  bass_17,
)

const soprano_18 = soprano([
  "<[[0 [- 3]] 2 0] [1@3]>"
], 3, 2);

const alto_18 = alto([
  "<[-2 [- -2] -3] [-2 -1@2]>"
], 3, 2);

const tenor_18 = tenor([
  "<[2 0 2] [1@2]>"
], 3, 2);

const bass_18 = bass([
  "<[-2 -4 0] [-3@2]>"
], 3, 2);

const stack_18 = stack(
  metronome(3),
  soprano_18,
  alto_18,
  tenor_18,
  bass_18,
)

const soprano_20 = soprano([
  "<[0 1@2 -]>"
], 4, 1);

const alto_20 = alto([
  "<[-1@3 -]>"
], 4, 1);

const tenor_20 = tenor([
  "<[2 1@2 -]>"
], 4, 1);

const bass_20 = bass([
  "<[-3@3 -]>"
], 4, 1);

const stack_20 = stack(
  metronome(4),
  soprano_20,
  alto_20,
  tenor_20,
  bass_20,
)


const soprano_21 = soprano([
  "<[0@2 -] [[1 2] - -] [-2 -3 -] [-4 -5 -]>"
], 3, 4);

const alto_21 = alto([
  "<[0@2 -] [[1 2] - -] [-2 -3 -] [-4 -5 -]>"
], 3, 4);

const tenor_21 = tenor([
  "<[- - - ] [- - -] [- - 0] [- 0 -]>"
], 3, 4);

const bass_21 = bass([
  "<[- - - ] [- - -] [- - -] [-4 -4 -]>"
], 3, 4);

const stack_21 = stack(
  metronome(3),
  soprano_21,
  alto_21,
  tenor_21,
  bass_21,
)

const soprano_51 = soprano([
  "<[-2 -1 0] [1 2 3] [4@3] [-@3]>",
  "<[- 0@2] [- - 0] [4@3] [- 6 7]>",
  "<[2@3] [4 3 -2] [-3 0@2] [-1@3]>",
  "<[-2@3] [0 0 0] [0@3] [-@3]>",
], 3, 4);
 
const alto_51 = alto([
  "<[-2 -1 0] [1 2 [2 0]] [1 0 -3] [-1@3]>",
  "<[-2 0 -1] [-2@3] [1 0 -3] [-1@3]>",
  "<[0@3] [- - -4] [-5@3] [-3@2 -5]>",
  "<[- -4 -3] [-2 -1 -1] [0@3] [-@3]>",
], 3, 4);

const tenor_51 = tenor([
  "<[- - 0] [3@2 [4 3]] [2@3] [- 5 4]>",
  "<[0 2@2] [0 4 3] [2@3] [- 4 2]>",
  "<[6 5 2] [3@2 0] [1 0 -3] [-1@3]>",
  "<[-2 0@2] [0 0 0] [0@3] [-@3]>",
], 3, 4);

const bass_51 = bass([
  "<[0@3] [- -2@2] [-3@3] [-1@3]>",
  "<[-2@3] [0@3] [-3@3] [-1@3]>",
  "<[2@3] [-2@2 -4] [-3@2 -3] [-1 -2 -3]>",
  "<[-2 0 -1] [-2 -3 -4] [-7@3] [-@3]>",
], 3, 4);

const stack_51 = stack(
  metronome(3),
  soprano_51,
  alto_51,
  tenor_51,
  bass_51,
)

arrange([11.25, stack_5], [5.625, stack_13], [1.875, stack_17], [2.8125, stack_18], [1.875, stack_20], [5.625, stack_21], [22.5, stack_51])

