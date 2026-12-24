// Keeps only the fields we allow, so nobody can sneak in extra data
const pick = (source, fields) =>
  fields.reduce((out, key) => {
    if (source && source[key] !== undefined) out[key] = source[key];
    return out;
  }, {});

module.exports = pick;
