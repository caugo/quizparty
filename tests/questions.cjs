// Checks the question catalogue: complete, unambiguous, short enough for a phone
const assert = require("node:assert"), { read, load } = require("./load.cjs");
const { CATEGORIES, BARRIER, ESTIMATES } = load(read("questions.js"), "CATEGORIES", "BARRIER", "ESTIMATES");

const seen = new Set();
for (const category of [...CATEGORIES, BARRIER]) for (const { f: question, a: answers } of category.questions) {
  assert(!seen.has(question), `Duplicate: ${question}`);
  seen.add(question);
  assert(answers.length === 4 && answers.every(a => a.trim()) && new Set(answers).size === 4, `Needs four different answers: ${question}`);
  assert(question.length <= 105 && answers.every(a => a.length <= 50), `Too long: ${question}`);
}
CATEGORIES.forEach(c => assert.equal(c.questions.length, 30, c.id));
console.log(`questions ok: ${CATEGORIES.length} categories, ${seen.size} questions, ${ESTIMATES.length} estimates`);
