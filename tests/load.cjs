// Loads the plain source files of the game without a browser
const fs = require("node:fs"), path = require("node:path");
const read = file => fs.readFileSync(path.join(__dirname, "../src", file), "utf8");
// Runs code and returns the named constants from it
const load = (code, ...names) => new Function(`${code}\nreturn { ${names.join(", ")} };`)();
// Text of `code` from one marker up to another
const between = (code, from, to) => {
  const start = code.indexOf(from), end = code.indexOf(to, start);
  if (start < 0 || end < 0) throw new Error(`Marker not found: ${from} … ${to}`);
  return code.slice(start, end);
};
module.exports = { read, load, between };
