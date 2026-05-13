#!/usr/bin/env tsx
/**
 * scripts/snapshot.ts
 *
 * Creates a timestamped snapshot of the current src/ directory.
 * Snapshots are stored in snapshots/<date>/ and can be used for:
 *   - rollback
 *   - indexer replay
 *   - audit trails
 *
 * Usage:
 *   tsx scripts/snapshot.ts [--label=<label>]
 */

import fs from 'node:fs';
import path from 'node:path';

const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const [k, v = 'true'] = a.replace(/^--/, '').split('=');
    return [k, v];
  }),
);

const REGISTRY_ROOT = path.resolve(import.meta.dirname ?? path.dirname(new URL(import.meta.url).pathname), '..');
const NOW = new Date();
const DATE = NOW.toISOString().slice(0, 10); // YYYY-MM-DD
const LABEL = args['label'] ? `-${args['label']}` : '';
const SNAPSHOT_DIR = path.join(REGISTRY_ROOT, 'snapshots', `${DATE}${LABEL}`);

function copyDir(src: string, dest: string): void {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

// Copy src/ into snapshot
copyDir(path.join(REGISTRY_ROOT, 'src'), path.join(SNAPSHOT_DIR, 'src'));

// Write a manifest
const manifest = {
  snapshotDate: NOW.toISOString(),
  label: args['label'] ?? null,
  packageVersion: (() => {
    try {
      return (JSON.parse(fs.readFileSync(path.join(REGISTRY_ROOT, 'package.json'), 'utf-8')) as { version: string }).version;
    } catch {
      return 'unknown';
    }
  })(),
};
fs.writeFileSync(path.join(SNAPSHOT_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');

console.log(`Snapshot saved → snapshots/${DATE}${LABEL}/`);
