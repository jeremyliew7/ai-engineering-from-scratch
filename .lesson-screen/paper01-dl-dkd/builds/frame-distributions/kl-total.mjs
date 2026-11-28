// Sum the three frame terms for the existing synthetic teaching example.
// This calculation checks display values. It is not a DL-DKD training run.
import { readFileSync, writeFileSync } from 'node:fs';
const { distributions: { teacher, student } } = JSON.parse(readFileSync(new URL('./values.json', import.meta.url), 'utf8'));
const terms = teacher.map((t, i) => t * Math.log(t / student[i]));
const result = { teacher, student, terms, total: terms.reduce((a, b) => a + b, 0), unit: 'nat', direction: 'teacher || student' };
writeFileSync(new URL('./kl-total.json', import.meta.url), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify(result, null, 2));
