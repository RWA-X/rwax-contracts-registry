import {
  UserRegistry_default
} from "./chunk-3IOILRMW.mjs";
import {
  MockUSDT_default
} from "./chunk-LORIIUKM.mjs";
import {
  PropertyToken_default
} from "./chunk-5B336Z6D.mjs";
import {
  PropertyTokenFactory_default
} from "./chunk-P3QA3U4E.mjs";
import {
  RedemptionManager_default
} from "./chunk-D42MCLHO.mjs";
import {
  RedemptionStrategy_default
} from "./chunk-T6J5J4XX.mjs";
import {
  RentCustodyContract_default
} from "./chunk-NIZXHUIK.mjs";
import {
  TradeContract_default
} from "./chunk-OK47FIXX.mjs";
import {
  Treasury_default
} from "./chunk-5CXB7N4K.mjs";
import {
  AccessHub_default
} from "./chunk-2N24NOTW.mjs";
import {
  ClaimRegistry_default
} from "./chunk-KMTUO5AW.mjs";
import {
  ComplianceRegistry_default
} from "./chunk-E66CEZPB.mjs";
import {
  ConfigHub_default
} from "./chunk-JD2BD53S.mjs";
import {
  MockUSDC_default
} from "./chunk-DUOEKIYT.mjs";
import {
  __glob
} from "./chunk-4UEJOM6W.mjs";

// import("../deployments/**/*/**/*.json") in src/helpers/getContract.ts
var globImport_deployments_json = __glob({
  "../deployments/op-mainnet/10.json": () => import("./10-WBJ6X3VU.mjs"),
  "../deployments/production/10.json": () => import("./10-O4OZFKQ6.mjs")
});

// import("../abi/**/*.json") in src/helpers/getContract.ts
var globImport_abi_json = __glob({
  "../abi/AccessHub.json": () => import("./AccessHub-TI7BAAW7.mjs"),
  "../abi/ClaimRegistry.json": () => import("./ClaimRegistry-GZZYWMIQ.mjs"),
  "../abi/ComplianceRegistry.json": () => import("./ComplianceRegistry-ZAATXCD6.mjs"),
  "../abi/ConfigHub.json": () => import("./ConfigHub-UJUFB6US.mjs"),
  "../abi/MockUSDC.json": () => import("./MockUSDC-FOEUDMCQ.mjs"),
  "../abi/MockUSDT.json": () => import("./MockUSDT-O5PACVSL.mjs"),
  "../abi/PropertyToken.json": () => import("./PropertyToken-6XWZR6PA.mjs"),
  "../abi/PropertyTokenFactory.json": () => import("./PropertyTokenFactory-4NLD3NCX.mjs"),
  "../abi/RedemptionManager.json": () => import("./RedemptionManager-H7OKKWTE.mjs"),
  "../abi/RedemptionStrategy.json": () => import("./RedemptionStrategy-P7COTXN5.mjs"),
  "../abi/RentCustodyContract.json": () => import("./RentCustodyContract-BPHWQHYU.mjs"),
  "../abi/TradeContract.json": () => import("./TradeContract-Y5EN2IA5.mjs"),
  "../abi/Treasury.json": () => import("./Treasury-WZF6BOF5.mjs"),
  "../abi/UserRegistry.json": () => import("./UserRegistry-HFCVW6RH.mjs")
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
  listContracts
};
