// Phase 0 — Validate data/benefits.json against data/schema.json
const fs = require('fs');
const path = require('path');

const schemaPath = path.join(__dirname, '..', 'data', 'schema.json');
const dataPath = path.join(__dirname, '..', 'data', 'benefits.json');

let failed = false;

try {
  const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));
  const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

  if (!Array.isArray(data)) {
    console.error('benefits.json must be an array');
    process.exit(1);
  }

  const required = schema.required || [];
  const properties = schema.properties || {};
  const typeEnum = properties.type?.enum;
  const categoryEnum = properties.category?.enum;
  const sourceEnum = properties.source?.enum;
  const linkPattern = properties.link?.pattern;

  const errors = [];

  for (let i = 0; i < data.length; i++) {
    const entry = data[i];
    const prefix = `Entry ${i}: ${entry.name || '(unnamed)'}`;

    for (const field of required) {
      if (entry[field] === undefined || entry[field] === null || entry[field] === '') {
        errors.push(`${prefix} — missing required field "${field}"`);
      }
    }

    if (typeEnum && !typeEnum.includes(entry.type)) {
      errors.push(`${prefix} — invalid type "${entry.type}" (expected one of ${typeEnum.join(', ')})`);
    }

    if (categoryEnum && !categoryEnum.includes(entry.category)) {
      errors.push(`${prefix} — invalid category "${entry.category}" (expected one of ${categoryEnum.join(', ')})`);
    }

    if (sourceEnum && !sourceEnum.includes(entry.source)) {
      errors.push(`${prefix} — invalid source "${entry.source}" (expected one of ${sourceEnum.join(', ')})`);
    }

    if (linkPattern && entry.link && !new RegExp(linkPattern).test(entry.link)) {
      errors.push(`${prefix} — invalid link "${entry.link}" (must start with https://)`);
    }

    if (!Array.isArray(entry.tags) || entry.tags.length === 0) {
      errors.push(`${prefix} — tags must be a non-empty array`);
    }
  }

  if (errors.length > 0) {
    console.error(`Schema validation failed: ${errors.length} error(s)`);
    errors.forEach(e => console.error('  - ' + e));
    process.exit(1);
  }

  console.log(`Schema validation passed: ${data.length} entries valid`);
  process.exit(0);
} catch (err) {
  console.error('Validation error:', err.message);
  process.exit(1);
}
