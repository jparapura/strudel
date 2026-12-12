const OCTAVE = 12;
const KEY = "G:major";
const SOUND = "piano";
const BPM = 64;
const TS = 3;

setcpm(BPM / TS);

const voice = (sections, shift = 0) =>
  n(arrange(...sections.map((p) => [4, p ?? silence])).add(shift))
    .scale(KEY)
    .sound(SOUND);

const metronome = (beats) => {
  const count = Math.max(1, beats);
  const firstBeat = seq(1, ...Array(count - 1).fill(0));
  const otherBeats = seq(0, ...Array(count - 1).fill(1));

  return stack(
    s("sine").fast(count).mask(otherBeats).note("e5").decay(0.01).sustain(0),
    s("sine").fast(count).mask(firstBeat).note("d6").decay(0.01).sustain(0)
  ).gain(0.8);
};

const soprano = voice([
  "<[- 0 0] [0@2 0] [0 0 -] [0 0 -]>",
  "<[- 0 0] [0@2 0] [0@3] [- 1@2]>",
  "<[- 2 2] [[2 4] - 4] [4 3 [- 3]] [[3 2] - 1]>",
], OCTAVE);

const alto = voice([
  "<[- 0 0] [-1@2 -3] [-1 -2 -] [-3 -4 -]>",
  "<[- 0 0] [-1@2 -3] [-2 -1@2] [-@3]>",
  "<[- 1 0] [[-3 0] - -1] [0@3] [- 0 -1]>",
], OCTAVE);

const tenor = voice([
  null,
  null,
  "<[- 4 4] [[2 2] - [- 2]] [3@2 5] [4 4 1]>",
]);

const bass = voice([
  null,
  null,
  "<[12@2 12] [[11 11] - 11] [10@2 12] [- 12 9]>",
], -OCTAVE);

stack(
  metronome(3),
  soprano,
  alto,
  tenor,
  bass
)

// const test = voice([
//   "<[2 0 [2 1]] [2 0 2] [1@3] [2 1@2]>",
// ]);
// stack(test);

