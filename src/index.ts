/**
 * @rwax/contracts
 *
 * Central registry for RWA-X smart contract ABIs, addresses, and metadata.
 *
 * @example
 * import { getContract, getNetworkInfo } from '@rwax/contracts';
 *
 * const { address, abi } = await getContract('bsc-testnet', 97, 'TradeContract');
 * const info = await getNetworkInfo('production', 10);
 * // info.nativeCurrency => { symbol: 'ETH', name: 'Ether', decimals: 18 }
 * // info.paymentTokens  => 'USDT'
 */

export type {
  AbiFile,
  ChainId,
  ContractEntry,
  ContractInfo,
  ContractName,
  DeploymentFile,
  Environment,
  NativeCurrency,
  NetworkInfo,
} from './types/index.js';

export {
  getContract,
  getContractAddress,
  getDeployment,
  listContracts,
  getNativeCurrency,
  getPaymentTokens,
  getNetworkInfo,
} from './helpers/getContract.js';

// ---------------------------------------------------------------------------
// Convenience re-exports: static ABI objects for tree-shakeable imports
// ---------------------------------------------------------------------------
// Each ABI file is re-exported so consumers can do:
//   import { AccessHubAbi } from '@rwax/contracts'
// without async overhead.
//
// These are populated by the `export-abi` script. Until then they are
// empty arrays as placeholders.
// ---------------------------------------------------------------------------

export { default as AccessHubAbi } from './abi/AccessHub.json';
export { default as ConfigHubAbi } from './abi/ConfigHub.json';
export { default as UserRegistryAbi } from './abi/UserRegistry.json';
export { default as ComplianceRegistryAbi } from './abi/ComplianceRegistry.json';
export { default as ClaimRegistryAbi } from './abi/ClaimRegistry.json';
export { default as TreasuryAbi } from './abi/Treasury.json';
export { default as RedemptionManagerAbi } from './abi/RedemptionManager.json';
export { default as RedemptionStrategyAbi } from './abi/RedemptionStrategy.json';
export { default as TradeContractAbi } from './abi/TradeContract.json';
export { default as PropertyTokenAbi } from './abi/PropertyToken.json';
export { default as PropertyTokenFactoryAbi } from './abi/PropertyTokenFactory.json';
export { default as RentCustodyContractAbi } from './abi/RentCustodyContract.json';
export { default as MockUSDCAbi } from './abi/MockUSDC.json';
export { default as MockUSDTAbi } from './abi/MockUSDT.json';
