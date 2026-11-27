const slugify = (value) => String(value)
  .trim()
  .replace(/[^a-z0-9]+/gi, '-')
  .replace(/^-|-$/g, '')
  .toLowerCase();

module.exports = slugify;

