/**
 * Supported environments
 */
export type Environment =
  | 'production'
  | 'staging'
  | 'dev'
  | 'bsc-testnet'
  | 'op-sepolia'
  | 'arbitrum-sepolia';

/**
 * Supported chain IDs
 */
export type ChainId =
  | 1      // Ethereum Mainnet
  | 10     // Optimism Mainnet
  | 56     // BNB Chain Mainnet
  | 97     // BNB Chain Testnet
  | 420    // Optimism Goerli (legacy)
  | 421614 // Arbitrum Sepolia
  | 11155420; // Optimism Sepolia

/**
 * Well-known contract names in the RWAX ecosystem
 */
export type ContractName =
  | 'AccessHub'
  | 'ConfigHub'
  | 'UserRegistry'
  | 'ComplianceRegistry'
  | 'ClaimRegistry'
  | 'Treasury'
  | 'RedemptionManager'
  | 'RedemptionStrategy'
  | 'TradeContract'
  | 'PropertyToken'
  | 'PropertyTokenFactory'
  | 'RentCustodyContract'
  | 'RwaTimelockController'
  | 'MockUSDC'
  | 'MockUSDT'
  | 'PropertyCodeGenerator'
  // Allow any custom name
  | (string & {});

/**
 * Native currency metadata for a chain (from EIP-3085)
 */
export interface NativeCurrency {
  symbol: string;
  name: string;
  decimals: number;
}

/**
 * Network-level metadata returned by getNetworkInfo()
 */
export interface NetworkInfo {
  network: string;
  chainId: ChainId;
  environment: Environment;
  nativeCurrency?: NativeCurrency;
  /** Single token symbol or array when multiple tokens are accepted */
  paymentTokens?: string | string[];
}

/**
 * Single contract entry in a deployment file
 */
export interface ContractEntry {
  /** EIP-55 checksum proxy address (or direct address if not upgradeable) */
  address: string;
  /** Implementation address for upgradeable (UUPS/transparent) contracts */
  implementation?: string;
  /** Semver of the deployed implementation */
  version?: string;
  /** Whether this contract is an upgradeable proxy */
  proxy?: boolean;
  /** Proxy type: uups | transparent | beacon */
  proxyType?: 'uups' | 'transparent' | 'beacon';
  /** git commit SHA at deploy time */
  gitCommit?: string;
  /** Solidity compiler version used */
  compiler?: string;
  /** ISO timestamp of deployment */
  deployedAt?: string;
  /** Block number at deployment */
  deployedBlock?: number;
  /** Deployment transaction hash */
  txHash?: string;
  /** Additional notes */
  notes?: string;
}

/**
 * Full deployment file format (src/deployments/<env>/<chainId>.json)
 */
export interface DeploymentFile {
  network: string;
  chainId: ChainId;
  environment: Environment;
  deployer?: string;
  deployedAt?: string;
  gitCommit?: string;
  notes?: string;
  /** Native currency of the chain (e.g. ETH, BNB) */
  nativeCurrency?: NativeCurrency;
  /** Accepted payment token(s) — single symbol or array */
  paymentTokens?: string | string[];
  /** Map of contract name → entry */
  contracts: Record<ContractName, ContractEntry>;
}

/**
 * What getContract() returns
 */
export interface ContractInfo {
  address: string;
  implementation?: string;
  abi: readonly unknown[];
  version?: string;
  proxy?: boolean;
  chainId: ChainId;
  environment: Environment;
}

/**
 * ABI file format (src/abi/<ContractName>.json)
 */
export interface AbiFile {
  contractName: ContractName;
  version: string;
  abi: readonly unknown[];
  /** git commit SHA of the contracts repo when ABI was exported */
  exportedFrom?: string;
  exportedAt?: string;
}
