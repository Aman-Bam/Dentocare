#!/usr/bin/env node
import fs from 'fs';
import path from 'path';

const files = process.argv.slice(2);

if (files.length === 0) {
  console.error('Usage: npm run create-files -- <file1> [file2 ...]');
  process.exit(1);
}

for (const f of files) {
  const filePath = path.resolve(f);
  if (fs.existsSync(filePath)) {
    console.log(`Skipping (exists): ${f}`);
  } else {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, '');
    console.log(`Created: ${f}`);
  }
}
