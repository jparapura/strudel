const OCTAVE = 7;
const KEY = "G:major";
const SOUND = "piano";
const BPM = 64;

const voice = (sections, signature, shift = 0, count = 4) =>
  n(arrange(...sections.map((p) => [count, p ?? silence])).add(shift))
    .cpm(BPM / signature)
    .scale(KEY)
    .sound(SOUND);

const metronome = (beats) => {
  const count = Math.max(1, beats);
  const firstBeat = seq(1, ...Array(count - 1).fill(0));
  const otherBeats = seq(0, ...Array(count - 1).fill(1));

  return stack(
    s("sine").fast(count).mask(otherBeats).note("e5").decay(0.01).sustain(0),
    s("sine").fast(count).mask(firstBeat).note("d6").decay(0.01).sustain(0)
  ).gain(0.8).cpm(BPM / beats);
};

const soprano_5 = voice([
  "<[- 0 0] [0@2 0] [0 0 -] [0 0 -]>",
  "<[- 0 0] [0@2 0] [0@3] [- 1@2]>",
  "<[- 2 2] [[2 4] - 4] [4 3 [- 3]] [[3 2] - 1]>",
], 3, OCTAVE);

const alto_5 = voice([
  "<[- 0 0] [-1@2 -3] [-1 -2 -] [-3 -4 -]>",
  "<[- 0 0] [-1@2 -3] [-2 -1@2] [-@3]>",
  "<[- 1 0] [[-3 0] - -1] [0@3] [- 0 -1]>",
], 3, OCTAVE);

const tenor_5 = voice([
  null,
  null,
  "<[- 4 4] [[2 2] - [- 2]] [3@2 5] [4 4 1]>",
], 3);

const bass_5 = voice([
  null,
  null,
  "<[1@2 1] [[0 0] - [- 0]] [-1@2 1] [- 1 -2]>",
], 3, -OCTAVE);


const stack_5 = stack(
  metronome(3),
  soprano_5,
  alto_5,
  tenor_5,
  bass_5
)

const soprano_17 = voice([
  "<[[0 [- 3]] 2 0 1]>"
], 4, OCTAVE, 1);

const alto_17 = voice([
  "<[-2 [- -2] -3 -1]>"
], 4, OCTAVE, 1);

const tenor_17 = voice([
  "<[2 0 2 1]>"
], 4, 0, 1);

const bass_17 = voice([
  "<[-1 -3 -2 -2]>"
], 4, -OCTAVE, 1);

const stack_17 = stack(
  metronome(4),
  soprano_17,
  alto_17,
  tenor_17,
  bass_17,
).take(1)

const soprano_18 = voice([
  "<[[0 [- 3]] 2 0] [1@3]>"
], 3, OCTAVE, 2);

const alto_18 = voice([
  "<[-2 [- -2] -3] [-2 -1@2]>"
], 3, OCTAVE, 2);

const tenor_18 = voice([
  "<[2 0 2] [1@2]>"
], 3, 0, 2);

const bass_18 = voice([
  "<[-1 -3 1] [-2@2]>"
], 3, -OCTAVE, 2);

const stack_18 = stack(
  metronome(3),
  soprano_18,
  alto_18,
  tenor_18,
  bass_18,
)

const soprano_20 = voice([
  "<[0 1@2 -]>"
], 4, OCTAVE, 1);

const alto_20 = voice([
  "<[-1@3 -]>"
], 4, OCTAVE, 1);

const tenor_20 = voice([
  "<[2 1@2 -]>"
], 4, 0, 1);

const bass_20 = voice([
  "<[-2@3 -]>"
], 4, -OCTAVE, 1);

const stack_20 = stack(
  metronome(4),
  soprano_20,
  alto_20,
  tenor_20,
  bass_20,
)



// arrange([4, stack_17], [6, stack_18], [4, stack_20])
arrange([36, stack_5], [4, stack_17], [6, stack_18], [4, stack_20])

// stack(
//   arrange([1, s2])
//   // arrange([12, s1], [1, s2])
// )

// const test = voice([
//   "<[3 0 3 1]>"
// ], 4);
// stack(test);


