#!/usr/bin/env tsx
/**
 * scripts/sync-deployments.ts
 *
 * Reads a broadcast JSON (Foundry's broadcast output or a custom deployment JSON)
 * and updates the corresponding src/deployments/<env>/<chainId>.json file.
 *
 * Usage:
 *   tsx scripts/sync-deployments.ts \
 *     --env=bsc-testnet \
 *     --chain-id=97 \
 *     --source=../rwax-contracts/broadcast/DeployCurrentSuite.s.sol/97/run-latest.json \
 *     [--commit=<sha>]
 *
 * Or via environment variables:
 *   DEPLOY_ENV=bsc-testnet CHAIN_ID=97 BROADCAST_FILE=... tsx scripts/sync-deployments.ts
 *
 * The broadcast file must be one of:
 *   (a) Foundry broadcast JSON  – parsed for "transactions" with "contractName" + "contractAddress"
 *   (b) Custom JSON             – { "contracts": { "Name": "0xAddress" ... } }
 *   (c) Custom JSON             – { "contracts": { "Name": { "address": "0x..." } ... } }
 */

import fs from 'node:fs';
import path from 'node:path';

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------

const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const [k, v = 'true'] = a.replace(/^--/, '').split('=');
    return [k, v];
  }),
);

const ENV = args['env'] ?? process.env['DEPLOY_ENV'] ?? '';
const CHAIN_ID = Number(args['chain-id'] ?? process.env['CHAIN_ID'] ?? '0');
const SOURCE = args['source'] ?? process.env['BROADCAST_FILE'] ?? '';
const GIT_COMMIT = args['commit'] ?? process.env['GITHUB_SHA'] ?? '';
const NOW = new Date().toISOString();

if (!ENV || !CHAIN_ID || !SOURCE) {
  console.error('Usage: tsx scripts/sync-deployments.ts --env=<env> --chain-id=<chainId> --source=<file>');
  process.exit(1);
}

const REGISTRY_ROOT = path.resolve(import.meta.dirname ?? path.dirname(new URL(import.meta.url).pathname), '..');
const TARGET_FILE = path.join(REGISTRY_ROOT, 'src', 'deployments', ENV, `${CHAIN_ID}.json`);

// ---------------------------------------------------------------------------
// Parse source file
// ---------------------------------------------------------------------------

const raw = JSON.parse(fs.readFileSync(path.resolve(SOURCE), 'utf-8')) as Record<string, unknown>;

/** Map of contractName → address extracted from source */
const extracted: Record<string, string> = {};

// (a) Foundry broadcast format
if (Array.isArray(raw['transactions'])) {
  type Tx = { transactionType?: string; contractName?: string; contractAddress?: string };
  for (const tx of raw['transactions'] as Tx[]) {
    if (tx.transactionType === 'CREATE' && tx.contractName && tx.contractAddress) {
      extracted[tx.contractName] = tx.contractAddress;
    }
  }
}

// (b/c) Custom format
if (raw['contracts'] && typeof raw['contracts'] === 'object') {
  for (const [name, val] of Object.entries(raw['contracts'] as Record<string, unknown>)) {
    if (typeof val === 'string') {
      extracted[name] = val;
    } else if (val && typeof val === 'object' && 'address' in val) {
      extracted[name] = (val as { address: string }).address;
    }
  }
}

if (Object.keys(extracted).length === 0) {
  console.error('❌  No contracts found in source file. Check the format.');
  process.exit(1);
}

// ---------------------------------------------------------------------------
// Merge into registry deployment file
// ---------------------------------------------------------------------------

let deployment: Record<string, unknown> = {
  network: ENV,
  chainId: CHAIN_ID,
  environment: ENV,
  deployer: '',
  deployedAt: NOW,
  contracts: {},
};

if (fs.existsSync(TARGET_FILE)) {
  deployment = JSON.parse(fs.readFileSync(TARGET_FILE, 'utf-8')) as Record<string, unknown>;
}

const contracts = (deployment['contracts'] ?? {}) as Record<string, Record<string, unknown>>;
let updated = 0;

for (const [name, address] of Object.entries(extracted)) {
  const existing = contracts[name] ?? {};
  contracts[name] = {
    ...existing,
    address,
    ...(GIT_COMMIT ? { gitCommit: GIT_COMMIT } : {}),
    deployedAt: existing['deployedAt'] ?? NOW,
  };
  console.log(`  ✅  ${name} → ${address}`);
  updated++;
}

deployment['contracts'] = contracts;

fs.mkdirSync(path.dirname(TARGET_FILE), { recursive: true });
fs.writeFileSync(TARGET_FILE, JSON.stringify(deployment, null, 2) + '\n');

console.log(`\nUpdated ${updated} contracts in ${TARGET_FILE}`);
