// Synthetic inputs for comparing a teacher distribution and an argmax hard label.
// Produce a new student distribution without evaluating the pending KL question.
import { readFileSync, writeFileSync } from 'node:fs';
const source = JSON.parse(readFileSync(new URL('./values.json', import.meta.url), 'utf8'));
const teacher = source.distributions.teacher;
const winner = teacher.indexOf(Math.max(...teacher));
const hardTarget = teacher.map((_, i) => Number(i === winner));
const scores = [0, source.temperature * Math.log(98), 0];
const exponentials = scores.map(value => Math.exp(value / source.temperature));
const sum = exponentials.reduce((a, b) => a + b, 0);
const student = exponentials.map(value => value / sum);
const result = { teacher, hardTarget, studentScores: scores, student, kind: 'synthetic teaching example, not a model experiment' };
writeFileSync(new URL('./target-types.json', import.meta.url), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify(result, null, 2));
