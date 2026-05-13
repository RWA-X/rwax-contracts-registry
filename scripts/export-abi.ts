#!/usr/bin/env tsx
/**
 * scripts/export-abi.ts
 *
 * Reads compiled Foundry artifacts from rwax-contracts/out/
 * and writes clean ABI JSON files into src/abi/.
 *
 * Usage:
 *   CONTRACTS_DIR=../rwax-contracts tsx scripts/export-abi.ts
 *   # or pass as arg:
 *   tsx scripts/export-abi.ts --contracts-dir=../rwax-contracts [--commit=<sha>]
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

const CONTRACTS_DIR = path.resolve(
  args['contracts-dir'] ?? process.env['CONTRACTS_DIR'] ?? '../rwax-contracts',
);
const GIT_COMMIT = args['commit'] ?? process.env['GITHUB_SHA'] ?? '';
const OUT_DIR = path.join(CONTRACTS_DIR, 'out');
const TARGET_DIR = path.join(import.meta.dirname ?? path.dirname(new URL(import.meta.url).pathname), '../src/abi');
const NOW = new Date().toISOString();

/**
 * Contract name → Foundry artifact file(s) to search (first match wins).
 * Format:  "ContractFile.sol/ContractName.json"
 */
const CONTRACT_MAP: Record<string, string[]> = {
  AccessHub: ['AccessHub.sol/AccessHub.json'],
  ConfigHub: ['ConfigHub.sol/ConfigHub.json'],
  UserRegistry: ['UserRegistry.sol/UserRegistry.json'],
  ComplianceRegistry: ['ComplianceRegistry.sol/ComplianceRegistry.json'],
  ClaimRegistry: ['ClaimRegistry.sol/ClaimRegistry.json'],
  Treasury: ['Treasury.sol/Treasury.json'],
  RedemptionManager: ['RedemptionManager.sol/RedemptionManager.json'],
  RedemptionStrategy: ['RedemptionStrategy.sol/RedemptionStrategy.json'],
  TradeContract: ['TradeContract.sol/TradeContract.json'],
  PropertyToken: ['PropertyToken.sol/PropertyToken.json'],
  PropertyTokenFactory: [
    'PropertyTokenFactoryBscCompat.sol/PropertyTokenFactoryBscCompat.json',
    'PropertyTokenFactory.sol/PropertyTokenFactory.json',
  ],
  RentCustodyContract: ['RentCustodyContract.sol/RentCustodyContract.json'],
  RwaTimelockController: ['RwaTimelockController.sol/RwaTimelockController.json'],
  MockUSDC: ['MockUSDC.sol/MockUSDC.json', 'ERC20Mock.sol/ERC20Mock.json'],
  MockUSDT: ['MockUSDT.sol/MockUSDT.json', 'ERC20Mock.sol/ERC20Mock.json'],
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function findArtifact(candidates: string[]): { abi: unknown[]; version?: string } | null {
  for (const candidate of candidates) {
    const fullPath = path.join(OUT_DIR, candidate);
    if (fs.existsSync(fullPath)) {
      const raw = JSON.parse(fs.readFileSync(fullPath, 'utf-8')) as {
        abi?: unknown[];
        metadata?: { compiler?: { version?: string } };
      };
      return {
        abi: raw.abi ?? [],
        version: raw.metadata?.compiler?.version,
      };
    }
  }
  return null;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

if (!fs.existsSync(OUT_DIR)) {
  console.error(`❌  Foundry out/ directory not found: ${OUT_DIR}`);
  console.error(`   Run 'forge build' inside rwax-contracts first, then re-run this script.`);
  process.exit(1);
}

let exported = 0;
let skipped = 0;

for (const [name, candidates] of Object.entries(CONTRACT_MAP)) {
  const result = findArtifact(candidates);
  if (!result) {
    console.warn(`⚠️  No artifact found for ${name} (tried: ${candidates.join(', ')})`);
    skipped++;
    continue;
  }

  const outFile = path.join(TARGET_DIR, `${name}.json`);
  const abiFile = {
    contractName: name,
    version: '1.0.0',
    exportedFrom: GIT_COMMIT,
    exportedAt: NOW,
    abi: result.abi,
  };

  fs.writeFileSync(outFile, JSON.stringify(abiFile, null, 2) + '\n');
  console.log(`✅  ${name} → src/abi/${name}.json  (${result.abi.length} entries)`);
  exported++;
}

console.log(`\nDone. Exported: ${exported}, Skipped: ${skipped}`);
