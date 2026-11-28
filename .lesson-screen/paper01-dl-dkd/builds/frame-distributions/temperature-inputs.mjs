// New synthetic scores for the temperature prediction screen.
// The lower-temperature softmax result is deliberately left for the learner.
import { writeFileSync } from 'node:fs';
const scores = [0, 0.2, 0.4];
const exp = scores.map(value => Math.exp(value));
const sum = exp.reduce((a, b) => a + b, 0);
const result = {
  scores,
  baseline: { temperature: 1, scaledScores: scores, exp, probabilities: exp.map(value => value / sum) },
  prediction: { temperature: 0.2, scaledScores: scores.map(value => value / 0.2) },
  kind: 'synthetic teaching example, not a model experiment',
};
writeFileSync(new URL('./temperature-inputs.json', import.meta.url), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify(result, null, 2));
