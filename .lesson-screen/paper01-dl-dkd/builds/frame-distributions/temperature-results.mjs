// Numerical feedback for the learner's completed temperature prediction.
import { readFileSync, writeFileSync } from 'node:fs';
const { scores } = JSON.parse(readFileSync(new URL('./temperature-inputs.json', import.meta.url), 'utf8'));
function evaluate(temperature) {
  const scaledScores = scores.map(value => value / temperature);
  const exp = scaledScores.map(value => Math.exp(value));
  const sum = exp.reduce((a, b) => a + b, 0);
  const probabilities = exp.map(value => value / sum);
  return { temperature, scaledScores, exp, probabilities, thirdToSecondRatio: probabilities[2] / probabilities[1] };
}
const result = { scores, cases: [evaluate(1), evaluate(0.2)], kind: 'synthetic teaching example, not a model experiment' };
writeFileSync(new URL('./temperature-results.json', import.meta.url), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify(result, null, 2));
