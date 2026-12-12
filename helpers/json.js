// Safely serialize a value for inline JSON-LD script blocks.
module.exports = function (value) {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");
};
