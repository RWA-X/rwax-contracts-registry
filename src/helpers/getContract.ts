import type {
  ChainId,
  ContractInfo,
  ContractName,
  DeploymentFile,
  Environment,
} from '../types/index.js';

// ---------------------------------------------------------------------------
// Lazy import maps – resolved at call time so tree-shaking works in bundlers
// ---------------------------------------------------------------------------

async function loadDeployment(
  env: Environment,
  chainId: ChainId,
): Promise<DeploymentFile> {
  try {
    // Dynamic import – bundlers will include only what is actually called
    const mod = await import(`../deployments/${env}/${chainId}.json`, {
      assert: { type: 'json' },
    });
    return mod.default as DeploymentFile;
  } catch {
    throw new Error(
      `[rwax-contracts] No deployment file found for env="${env}" chainId=${chainId}. ` +
        `Expected: src/deployments/${env}/${chainId}.json`,
    );
  }
}

async function loadAbi(contractName: ContractName): Promise<readonly unknown[]> {
  try {
    const mod = await import(`../abi/${contractName}.json`, {
      assert: { type: 'json' },
    });
    // Support both bare array ABI and { abi: [...] } format
    const data = mod.default as { abi?: readonly unknown[] } | readonly unknown[];
    if (Array.isArray(data)) return data;
    if ('abi' in data && Array.isArray(data.abi)) return data.abi;
    throw new Error('Unexpected ABI file format');
  } catch (err: unknown) {
    if (
      err instanceof Error &&
      err.message.startsWith('[rwax-contracts]')
    ) {
      throw err;
    }
    throw new Error(
      `[rwax-contracts] No ABI file found for contract "${contractName}". ` +
        `Expected: src/abi/${contractName}.json`,
    );
  }
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Async version – preferred for applications.
 *
 * @example
 * const info = await getContract('bsc-testnet', 97, 'TradeContract');
 * const contract = getContract(info.address, info.abi);
 */
export async function getContract(
  env: Environment,
  chainId: ChainId,
  name: ContractName,
): Promise<ContractInfo> {
  const [deployment, abi] = await Promise.all([
    loadDeployment(env, chainId),
    loadAbi(name),
  ]);

  const entry = deployment.contracts[name];
  if (!entry) {
    throw new Error(
      `[rwax-contracts] Contract "${name}" not found in deployment ` +
        `env="${env}" chainId=${chainId}. ` +
        `Available: ${Object.keys(deployment.contracts).join(', ')}`,
    );
  }

  return {
    address: entry.address,
    implementation: entry.implementation,
    abi,
    version: entry.version,
    proxy: entry.proxy,
    chainId,
    environment: env,
  };
}

/**
 * Get only the contract address (no ABI loaded) — useful for quick lookups.
 */
export async function getContractAddress(
  env: Environment,
  chainId: ChainId,
  name: ContractName,
): Promise<string> {
  const deployment = await loadDeployment(env, chainId);
  const entry = deployment.contracts[name];
  if (!entry) {
    throw new Error(
      `[rwax-contracts] Contract "${name}" not found in env="${env}" chainId=${chainId}.`,
    );
  }
  return entry.address;
}

/**
 * List all contract names registered for a given env/chain.
 */
export async function listContracts(
  env: Environment,
  chainId: ChainId,
): Promise<ContractName[]> {
  const deployment = await loadDeployment(env, chainId);
  return Object.keys(deployment.contracts) as ContractName[];
}

/**
 * Get the full deployment manifest for an env/chain.
 */
export async function getDeployment(
  env: Environment,
  chainId: ChainId,
): Promise<DeploymentFile> {
  return loadDeployment(env, chainId);
}
