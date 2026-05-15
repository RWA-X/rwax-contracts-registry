import {
  UserRegistry_default
} from "./chunk-BVLWVHNX.mjs";
import {
  MockUSDT_default
} from "./chunk-PQINUXU4.mjs";
import {
  PropertyToken_default
} from "./chunk-DFM63OCA.mjs";
import {
  PropertyTokenFactory_default
} from "./chunk-DMGWC6BM.mjs";
import {
  RedemptionManager_default
} from "./chunk-4LXPXXKP.mjs";
import {
  RedemptionStrategy_default
} from "./chunk-3UFQEIPB.mjs";
import {
  RentCustodyContract_default
} from "./chunk-ZRZI7I3A.mjs";
import {
  TradeContract_default
} from "./chunk-L5LXGHLD.mjs";
import {
  Treasury_default
} from "./chunk-HNW6DMKX.mjs";
import {
  AccessHub_default
} from "./chunk-Y4TV7BC7.mjs";
import {
  ClaimRegistry_default
} from "./chunk-3UT46BPF.mjs";
import {
  ComplianceRegistry_default
} from "./chunk-FDZZSSNG.mjs";
import {
  ConfigHub_default
} from "./chunk-YDTMTWB3.mjs";
import {
  MockUSDC_default
} from "./chunk-RSSQDMLS.mjs";
import {
  __glob
} from "./chunk-4UEJOM6W.mjs";

// import("../deployments/**/*/**/*.json") in src/helpers/getContract.ts
var globImport_deployments_json = __glob({
  "../deployments/op-mainnet/10.json": () => import("./10-WBJ6X3VU.mjs"),
  "../deployments/production/10.json": () => import("./10-FYFAVRTX.mjs")
});

// import("../abi/**/*.json") in src/helpers/getContract.ts
var globImport_abi_json = __glob({
  "../abi/AccessHub.json": () => import("./AccessHub-GB2H5OFO.mjs"),
  "../abi/ClaimRegistry.json": () => import("./ClaimRegistry-JGRQEIPQ.mjs"),
  "../abi/ComplianceRegistry.json": () => import("./ComplianceRegistry-S56ODGAN.mjs"),
  "../abi/ConfigHub.json": () => import("./ConfigHub-DPOPPOCM.mjs"),
  "../abi/MockUSDC.json": () => import("./MockUSDC-MAT4K6F7.mjs"),
  "../abi/MockUSDT.json": () => import("./MockUSDT-SKFY2ZZG.mjs"),
  "../abi/PropertyToken.json": () => import("./PropertyToken-Q2EGKS7G.mjs"),
  "../abi/PropertyTokenFactory.json": () => import("./PropertyTokenFactory-KLG7CSUV.mjs"),
  "../abi/RedemptionManager.json": () => import("./RedemptionManager-IP4EBESN.mjs"),
  "../abi/RedemptionStrategy.json": () => import("./RedemptionStrategy-MPETA2YS.mjs"),
  "../abi/RentCustodyContract.json": () => import("./RentCustodyContract-LTCFQRIL.mjs"),
  "../abi/TradeContract.json": () => import("./TradeContract-N26AXCIG.mjs"),
  "../abi/Treasury.json": () => import("./Treasury-IIC4XAI7.mjs"),
  "../abi/UserRegistry.json": () => import("./UserRegistry-MZXDDDJ4.mjs")
});

// src/helpers/getContract.ts
async function loadDeployment(env, chainId) {
  try {
    const mod = await globImport_deployments_json(`../deployments/${env}/${chainId}.json`);
    return mod.default;
  } catch {
    throw new Error(
      `[rwax-contracts] No deployment file found for env="${env}" chainId=${chainId}. Expected: src/deployments/${env}/${chainId}.json`
    );
  }
}
async function loadAbi(contractName) {
  try {
    const mod = await globImport_abi_json(`../abi/${contractName}.json`);
    const data = mod.default;
    if (Array.isArray(data)) return data;
    if ("abi" in data && Array.isArray(data.abi)) return data.abi;
    throw new Error("Unexpected ABI file format");
  } catch (err) {
    if (err instanceof Error && err.message.startsWith("[rwax-contracts]")) {
      throw err;
    }
    throw new Error(
      `[rwax-contracts] No ABI file found for contract "${contractName}". Expected: src/abi/${contractName}.json`
    );
  }
}
async function getContract(env, chainId, name) {
  const [deployment, abi] = await Promise.all([
    loadDeployment(env, chainId),
    loadAbi(name)
  ]);
  const entry = deployment.contracts[name];
  if (!entry) {
    throw new Error(
      `[rwax-contracts] Contract "${name}" not found in deployment env="${env}" chainId=${chainId}. Available: ${Object.keys(deployment.contracts).join(", ")}`
    );
  }
  return {
    address: entry.address,
    implementation: entry.implementation,
    abi,
    version: entry.version,
    proxy: entry.proxy,
    chainId,
    environment: env
  };
}
async function getContractAddress(env, chainId, name) {
  const deployment = await loadDeployment(env, chainId);
  const entry = deployment.contracts[name];
  if (!entry) {
    throw new Error(
      `[rwax-contracts] Contract "${name}" not found in env="${env}" chainId=${chainId}.`
    );
  }
  return entry.address;
}
async function listContracts(env, chainId) {
  const deployment = await loadDeployment(env, chainId);
  return Object.keys(deployment.contracts);
}
async function getDeployment(env, chainId) {
  return loadDeployment(env, chainId);
}
async function getNativeCurrency(env, chainId) {
  const deployment = await loadDeployment(env, chainId);
  return deployment.nativeCurrency;
}
async function getPaymentTokens(env, chainId) {
  const deployment = await loadDeployment(env, chainId);
  return deployment.paymentTokens;
}
async function getNetworkInfo(env, chainId) {
  const deployment = await loadDeployment(env, chainId);
  return {
    network: deployment.network,
    chainId: deployment.chainId,
    environment: deployment.environment,
    nativeCurrency: deployment.nativeCurrency,
    paymentTokens: deployment.paymentTokens
  };
}
export {
  AccessHub_default as AccessHubAbi,
  ClaimRegistry_default as ClaimRegistryAbi,
  ComplianceRegistry_default as ComplianceRegistryAbi,
  ConfigHub_default as ConfigHubAbi,
  MockUSDC_default as MockUSDCAbi,
  MockUSDT_default as MockUSDTAbi,
  PropertyToken_default as PropertyTokenAbi,
  PropertyTokenFactory_default as PropertyTokenFactoryAbi,
  RedemptionManager_default as RedemptionManagerAbi,
  RedemptionStrategy_default as RedemptionStrategyAbi,
  RentCustodyContract_default as RentCustodyContractAbi,
  TradeContract_default as TradeContractAbi,
  Treasury_default as TreasuryAbi,
  UserRegistry_default as UserRegistryAbi,
  getContract,
  getContractAddress,
  getDeployment,
  getNativeCurrency,
  getNetworkInfo,
  getPaymentTokens,
  listContracts
};
