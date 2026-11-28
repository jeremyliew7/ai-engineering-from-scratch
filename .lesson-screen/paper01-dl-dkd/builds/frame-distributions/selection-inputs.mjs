// Construct the inputs for a frame-selection exercise without evaluating its answer.
// Tensor axis order and prefix padding follow the pinned ICCV implementation.
import { writeFileSync } from 'node:fs';
const queryLabels = [0, 0, 1];
const mask = [[1, 1, 1, 1], [1, 1, 0, 0]];
const x = Array.from({ length: 3 }, () => Array.from({ length: 4 }, () => [0, 0]));
x[2] = [[0.8, 0.2], [0.9, 0.6], [0.7, 0], [0.5, 0]];
for (const query of x) {
  query.forEach((frame, f) => frame.forEach((value, v) => { frame[v] = value * mask[v][f] + (1 - mask[v][f]) * -1e10; }));
}
const idx = 2;
const result = {
  kind: 'synthetic teaching inputs, not model output',
  queryLabels, mask, x, shape: [x.length, x[0].length, x[0][0].length],
  current: { idx, label: queryLabels[idx], shownScores: x[idx] },
};
writeFileSync(new URL('./selection-inputs.json', import.meta.url), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify({ shape: result.shape, queryLabels, mask, current: result.current }, null, 2));
