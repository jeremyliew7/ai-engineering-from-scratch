// Synthetic teaching inputs for Paper01-DL-DKD, not outputs from trained models.
// The temperature follows the pinned ICCV implementation of clip_kl_only_pos.
// This script checks the displayed softmax values only. It runs no model training.
import { writeFileSync } from 'node:fs';

const temperature = 0.2;
const scores = {
  teacher: [0, temperature * Math.log(8), 0],
  student: [0, temperature * Math.log(4 / 3), 0],
};
function softmax(values) {
  const scaled = values.map(value => value / temperature);
  const largest = Math.max(...scaled);
  const exp = scaled.map(value => Math.exp(value - largest));
  const sum = exp.reduce((a, b) => a + b, 0);
  return exp.map(value => value / sum);
}
const result = {
  kind: 'synthetic teaching example, not an experiment',
  temperature,
  scores,
  distributions: Object.fromEntries(Object.entries(scores).map(([name, values]) => [name, softmax(values)])),
};
writeFileSync(new URL('./values.json', import.meta.url), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify(result, null, 2));
