# @rwax/contracts

> Central registry for all RWA-X smart contract ABIs, deployment addresses, and metadata.  
> Multi-environment • npm-published • TypeScript-native

---

## Installation

package.json
```json
"dependencies": {
  "@rwax/contracts": "github:RWA-X/rwax-contracts-registry#v1.0.0"
}
```
<img width="2648" height="710" alt="image" src="https://github.com/user-attachments/assets/6996087c-ee6b-4be8-af98-6a360dbb2fee" />


```bash
npm install
```

---

## Quick Start

```ts
import { getContract, getContractAddress, getNetworkInfo } from '@rwax/contracts';

// Fetch full contract info (ABI + address) for OP Sepolia
const info = await getContract('op-sepolia', 11155420, 'AccessHub');
console.log(info.address);  // 0x…
console.log(info.abi);      // ABI array

// Fetch just the address
const addr = await getContractAddress('production', 10, 'Treasury');

// Fetch network metadata (native currency + payment tokens)
const network = await getNetworkInfo('production', 10);
console.log(network.nativeCurrency);  // { symbol: 'ETH', name: 'Ether', decimals: 18 }
console.log(network.paymentTokens);   // 'USDT'
```

---

## Environments

| Environment | Network | ChainId |
|---|---|---|
| `production` | OP Mainnet | 10 |
| `bsc-testnet` | BNB Chain Testnet | 97 |
| `op-sepolia` | Optimism Sepolia | 11155420 |
| `arbitrum-sepolia` | Arbitrum Sepolia | 421614 |
| `staging` | (TBD) | – |
| `dev` | (local) | – |

---

## API Reference

### `getContract(env, chainId, name)`

Returns a `ContractInfo` object:

```ts
{
  name: string;
  address: string;           // checksummed
  abi: readonly unknown[];
  proxy?: boolean;
  proxyType?: 'uups' | 'transparent' | 'beacon';
  version?: string;
  gitCommit?: string;
}
```

### `getContractAddress(env, chainId, name)`

Convenience wrapper — returns `string` address only.

### `listContracts(env, chainId)`

Returns `ContractName[]` — all contracts available for a given environment + chain.

### `getDeployment(env, chainId)`

Returns the full `DeploymentFile` JSON for a given environment + chain.

### `getNativeCurrency(env, chainId)`

Returns the `NativeCurrency` object for the chain, or `undefined` if not set.

```ts
const native = await getNativeCurrency('production', 10);
// { symbol: 'ETH', name: 'Ether', decimals: 18 }
```

### `getPaymentTokens(env, chainId)`

Returns the accepted payment token(s) for a given env/chain — either a single symbol string or an array when multiple tokens are supported. Returns `undefined` if not set.

```ts
const tokens = await getPaymentTokens('production', 10);
// 'USDT'  or  ['USDT', 'USDC']
```

### `getNetworkInfo(env, chainId)`

Convenience helper that returns all network-level metadata in one call as a `NetworkInfo` object:

```ts
interface NetworkInfo {
  network: string;
  chainId: ChainId;
  environment: Environment;
  nativeCurrency?: NativeCurrency;   // { symbol, name, decimals }
  paymentTokens?: string | string[];
}
```

```ts
const info = await getNetworkInfo('production', 10);
// {
//   network: 'optimism',
//   chainId: 10,
//   environment: 'production',
//   nativeCurrency: { symbol: 'ETH', name: 'Ether', decimals: 18 },
//   paymentTokens: 'USDT'
// }
```

---

## Static ABI Exports

Named exports are available for tree-shakable static imports:

```ts
import { AccessHubAbi, TreasuryAbi } from '@rwax/contracts';
```

---

## Repo Structure

```
src/
  abi/               # ABI JSON files (one per contract)
  deployments/       # Deployment files (<env>/<chainId>.json)
  helpers/           # getContract.ts and other runtime helpers
  types/             # TypeScript type definitions
  metadata/          # Registry metadata (registry.json)
  index.ts           # Package entry point
scripts/
  export-abi.ts      # Export ABIs from Foundry out/ artifacts
  sync-deployments.ts# Merge broadcast JSON into registry deployment files
  snapshot.ts        # Copy src/ into timestamped snapshots/
.github/
  workflows/
    publish.yml      # Publish to npm on release / version tag
```

---

## Updating ABIs after a Build

Run from the registry directory with the contracts repo checked out:

```bash
CONTRACTS_DIR=../rwax-contracts npm run export-abi
```

Or during CI:

```bash
tsx scripts/export-abi.ts --contracts-dir=/path/to/rwax-contracts --commit=$GITHUB_SHA
```

---

## Syncing Deployment Addresses

After a Foundry deployment:

```bash
tsx scripts/sync-deployments.ts \
  --env=bsc-testnet \
  --chain-id=97 \
  --source=../rwax-contracts/broadcast/DeployCurrentSuite.s.sol/97/run-latest.json \
  --commit=$GITHUB_SHA
```

---

## Publishing

The package is published to npm as `@rwax/contracts`.

```bash
npm run build           # compiles CJS + ESM + types via tsup
npm run bump-patch      # bumps patch version
npm publish             # publishes (runs build first via prepublishOnly)
```

GitHub Actions auto-publishes on version tags via `.github/workflows/publish.yml`.

---

## Contributing

1. ABI changes are **always** driven from `rwax-contracts` — never edit `src/abi/*.json` manually.
2. Deployment address changes are synced via `scripts/sync-deployments.ts`.
3. After any change, run `npm run build` and check that types compile cleanly.
4. Commit with a meaningful message and bump the version appropriately.
