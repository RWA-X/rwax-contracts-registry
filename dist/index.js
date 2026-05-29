"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __glob = (map) => (path) => {
  var fn = map[path];
  if (fn) return fn();
  throw new Error("Module not found in bundle: " + path);
};
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/deployments/op-mainnet/10.json
var require__ = __commonJS({
  "src/deployments/op-mainnet/10.json"(exports2, module2) {
    module2.exports = {
      network: "op-mainnet",
      chainId: 10,
      environment: "production",
      deployer: "",
      deployedAt: "2026-03-30T00:00:00Z",
      notes: "OP Mainnet MockUSDT test deployment \u2014 verified 2026-03-30",
      contracts: {
        AccessHub: {
          address: "0x0DE05440f2bb6e97d185c522BD2E705b8Bb45eB3",
          implementation: "0xd1e2d629501d1D53FEfACAA1A619cFc87784fF7F",
          proxy: true,
          proxyType: "uups"
        },
        ConfigHub: {
          address: "0x245438947B80fD66430735578356015e71062585",
          implementation: "0x5fC961ba771e267990Bf75C38Fbf166599a58262",
          proxy: true,
          proxyType: "uups"
        },
        UserRegistry: {
          address: "0xd6ECAa61C371C75E88CD6Fd8EE6946Fe81832B6D",
          implementation: "0x156e824256922CCb133F04d3354339254A6Ae5D8",
          proxy: true,
          proxyType: "uups"
        },
        ComplianceRegistry: {
          address: "0x54E678DD50Af362E21292358791F53Ea357CACcf",
          implementation: "0xdF51Bd2B4De7FF4B2EB5b0Fe3C004E3ff0b796Bf",
          proxy: true,
          proxyType: "uups"
        },
        ClaimRegistry: {
          address: "0x20ecad8e398b2F624D34ADBf8951a38BDeb64ff9",
          implementation: "0x1c7EB58330d841Dbc12CB16aB26Fa1A0464ea361",
          proxy: true,
          proxyType: "uups"
        },
        Treasury: {
          address: "0xc577b90786F299Db5B979e78B55822F8176addA0",
          implementation: "0xbdCF003E55e6021C3a4353db86ed839231672FCB",
          proxy: true,
          proxyType: "uups"
        },
        RedemptionManager: {
          address: "0x5a62328FFB51492a25C2Bd9173a794fC9ADA4538",
          implementation: "0x46070497985B909E9A3792eFFd1dee73a8eDf8F4",
          proxy: true,
          proxyType: "uups"
        },
        RedemptionStrategy: {
          address: "0xB318BdC0ccDA2B0d00B4B66cB14cB43527d85C64",
          implementation: "0x8600103f3A4Bc4095760e921B269c36AA3E3F80e",
          proxy: true,
          proxyType: "uups"
        },
        TradeContract: {
          address: "0xBB44c2c0673973D0C1E5bE945a6aC511f990d5bc",
          implementation: "0xd10a1FCa90312C5A78529EE56713a109E34c63e0",
          proxy: true,
          proxyType: "uups"
        },
        PropertyToken: {
          address: "0x0deB37f6370c4C503BE8a15c1dbfe7AdE4B50F65",
          proxy: false
        },
        PropertyCodeGenerator: {
          address: "0x1eC70EBdf243F0Ca008508ce01E0ea35eE9d6C11",
          proxy: false,
          notes: "Library contract"
        },
        PropertyTokenFactory: {
          address: "0xd09290f599Ee74ab3914D496cD2c70eea3f51790",
          implementation: "0xDaEf2B80AF0FeF9251c0e2E3E8460bD20c654962",
          proxy: true,
          proxyType: "uups"
        },
        RentCustodyContract: {
          address: "0x6427cFdf05118E271C0574783b578A937C69Bc9F",
          implementation: "0x21333c955fD4485E8BF4481F4980403C7C0Ba541",
          proxy: true,
          proxyType: "uups"
        },
        RwaTimelockController: {
          address: "0xef631416D5f3931478BD0805283B0F984bC11968",
          proxy: false
        },
        MockUSDT: {
          address: "0xaC2C5c54Cb15B793111440D3fE6Dbf4A7431eF85",
          proxy: false,
          notes: "Mock USDT used as payment token for this deployment"
        }
      }
    };
  }
});

// src/deployments/production/10.json
var require__2 = __commonJS({
  "src/deployments/production/10.json"(exports2, module2) {
    module2.exports = {
      network: "op-mainnet",
      chainId: 10,
      environment: "production",
      deployer: "",
      deployedAt: "2026-05-29T07:54:00Z",
      gitCommit: "1a27102",
      notes: "OP Mainnet MockUSDT test deployment \u2014 verified 2026-03-30",
      contracts: {
        AccessHub: {
          address: "0x0DE05440f2bb6e97d185c522BD2E705b8Bb45eB3",
          implementation: "0xd1e2d629501d1D53FEfACAA1A619cFc87784fF7F",
          proxy: true,
          proxyType: "uups"
        },
        ConfigHub: {
          address: "0x245438947B80fD66430735578356015e71062585",
          implementation: "0x5fC961ba771e267990Bf75C38Fbf166599a58262",
          proxy: true,
          proxyType: "uups"
        },
        UserRegistry: {
          address: "0x9cabcdbae8ce3635d513180ea71156b80b4e8445",
          implementation: "0x156e824256922CCb133F04d3354339254A6Ae5D8",
          proxy: true,
          proxyType: "uups",
          gitCommit: "1a27102",
          deployedAt: "2026-05-29T07:54:00Z"
        },
        ComplianceRegistry: {
          address: "0x54E678DD50Af362E21292358791F53Ea357CACcf",
          implementation: "0xdF51Bd2B4De7FF4B2EB5b0Fe3C004E3ff0b796Bf",
          proxy: true,
          proxyType: "uups"
        },
        ClaimRegistry: {
          address: "0x20ecad8e398b2F624D34ADBf8951a38BDeb64ff9",
          implementation: "0x1c7EB58330d841Dbc12CB16aB26Fa1A0464ea361",
          proxy: true,
          proxyType: "uups"
        },
        Treasury: {
          address: "0xc577b90786F299Db5B979e78B55822F8176addA0",
          implementation: "0xbdCF003E55e6021C3a4353db86ed839231672FCB",
          proxy: true,
          proxyType: "uups"
        },
        RedemptionManager: {
          address: "0x5a62328FFB51492a25C2Bd9173a794fC9ADA4538",
          implementation: "0x46070497985B909E9A3792eFFd1dee73a8eDf8F4",
          proxy: true,
          proxyType: "uups"
        },
        RedemptionStrategy: {
          address: "0xB318BdC0ccDA2B0d00B4B66cB14cB43527d85C64",
          implementation: "0x8600103f3A4Bc4095760e921B269c36AA3E3F80e",
          proxy: true,
          proxyType: "uups"
        },
        TradeContract: {
          address: "0xBB44c2c0673973D0C1E5bE945a6aC511f990d5bc",
          implementation: "0xd10a1FCa90312C5A78529EE56713a109E34c63e0",
          proxy: true,
          proxyType: "uups"
        },
        PropertyToken: {
          address: "0x0deB37f6370c4C503BE8a15c1dbfe7AdE4B50F65",
          proxy: false
        },
        PropertyCodeGenerator: {
          address: "0x1eC70EBdf243F0Ca008508ce01E0ea35eE9d6C11",
          proxy: false,
          notes: "Library contract"
        },
        PropertyTokenFactory: {
          address: "0xd09290f599Ee74ab3914D496cD2c70eea3f51790",
          implementation: "0xDaEf2B80AF0FeF9251c0e2E3E8460bD20c654962",
          proxy: true,
          proxyType: "uups"
        },
        RentCustodyContract: {
          address: "0xbe175e423b64f870e09b144f283944db5e441992",
          implementation: "0x21333c955fD4485E8BF4481F4980403C7C0Ba541",
          proxy: true,
          proxyType: "uups",
          gitCommit: "1a27102",
          deployedAt: "2026-05-29T07:54:00Z"
        },
        RwaTimelockController: {
          address: "0xef631416D5f3931478BD0805283B0F984bC11968",
          proxy: false
        },
        MockUSDT: {
          address: "0xaC2C5c54Cb15B793111440D3fE6Dbf4A7431eF85",
          proxy: false,
          notes: "Mock USDT used as payment token for this deployment"
        },
        InsuranceClaimStrategy: {
          address: "0xd01c621b19a42206024dbf06a7d2b7dceb7bb681",
          gitCommit: "1a27102",
          deployedAt: "2026-05-29T07:54:00Z"
        },
        ERC1967Proxy: {
          address: "0x537072fffc35f7d93597354431853ed920fe2ef1",
          gitCommit: "1a27102",
          deployedAt: "2026-05-29T07:54:00Z"
        }
      },
      nativeCurrency: {
        symbol: "ETH",
        name: "Ether",
        decimals: 18
      },
      paymentTokens: "USDT"
    };
  }
});

// src/abi/AccessHub.json
var require_AccessHub = __commonJS({
  "src/abi/AccessHub.json"(exports2, module2) {
    module2.exports = {
      contractName: "AccessHub",
      version: "0.0.0",
      exportedFrom: "8320706",
      exportedAt: "2026-05-15T06:54:24Z",
      abi: [
        {
          type: "constructor",
          inputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "COMPLIANCE_OFFICER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "DEFAULT_ADMIN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "EMERGENCY_WITHDRAWER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "GOVERNANCE_ADMIN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "OPERATIONS_MANAGER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "OPERATOR_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "PAUSE_GUARDIAN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "RENT_ADMIN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "SYSTEM_CONFIG_MANAGER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "UPGRADER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "UPGRADE_INTERFACE_VERSION",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "string",
              internalType: "string"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "checkRole",
          inputs: [
            {
              name: "role",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "account",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getEmergencyAdmin",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getRoleAdmin",
          inputs: [
            {
              name: "role",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "grantRole",
          inputs: [
            {
              name: "role",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "account",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "hasRole",
          inputs: [
            {
              name: "role",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "account",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "initialize",
          inputs: [
            {
              name: "admin",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "proxiableUUID",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "renounceRole",
          inputs: [
            {
              name: "role",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "callerConfirmation",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "revokeRole",
          inputs: [
            {
              name: "role",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "account",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "setEmergencyAdmin",
          inputs: [
            {
              name: "newAdmin",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "supportsInterface",
          inputs: [
            {
              name: "interfaceId",
              type: "bytes4",
              internalType: "bytes4"
            }
          ],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "upgradeToAndCall",
          inputs: [
            {
              name: "newImplementation",
              type: "address",
              internalType: "address"
            },
            {
              name: "data",
              type: "bytes",
              internalType: "bytes"
            }
          ],
          outputs: [],
          stateMutability: "payable"
        },
        {
          type: "event",
          name: "EmergencyAdminUpdated",
          inputs: [
            {
              name: "oldAdmin",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "newAdmin",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "Initialized",
          inputs: [
            {
              name: "version",
              type: "uint64",
              indexed: false,
              internalType: "uint64"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "RoleAdminChanged",
          inputs: [
            {
              name: "role",
              type: "bytes32",
              indexed: true,
              internalType: "bytes32"
            },
            {
              name: "previousAdminRole",
              type: "bytes32",
              indexed: true,
              internalType: "bytes32"
            },
            {
              name: "newAdminRole",
              type: "bytes32",
              indexed: true,
              internalType: "bytes32"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "RoleGranted",
          inputs: [
            {
              name: "role",
              type: "bytes32",
              indexed: true,
              internalType: "bytes32"
            },
            {
              name: "account",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "sender",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "RoleRevoked",
          inputs: [
            {
              name: "role",
              type: "bytes32",
              indexed: true,
              internalType: "bytes32"
            },
            {
              name: "account",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "sender",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "Upgraded",
          inputs: [
            {
              name: "implementation",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "error",
          name: "AccessControlBadConfirmation",
          inputs: []
        },
        {
          type: "error",
          name: "AccessControlUnauthorizedAccount",
          inputs: [
            {
              name: "account",
              type: "address",
              internalType: "address"
            },
            {
              name: "neededRole",
              type: "bytes32",
              internalType: "bytes32"
            }
          ]
        },
        {
          type: "error",
          name: "AddressEmptyCode",
          inputs: [
            {
              name: "target",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ERC1967InvalidImplementation",
          inputs: [
            {
              name: "implementation",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ERC1967NonPayable",
          inputs: []
        },
        {
          type: "error",
          name: "FailedInnerCall",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidInitialization",
          inputs: []
        },
        {
          type: "error",
          name: "MutuallyExclusiveRole",
          inputs: [
            {
              name: "role",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "account",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "NotInitializing",
          inputs: []
        },
        {
          type: "error",
          name: "UUPSUnauthorizedCallContext",
          inputs: []
        },
        {
          type: "error",
          name: "UUPSUnsupportedProxiableUUID",
          inputs: [
            {
              name: "slot",
              type: "bytes32",
              internalType: "bytes32"
            }
          ]
        },
        {
          type: "error",
          name: "ZeroAdmin",
          inputs: []
        },
        {
          type: "error",
          name: "ZeroEmergencyAdmin",
          inputs: []
        }
      ]
    };
  }
});

// src/abi/ClaimRegistry.json
var require_ClaimRegistry = __commonJS({
  "src/abi/ClaimRegistry.json"(exports2, module2) {
    module2.exports = {
      contractName: "ClaimRegistry",
      version: "0.0.0",
      exportedFrom: "8320706",
      exportedAt: "2026-05-15T06:54:24Z",
      abi: [
        {
          type: "constructor",
          inputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "COMPLIANCE_OFFICER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "DEFAULT_ADMIN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "EMERGENCY_WITHDRAWER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "GOVERNANCE_ADMIN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "OPERATIONS_MANAGER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "OPERATOR_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "PAUSE_GUARDIAN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "RENT_ADMIN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "SYSTEM_CONFIG_MANAGER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "UPGRADER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "UPGRADE_INTERFACE_VERSION",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "string",
              internalType: "string"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "accessHub",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getClaim",
          inputs: [
            {
              name: "user",
              type: "address",
              internalType: "address"
            },
            {
              name: "claimType",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          outputs: [
            {
              name: "",
              type: "tuple",
              internalType: "struct IClaimRegistry.Claim",
              components: [
                {
                  name: "issuer",
                  type: "address",
                  internalType: "address"
                },
                {
                  name: "issuedAt",
                  type: "uint64",
                  internalType: "uint64"
                },
                {
                  name: "validUntil",
                  type: "uint64",
                  internalType: "uint64"
                },
                {
                  name: "dataHash",
                  type: "bytes32",
                  internalType: "bytes32"
                }
              ]
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "hasUpgraderRole",
          inputs: [
            {
              name: "account",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "hasValidClaim",
          inputs: [
            {
              name: "user",
              type: "address",
              internalType: "address"
            },
            {
              name: "claimType",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "initialize",
          inputs: [
            {
              name: "admin",
              type: "address",
              internalType: "address"
            },
            {
              name: "_accessHub",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "isTrustedIssuer",
          inputs: [
            {
              name: "issuer",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "issueClaim",
          inputs: [
            {
              name: "user",
              type: "address",
              internalType: "address"
            },
            {
              name: "claimType",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "validUntil",
              type: "uint64",
              internalType: "uint64"
            },
            {
              name: "dataHash",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "proxiableUUID",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "revokeClaim",
          inputs: [
            {
              name: "user",
              type: "address",
              internalType: "address"
            },
            {
              name: "claimType",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "setTrustedIssuer",
          inputs: [
            {
              name: "issuer",
              type: "address",
              internalType: "address"
            },
            {
              name: "allowed",
              type: "bool",
              internalType: "bool"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "setUpgradeTimelock",
          inputs: [
            {
              name: "newTimelock",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "trustedIssuers",
          inputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "upgradeTimelock",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "upgradeToAndCall",
          inputs: [
            {
              name: "newImplementation",
              type: "address",
              internalType: "address"
            },
            {
              name: "data",
              type: "bytes",
              internalType: "bytes"
            }
          ],
          outputs: [],
          stateMutability: "payable"
        },
        {
          type: "event",
          name: "ClaimIssued",
          inputs: [
            {
              name: "user",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "claimType",
              type: "bytes32",
              indexed: true,
              internalType: "bytes32"
            },
            {
              name: "claim",
              type: "tuple",
              indexed: false,
              internalType: "struct IClaimRegistry.Claim",
              components: [
                {
                  name: "issuer",
                  type: "address",
                  internalType: "address"
                },
                {
                  name: "issuedAt",
                  type: "uint64",
                  internalType: "uint64"
                },
                {
                  name: "validUntil",
                  type: "uint64",
                  internalType: "uint64"
                },
                {
                  name: "dataHash",
                  type: "bytes32",
                  internalType: "bytes32"
                }
              ]
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "ClaimRevoked",
          inputs: [
            {
              name: "user",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "claimType",
              type: "bytes32",
              indexed: true,
              internalType: "bytes32"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "Initialized",
          inputs: [
            {
              name: "version",
              type: "uint64",
              indexed: false,
              internalType: "uint64"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "TrustedIssuerSet",
          inputs: [
            {
              name: "issuer",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "allowed",
              type: "bool",
              indexed: false,
              internalType: "bool"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "UpgradeTimelockUpdated",
          inputs: [
            {
              name: "previousTimelock",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "newTimelock",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "Upgraded",
          inputs: [
            {
              name: "implementation",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "error",
          name: "AddressEmptyCode",
          inputs: [
            {
              name: "target",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ERC1967InvalidImplementation",
          inputs: [
            {
              name: "implementation",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ERC1967NonPayable",
          inputs: []
        },
        {
          type: "error",
          name: "FailedInnerCall",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidExpiry",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidImplementation",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidInitialization",
          inputs: []
        },
        {
          type: "error",
          name: "MissingRole",
          inputs: [
            {
              name: "role",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "caller",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "NotClaimIssuer",
          inputs: []
        },
        {
          type: "error",
          name: "NotInitializing",
          inputs: []
        },
        {
          type: "error",
          name: "NotTrustedIssuer",
          inputs: []
        },
        {
          type: "error",
          name: "TimelockNotSet",
          inputs: []
        },
        {
          type: "error",
          name: "TimelockZeroAddress",
          inputs: []
        },
        {
          type: "error",
          name: "TimestampOverflow",
          inputs: []
        },
        {
          type: "error",
          name: "UUPSUnauthorizedCallContext",
          inputs: []
        },
        {
          type: "error",
          name: "UUPSUnsupportedProxiableUUID",
          inputs: [
            {
              name: "slot",
              type: "bytes32",
              internalType: "bytes32"
            }
          ]
        },
        {
          type: "error",
          name: "UnauthorizedTimelock",
          inputs: [
            {
              name: "caller",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UnauthorizedUpgrade",
          inputs: [
            {
              name: "caller",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockCodehashMismatch",
          inputs: [
            {
              name: "candidate",
              type: "address",
              internalType: "address"
            },
            {
              name: "actual",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "expected",
              type: "bytes32",
              internalType: "bytes32"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockDelayOutOfRange",
          inputs: [
            {
              name: "providedDelay",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "minAllowed",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "maxAllowed",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockDelayReadFailed",
          inputs: [
            {
              name: "timelock",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockMustBeContract",
          inputs: [
            {
              name: "candidate",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockNotStandard",
          inputs: [
            {
              name: "timelock",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ZeroAccessHub",
          inputs: []
        },
        {
          type: "error",
          name: "ZeroAdmin",
          inputs: []
        }
      ]
    };
  }
});

// src/abi/ComplianceRegistry.json
var require_ComplianceRegistry = __commonJS({
  "src/abi/ComplianceRegistry.json"(exports2, module2) {
    module2.exports = {
      contractName: "ComplianceRegistry",
      version: "0.0.0",
      exportedFrom: "8320706",
      exportedAt: "2026-05-15T06:54:24Z",
      abi: [
        {
          type: "constructor",
          inputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "COMPLIANCE_OFFICER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "DEFAULT_ADMIN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "EMERGENCY_WITHDRAWER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "GOVERNANCE_ADMIN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "MAX_RULES",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "OPERATIONS_MANAGER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "OPERATOR_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "PAUSE_GUARDIAN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "REASON_BYPASSED",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "REASON_MODULE_MISSING",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "REASON_NONE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "RENT_ADMIN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "SYSTEM_CONFIG_MANAGER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "UPGRADER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "UPGRADE_INTERFACE_VERSION",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "string",
              internalType: "string"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "accessHub",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "assetEnforcement",
          inputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "assetRules",
          inputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [
            {
              name: "enabled",
              type: "bool",
              internalType: "bool"
            },
            {
              name: "module",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "check",
          inputs: [
            {
              name: "from",
              type: "address",
              internalType: "address"
            },
            {
              name: "to",
              type: "address",
              internalType: "address"
            },
            {
              name: "assetId",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [
            {
              name: "allowed",
              type: "bool",
              internalType: "bool"
            },
            {
              name: "reason",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "getAssetRules",
          inputs: [
            {
              name: "assetId",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          outputs: [
            {
              name: "rules",
              type: "tuple[]",
              internalType: "struct IComplianceRegistry.ComplianceRule[]",
              components: [
                {
                  name: "enabled",
                  type: "bool",
                  internalType: "bool"
                },
                {
                  name: "module",
                  type: "address",
                  internalType: "address"
                }
              ]
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getRuleTemplate",
          inputs: [
            {
              name: "templateId",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          outputs: [
            {
              name: "module",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "globalOptional",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "hasUpgraderRole",
          inputs: [
            {
              name: "account",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "initialize",
          inputs: [
            {
              name: "admin",
              type: "address",
              internalType: "address"
            },
            {
              name: "_accessHub",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "isAssetEnforced",
          inputs: [
            {
              name: "assetId",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          outputs: [
            {
              name: "enforced",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "proxiableUUID",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "registerRuleTemplate",
          inputs: [
            {
              name: "templateId",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "module",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "ruleTemplates",
          inputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "setAssetEnforcement",
          inputs: [
            {
              name: "assetId",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "enforced",
              type: "bool",
              internalType: "bool"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "setAssetRules",
          inputs: [
            {
              name: "assetId",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "rules",
              type: "tuple[]",
              internalType: "struct IComplianceRegistry.ComplianceRule[]",
              components: [
                {
                  name: "enabled",
                  type: "bool",
                  internalType: "bool"
                },
                {
                  name: "module",
                  type: "address",
                  internalType: "address"
                }
              ]
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "setGlobalOptional",
          inputs: [
            {
              name: "optional",
              type: "bool",
              internalType: "bool"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "setTrustedCheckCaller",
          inputs: [
            {
              name: "caller",
              type: "address",
              internalType: "address"
            },
            {
              name: "allowed",
              type: "bool",
              internalType: "bool"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "setUpgradeTimelock",
          inputs: [
            {
              name: "newTimelock",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "trustedCheckCallers",
          inputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "upgradeTimelock",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "upgradeToAndCall",
          inputs: [
            {
              name: "newImplementation",
              type: "address",
              internalType: "address"
            },
            {
              name: "data",
              type: "bytes",
              internalType: "bytes"
            }
          ],
          outputs: [],
          stateMutability: "payable"
        },
        {
          type: "event",
          name: "AssetRulesUpdated",
          inputs: [
            {
              name: "assetId",
              type: "bytes32",
              indexed: true,
              internalType: "bytes32"
            },
            {
              name: "rules",
              type: "tuple[]",
              indexed: false,
              internalType: "struct IComplianceRegistry.ComplianceRule[]",
              components: [
                {
                  name: "enabled",
                  type: "bool",
                  internalType: "bool"
                },
                {
                  name: "module",
                  type: "address",
                  internalType: "address"
                }
              ]
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "ComplianceBypassed",
          inputs: [
            {
              name: "assetId",
              type: "bytes32",
              indexed: true,
              internalType: "bytes32"
            },
            {
              name: "operator",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "EnforcementChanged",
          inputs: [
            {
              name: "assetId",
              type: "bytes32",
              indexed: true,
              internalType: "bytes32"
            },
            {
              name: "enforced",
              type: "bool",
              indexed: false,
              internalType: "bool"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "Initialized",
          inputs: [
            {
              name: "version",
              type: "uint64",
              indexed: false,
              internalType: "uint64"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "RuleTemplateRegistered",
          inputs: [
            {
              name: "templateId",
              type: "bytes32",
              indexed: true,
              internalType: "bytes32"
            },
            {
              name: "module",
              type: "address",
              indexed: false,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "TrustedCheckCallerUpdated",
          inputs: [
            {
              name: "caller",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "allowed",
              type: "bool",
              indexed: false,
              internalType: "bool"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "UpgradeTimelockUpdated",
          inputs: [
            {
              name: "previousTimelock",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "newTimelock",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "Upgraded",
          inputs: [
            {
              name: "implementation",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "error",
          name: "AddressEmptyCode",
          inputs: [
            {
              name: "target",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ERC1967InvalidImplementation",
          inputs: [
            {
              name: "implementation",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ERC1967NonPayable",
          inputs: []
        },
        {
          type: "error",
          name: "FailedInnerCall",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidImplementation",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidInitialization",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidRuleModule",
          inputs: []
        },
        {
          type: "error",
          name: "MissingRole",
          inputs: [
            {
              name: "role",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "caller",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "NotInitializing",
          inputs: []
        },
        {
          type: "error",
          name: "RulesTooLong",
          inputs: [
            {
              name: "length",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "maxAllowed",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "TimelockNotSet",
          inputs: []
        },
        {
          type: "error",
          name: "TimelockZeroAddress",
          inputs: []
        },
        {
          type: "error",
          name: "UUPSUnauthorizedCallContext",
          inputs: []
        },
        {
          type: "error",
          name: "UUPSUnsupportedProxiableUUID",
          inputs: [
            {
              name: "slot",
              type: "bytes32",
              internalType: "bytes32"
            }
          ]
        },
        {
          type: "error",
          name: "UnauthorizedComplianceCaller",
          inputs: [
            {
              name: "caller",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UnauthorizedTimelock",
          inputs: [
            {
              name: "caller",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UnauthorizedUpgrade",
          inputs: [
            {
              name: "account",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockCodehashMismatch",
          inputs: [
            {
              name: "candidate",
              type: "address",
              internalType: "address"
            },
            {
              name: "actual",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "expected",
              type: "bytes32",
              internalType: "bytes32"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockDelayOutOfRange",
          inputs: [
            {
              name: "providedDelay",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "minAllowed",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "maxAllowed",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockDelayReadFailed",
          inputs: [
            {
              name: "timelock",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockMustBeContract",
          inputs: [
            {
              name: "candidate",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockNotStandard",
          inputs: [
            {
              name: "timelock",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ZeroAccessHub",
          inputs: []
        },
        {
          type: "error",
          name: "ZeroAddress",
          inputs: []
        }
      ]
    };
  }
});

// src/abi/ConfigHub.json
var require_ConfigHub = __commonJS({
  "src/abi/ConfigHub.json"(exports2, module2) {
    module2.exports = {
      contractName: "ConfigHub",
      version: "0.0.0",
      exportedFrom: "8320706",
      exportedAt: "2026-05-15T06:54:24Z",
      abi: [
        {
          type: "constructor",
          inputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "COMPLIANCE_OFFICER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "DEFAULT_DAILY_LIMIT",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint128",
              internalType: "uint128"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "DEFAULT_SINGLE_LIMIT",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint128",
              internalType: "uint128"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "EMERGENCY_WITHDRAWER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "GOVERNANCE_ADMIN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "MAX_FEE_BPS",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint16",
              internalType: "uint16"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "OPERATIONS_MANAGER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "OPERATOR_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "PAUSE_GUARDIAN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "RENT_ADMIN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "SYSTEM_CONFIG_MANAGER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "UPGRADER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "UPGRADE_INTERFACE_VERSION",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "string",
              internalType: "string"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "accessHub",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "contract IAccessHub"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "defaultPaymentToken",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getEmergencyLimit",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "limit",
              type: "tuple",
              internalType: "struct IConfigHub.EmergencyLimit",
              components: [
                {
                  name: "singleLimit",
                  type: "uint128",
                  internalType: "uint128"
                },
                {
                  name: "dailyLimit",
                  type: "uint128",
                  internalType: "uint128"
                },
                {
                  name: "windowStart",
                  type: "uint40",
                  internalType: "uint40"
                },
                {
                  name: "spentInWindow",
                  type: "uint128",
                  internalType: "uint128"
                }
              ]
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getFeeConfig",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "tuple",
              internalType: "struct IConfigHub.FeeConfig",
              components: [
                {
                  name: "mintFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "redeemFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "tradeFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "rentFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "managementFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "liquidationFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "maxMintFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "maxRedeemFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "maxTradeFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "maxRentFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "maxManagementFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "maxLiquidationFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "feeRecipient",
                  type: "address",
                  internalType: "address"
                }
              ]
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getSystemParams",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "tuple",
              internalType: "struct IConfigHub.SystemParams",
              components: [
                {
                  name: "treasury",
                  type: "address",
                  internalType: "address"
                },
                {
                  name: "defaultPaymentToken",
                  type: "address",
                  internalType: "address"
                },
                {
                  name: "minPropertyValuation",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "maxPropertyValuation",
                  type: "uint256",
                  internalType: "uint256"
                }
              ]
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "globalComplianceEnabled",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "initialize",
          inputs: [
            {
              name: "_accessHub",
              type: "address",
              internalType: "address"
            },
            {
              name: "_feeConfig",
              type: "tuple",
              internalType: "struct IConfigHub.FeeConfig",
              components: [
                {
                  name: "mintFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "redeemFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "tradeFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "rentFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "managementFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "liquidationFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "maxMintFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "maxRedeemFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "maxTradeFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "maxRentFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "maxManagementFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "maxLiquidationFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "feeRecipient",
                  type: "address",
                  internalType: "address"
                }
              ]
            },
            {
              name: "_systemParams",
              type: "tuple",
              internalType: "struct IConfigHub.SystemParams",
              components: [
                {
                  name: "treasury",
                  type: "address",
                  internalType: "address"
                },
                {
                  name: "defaultPaymentToken",
                  type: "address",
                  internalType: "address"
                },
                {
                  name: "minPropertyValuation",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "maxPropertyValuation",
                  type: "uint256",
                  internalType: "uint256"
                }
              ]
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "isEmergencyValidatorCaller",
          inputs: [
            {
              name: "caller",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "proxiableUUID",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "reinitialize",
          inputs: [
            {
              name: "_globalComplianceEnabled",
              type: "bool",
              internalType: "bool"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "setEmergencyValidatorCaller",
          inputs: [
            {
              name: "caller",
              type: "address",
              internalType: "address"
            },
            {
              name: "allowed",
              type: "bool",
              internalType: "bool"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "setEmergencyWithdrawLimit",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            },
            {
              name: "singleLimit",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "dailyLimit",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "setFeeConfig",
          inputs: [
            {
              name: "_feeConfig",
              type: "tuple",
              internalType: "struct IConfigHub.FeeConfig",
              components: [
                {
                  name: "mintFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "redeemFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "tradeFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "rentFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "managementFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "liquidationFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "maxMintFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "maxRedeemFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "maxTradeFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "maxRentFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "maxManagementFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "maxLiquidationFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "feeRecipient",
                  type: "address",
                  internalType: "address"
                }
              ]
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "setGlobalComplianceEnabled",
          inputs: [
            {
              name: "enabled",
              type: "bool",
              internalType: "bool"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "setSystemParams",
          inputs: [
            {
              name: "_systemParams",
              type: "tuple",
              internalType: "struct IConfigHub.SystemParams",
              components: [
                {
                  name: "treasury",
                  type: "address",
                  internalType: "address"
                },
                {
                  name: "defaultPaymentToken",
                  type: "address",
                  internalType: "address"
                },
                {
                  name: "minPropertyValuation",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "maxPropertyValuation",
                  type: "uint256",
                  internalType: "uint256"
                }
              ]
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "upgradeToAndCall",
          inputs: [
            {
              name: "newImplementation",
              type: "address",
              internalType: "address"
            },
            {
              name: "data",
              type: "bytes",
              internalType: "bytes"
            }
          ],
          outputs: [],
          stateMutability: "payable"
        },
        {
          type: "function",
          name: "validateEmergencyWithdraw",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "validateEmergencyWithdrawByOperator",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "operator",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "event",
          name: "EmergencyLimitUpdated",
          inputs: [
            {
              name: "token",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "limit",
              type: "tuple",
              indexed: false,
              internalType: "struct IConfigHub.EmergencyLimit",
              components: [
                {
                  name: "singleLimit",
                  type: "uint128",
                  internalType: "uint128"
                },
                {
                  name: "dailyLimit",
                  type: "uint128",
                  internalType: "uint128"
                },
                {
                  name: "windowStart",
                  type: "uint40",
                  internalType: "uint40"
                },
                {
                  name: "spentInWindow",
                  type: "uint128",
                  internalType: "uint128"
                }
              ]
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "EmergencySpendingRecorded",
          inputs: [
            {
              name: "token",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "spentInWindow",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "windowStart",
              type: "uint40",
              indexed: false,
              internalType: "uint40"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "EmergencyValidatorCallerUpdated",
          inputs: [
            {
              name: "caller",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "allowed",
              type: "bool",
              indexed: true,
              internalType: "bool"
            },
            {
              name: "setter",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "FeeConfigUpdated",
          inputs: [
            {
              name: "newConfig",
              type: "tuple",
              indexed: false,
              internalType: "struct IConfigHub.FeeConfig",
              components: [
                {
                  name: "mintFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "redeemFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "tradeFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "rentFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "managementFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "liquidationFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "maxMintFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "maxRedeemFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "maxTradeFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "maxRentFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "maxManagementFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "maxLiquidationFeeBps",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "feeRecipient",
                  type: "address",
                  internalType: "address"
                }
              ]
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "GlobalComplianceStatusChanged",
          inputs: [
            {
              name: "enabled",
              type: "bool",
              indexed: true,
              internalType: "bool"
            },
            {
              name: "setter",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "Initialized",
          inputs: [
            {
              name: "version",
              type: "uint64",
              indexed: false,
              internalType: "uint64"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "SystemParamsUpdated",
          inputs: [
            {
              name: "newParams",
              type: "tuple",
              indexed: false,
              internalType: "struct IConfigHub.SystemParams",
              components: [
                {
                  name: "treasury",
                  type: "address",
                  internalType: "address"
                },
                {
                  name: "defaultPaymentToken",
                  type: "address",
                  internalType: "address"
                },
                {
                  name: "minPropertyValuation",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "maxPropertyValuation",
                  type: "uint256",
                  internalType: "uint256"
                }
              ]
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "Upgraded",
          inputs: [
            {
              name: "implementation",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "error",
          name: "AddressEmptyCode",
          inputs: [
            {
              name: "target",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ERC1967InvalidImplementation",
          inputs: [
            {
              name: "implementation",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ERC1967NonPayable",
          inputs: []
        },
        {
          type: "error",
          name: "ExceedsDailyLimit",
          inputs: [
            {
              name: "newSpent",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "dailyLimit",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "ExceedsSingleLimit",
          inputs: [
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "singleLimit",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "FailedInnerCall",
          inputs: []
        },
        {
          type: "error",
          name: "FeeTooHigh",
          inputs: [
            {
              name: "feeType",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "fee",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "maxFee",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "InvalidInitialization",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidLimitRatio",
          inputs: [
            {
              name: "singleLimit",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "dailyLimit",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "InvalidMaxValuation",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidMinValuation",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidOperator",
          inputs: []
        },
        {
          type: "error",
          name: "LimitOverflow",
          inputs: []
        },
        {
          type: "error",
          name: "MaxFeeTooHigh",
          inputs: [
            {
              name: "feeType",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "maxFee",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "cap",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "MissingRole",
          inputs: [
            {
              name: "role",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "caller",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "NotInitializing",
          inputs: []
        },
        {
          type: "error",
          name: "PaymentTokenRotationNotAllowed",
          inputs: [
            {
              name: "oldToken",
              type: "address",
              internalType: "address"
            },
            {
              name: "newToken",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UUPSUnauthorizedCallContext",
          inputs: []
        },
        {
          type: "error",
          name: "UUPSUnsupportedProxiableUUID",
          inputs: [
            {
              name: "slot",
              type: "bytes32",
              internalType: "bytes32"
            }
          ]
        },
        {
          type: "error",
          name: "UnauthorizedValidatorCaller",
          inputs: [
            {
              name: "caller",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ZeroAccessHub",
          inputs: []
        },
        {
          type: "error",
          name: "ZeroAmount",
          inputs: []
        },
        {
          type: "error",
          name: "ZeroCaller",
          inputs: []
        },
        {
          type: "error",
          name: "ZeroFeeRecipient",
          inputs: []
        },
        {
          type: "error",
          name: "ZeroLimit",
          inputs: []
        },
        {
          type: "error",
          name: "ZeroPaymentToken",
          inputs: []
        },
        {
          type: "error",
          name: "ZeroToken",
          inputs: []
        },
        {
          type: "error",
          name: "ZeroTreasury",
          inputs: []
        }
      ]
    };
  }
});

// src/abi/MockUSDC.json
var require_MockUSDC = __commonJS({
  "src/abi/MockUSDC.json"(exports2, module2) {
    module2.exports = {
      contractName: "MockUSDC",
      version: "0.0.0",
      exportedFrom: "8320706",
      exportedAt: "2026-05-15T06:54:24Z",
      abi: [
        {
          type: "constructor",
          inputs: [
            {
              name: "name",
              type: "string",
              internalType: "string"
            },
            {
              name: "symbol",
              type: "string",
              internalType: "string"
            },
            {
              name: "decimals_",
              type: "uint8",
              internalType: "uint8"
            },
            {
              name: "totalSupply",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "DOMAIN_SEPARATOR",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "allowance",
          inputs: [
            {
              name: "owner",
              type: "address",
              internalType: "address"
            },
            {
              name: "spender",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "approve",
          inputs: [
            {
              name: "spender",
              type: "address",
              internalType: "address"
            },
            {
              name: "value",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "balanceOf",
          inputs: [
            {
              name: "account",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "burn",
          inputs: [
            {
              name: "from",
              type: "address",
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "decimals",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint8",
              internalType: "uint8"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "eip712Domain",
          inputs: [],
          outputs: [
            {
              name: "fields",
              type: "bytes1",
              internalType: "bytes1"
            },
            {
              name: "name",
              type: "string",
              internalType: "string"
            },
            {
              name: "version",
              type: "string",
              internalType: "string"
            },
            {
              name: "chainId",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "verifyingContract",
              type: "address",
              internalType: "address"
            },
            {
              name: "salt",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "extensions",
              type: "uint256[]",
              internalType: "uint256[]"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "mint",
          inputs: [
            {
              name: "to",
              type: "address",
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "name",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "string",
              internalType: "string"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "nonces",
          inputs: [
            {
              name: "owner",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "permit",
          inputs: [
            {
              name: "owner",
              type: "address",
              internalType: "address"
            },
            {
              name: "spender",
              type: "address",
              internalType: "address"
            },
            {
              name: "value",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "deadline",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "v",
              type: "uint8",
              internalType: "uint8"
            },
            {
              name: "r",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "s",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "symbol",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "string",
              internalType: "string"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "totalSupply",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "transfer",
          inputs: [
            {
              name: "to",
              type: "address",
              internalType: "address"
            },
            {
              name: "value",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "transferFrom",
          inputs: [
            {
              name: "from",
              type: "address",
              internalType: "address"
            },
            {
              name: "to",
              type: "address",
              internalType: "address"
            },
            {
              name: "value",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "nonpayable"
        },
        {
          type: "event",
          name: "Approval",
          inputs: [
            {
              name: "owner",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "spender",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "value",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "EIP712DomainChanged",
          inputs: [],
          anonymous: false
        },
        {
          type: "event",
          name: "Transfer",
          inputs: [
            {
              name: "from",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "to",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "value",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "error",
          name: "ECDSAInvalidSignature",
          inputs: []
        },
        {
          type: "error",
          name: "ECDSAInvalidSignatureLength",
          inputs: [
            {
              name: "length",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "ECDSAInvalidSignatureS",
          inputs: [
            {
              name: "s",
              type: "bytes32",
              internalType: "bytes32"
            }
          ]
        },
        {
          type: "error",
          name: "ERC20InsufficientAllowance",
          inputs: [
            {
              name: "spender",
              type: "address",
              internalType: "address"
            },
            {
              name: "allowance",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "needed",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "ERC20InsufficientBalance",
          inputs: [
            {
              name: "sender",
              type: "address",
              internalType: "address"
            },
            {
              name: "balance",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "needed",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "ERC20InvalidApprover",
          inputs: [
            {
              name: "approver",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ERC20InvalidReceiver",
          inputs: [
            {
              name: "receiver",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ERC20InvalidSender",
          inputs: [
            {
              name: "sender",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ERC20InvalidSpender",
          inputs: [
            {
              name: "spender",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ERC2612ExpiredSignature",
          inputs: [
            {
              name: "deadline",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "ERC2612InvalidSigner",
          inputs: [
            {
              name: "signer",
              type: "address",
              internalType: "address"
            },
            {
              name: "owner",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "InvalidAccountNonce",
          inputs: [
            {
              name: "account",
              type: "address",
              internalType: "address"
            },
            {
              name: "currentNonce",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "InvalidShortString",
          inputs: []
        },
        {
          type: "error",
          name: "StringTooLong",
          inputs: [
            {
              name: "str",
              type: "string",
              internalType: "string"
            }
          ]
        }
      ]
    };
  }
});

// src/abi/MockUSDT.json
var require_MockUSDT = __commonJS({
  "src/abi/MockUSDT.json"(exports2, module2) {
    module2.exports = {
      contractName: "MockUSDT",
      version: "0.0.0",
      exportedFrom: "8320706",
      exportedAt: "2026-05-15T06:54:24Z",
      abi: [
        {
          type: "constructor",
          inputs: [
            {
              name: "initialOwner",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "allowance",
          inputs: [
            {
              name: "owner",
              type: "address",
              internalType: "address"
            },
            {
              name: "spender",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "approve",
          inputs: [
            {
              name: "spender",
              type: "address",
              internalType: "address"
            },
            {
              name: "value",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "balanceOf",
          inputs: [
            {
              name: "account",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "burn",
          inputs: [
            {
              name: "from",
              type: "address",
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "decimals",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint8",
              internalType: "uint8"
            }
          ],
          stateMutability: "pure"
        },
        {
          type: "function",
          name: "mint",
          inputs: [
            {
              name: "to",
              type: "address",
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "name",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "string",
              internalType: "string"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "owner",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "renounceOwnership",
          inputs: [],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "symbol",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "string",
              internalType: "string"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "totalSupply",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "transfer",
          inputs: [
            {
              name: "to",
              type: "address",
              internalType: "address"
            },
            {
              name: "value",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "transferFrom",
          inputs: [
            {
              name: "from",
              type: "address",
              internalType: "address"
            },
            {
              name: "to",
              type: "address",
              internalType: "address"
            },
            {
              name: "value",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "transferOwnership",
          inputs: [
            {
              name: "newOwner",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "event",
          name: "Approval",
          inputs: [
            {
              name: "owner",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "spender",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "value",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "OwnershipTransferred",
          inputs: [
            {
              name: "previousOwner",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "newOwner",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "Transfer",
          inputs: [
            {
              name: "from",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "to",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "value",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "error",
          name: "ERC20InsufficientAllowance",
          inputs: [
            {
              name: "spender",
              type: "address",
              internalType: "address"
            },
            {
              name: "allowance",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "needed",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "ERC20InsufficientBalance",
          inputs: [
            {
              name: "sender",
              type: "address",
              internalType: "address"
            },
            {
              name: "balance",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "needed",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "ERC20InvalidApprover",
          inputs: [
            {
              name: "approver",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ERC20InvalidReceiver",
          inputs: [
            {
              name: "receiver",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ERC20InvalidSender",
          inputs: [
            {
              name: "sender",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ERC20InvalidSpender",
          inputs: [
            {
              name: "spender",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "OwnableInvalidOwner",
          inputs: [
            {
              name: "owner",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "OwnableUnauthorizedAccount",
          inputs: [
            {
              name: "account",
              type: "address",
              internalType: "address"
            }
          ]
        }
      ]
    };
  }
});

// src/abi/PropertyToken.json
var require_PropertyToken = __commonJS({
  "src/abi/PropertyToken.json"(exports2, module2) {
    module2.exports = {
      contractName: "PropertyToken",
      version: "0.0.0",
      exportedFrom: "8320706",
      exportedAt: "2026-05-15T06:54:24Z",
      abi: [
        {
          type: "constructor",
          inputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "DEFAULT_ADMIN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "DOMAIN_SEPARATOR",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "STATUS_AUCTIONING",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "STATUS_AUCTION_SUCCESS",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "UPGRADE_INTERFACE_VERSION",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "string",
              internalType: "string"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "accessHub",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "allowance",
          inputs: [
            {
              name: "owner",
              type: "address",
              internalType: "address"
            },
            {
              name: "spender",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "approve",
          inputs: [
            {
              name: "spender",
              type: "address",
              internalType: "address"
            },
            {
              name: "value",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "assetType",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint8",
              internalType: "uint8"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "balanceOf",
          inputs: [
            {
              name: "account",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "burn",
          inputs: [
            {
              name: "account",
              type: "address",
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "calculatePaymentAmount",
          inputs: [
            {
              name: "tokenAmount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "paymentToken",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "complianceEnabled",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "complianceRegistry",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "contract IComplianceRegistry"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "configHub",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "decimals",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint8",
              internalType: "uint8"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "defaultPaymentToken",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "eip712Domain",
          inputs: [],
          outputs: [
            {
              name: "fields",
              type: "bytes1",
              internalType: "bytes1"
            },
            {
              name: "name",
              type: "string",
              internalType: "string"
            },
            {
              name: "version",
              type: "string",
              internalType: "string"
            },
            {
              name: "chainId",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "verifyingContract",
              type: "address",
              internalType: "address"
            },
            {
              name: "salt",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "extensions",
              type: "uint256[]",
              internalType: "uint256[]"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "factory",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "factoryTransfer",
          inputs: [
            {
              name: "to",
              type: "address",
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "getInitialTotalSupply",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getPropertyInfo",
          inputs: [],
          outputs: [
            {
              name: "serverId",
              type: "string",
              internalType: "string"
            },
            {
              name: "issuePrice",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "propertyCode",
              type: "string",
              internalType: "string"
            },
            {
              name: "propertyOwner",
              type: "address",
              internalType: "address"
            },
            {
              name: "totalSupply",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getPropertyStatus",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getRoleAdmin",
          inputs: [
            {
              name: "role",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "grantRole",
          inputs: [
            {
              name: "role",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "account",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "hasRole",
          inputs: [
            {
              name: "role",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "account",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "initialTotalSupply",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "initialize",
          inputs: [
            {
              name: "name",
              type: "string",
              internalType: "string"
            },
            {
              name: "symbol",
              type: "string",
              internalType: "string"
            },
            {
              name: "propertyOwner",
              type: "address",
              internalType: "address"
            },
            {
              name: "serverId",
              type: "string",
              internalType: "string"
            },
            {
              name: "issuePrice",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "propertyCode",
              type: "string",
              internalType: "string"
            },
            {
              name: "factory",
              type: "address",
              internalType: "address"
            },
            {
              name: "userRegistry",
              type: "address",
              internalType: "address"
            },
            {
              name: "accessHub",
              type: "address",
              internalType: "address"
            },
            {
              name: "configHub",
              type: "address",
              internalType: "address"
            },
            {
              name: "tokenSupply",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "assetType",
              type: "uint8",
              internalType: "uint8"
            },
            {
              name: "redemptionContract",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "initializeV2ReleaseCounter",
          inputs: [
            {
              name: "historicalReleased",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "issuePrice",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "name",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "string",
              internalType: "string"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "nonces",
          inputs: [
            {
              name: "owner",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "paused",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "permit",
          inputs: [
            {
              name: "owner",
              type: "address",
              internalType: "address"
            },
            {
              name: "spender",
              type: "address",
              internalType: "address"
            },
            {
              name: "value",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "deadline",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "v",
              type: "uint8",
              internalType: "uint8"
            },
            {
              name: "r",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "s",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "propertyCode",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "string",
              internalType: "string"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "propertyOwner",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "propertyStatus",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "proxiableUUID",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "purchaseEnabled",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "purchaseTokens",
          inputs: [
            {
              name: "tokenAmount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "paymentToken",
              type: "address",
              internalType: "address"
            },
            {
              name: "deadline",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "v",
              type: "uint8",
              internalType: "uint8"
            },
            {
              name: "r",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "s",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "purchaseTokensWithApproval",
          inputs: [
            {
              name: "tokenAmount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "paymentToken",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "redemptionContract",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "releaseCounterMigrationCompleted",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "renounceRole",
          inputs: [
            {
              name: "role",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "callerConfirmation",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "revokeRole",
          inputs: [
            {
              name: "role",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "account",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "serverId",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "string",
              internalType: "string"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "setComplianceEnabled",
          inputs: [
            {
              name: "enabled",
              type: "bool",
              internalType: "bool"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "setComplianceRegistry",
          inputs: [
            {
              name: "complianceRegistry",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "setPropertyStatus",
          inputs: [
            {
              name: "newStatus",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "setRedemptionContract",
          inputs: [
            {
              name: "newRedemptionContract",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "setUpgradeTimelock",
          inputs: [
            {
              name: "newTimelock",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "supportsInterface",
          inputs: [
            {
              name: "interfaceId",
              type: "bytes4",
              internalType: "bytes4"
            }
          ],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "symbol",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "string",
              internalType: "string"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "totalFactoryReleasedTokens",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "totalPropertyOwnerRevenue",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "totalSoldTokens",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "totalSupply",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "totalTreasuryRevenue",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "transfer",
          inputs: [
            {
              name: "to",
              type: "address",
              internalType: "address"
            },
            {
              name: "value",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "transferFrom",
          inputs: [
            {
              name: "from",
              type: "address",
              internalType: "address"
            },
            {
              name: "to",
              type: "address",
              internalType: "address"
            },
            {
              name: "value",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "treasuryAddress",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "updatePurchaseStatus",
          inputs: [
            {
              name: "enabled",
              type: "bool",
              internalType: "bool"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "upgradeTimelock",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "upgradeToAndCall",
          inputs: [
            {
              name: "newImplementation",
              type: "address",
              internalType: "address"
            },
            {
              name: "data",
              type: "bytes",
              internalType: "bytes"
            }
          ],
          outputs: [],
          stateMutability: "payable"
        },
        {
          type: "function",
          name: "userRegistry",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "event",
          name: "Approval",
          inputs: [
            {
              name: "owner",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "spender",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "value",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "ComplianceBypassed",
          inputs: [
            {
              name: "assetId",
              type: "bytes32",
              indexed: true,
              internalType: "bytes32"
            },
            {
              name: "user",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "reason",
              type: "bytes32",
              indexed: false,
              internalType: "bytes32"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "ComplianceEnabledSet",
          inputs: [
            {
              name: "enabled",
              type: "bool",
              indexed: false,
              internalType: "bool"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "ComplianceRegistrySet",
          inputs: [
            {
              name: "complianceRegistry",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "EIP712DomainChanged",
          inputs: [],
          anonymous: false
        },
        {
          type: "event",
          name: "Initialized",
          inputs: [
            {
              name: "version",
              type: "uint64",
              indexed: false,
              internalType: "uint64"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "Paused",
          inputs: [
            {
              name: "account",
              type: "address",
              indexed: false,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "PropertyStatusUpdated",
          inputs: [
            {
              name: "oldStatus",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "newStatus",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "updater",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "PurchaseEnabledChanged",
          inputs: [
            {
              name: "enabled",
              type: "bool",
              indexed: false,
              internalType: "bool"
            },
            {
              name: "changer",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "RedemptionContractUpdated",
          inputs: [
            {
              name: "oldRedemptionContract",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "newRedemptionContract",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "updater",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "RoleAdminChanged",
          inputs: [
            {
              name: "role",
              type: "bytes32",
              indexed: true,
              internalType: "bytes32"
            },
            {
              name: "previousAdminRole",
              type: "bytes32",
              indexed: true,
              internalType: "bytes32"
            },
            {
              name: "newAdminRole",
              type: "bytes32",
              indexed: true,
              internalType: "bytes32"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "RoleGranted",
          inputs: [
            {
              name: "role",
              type: "bytes32",
              indexed: true,
              internalType: "bytes32"
            },
            {
              name: "account",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "sender",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "RoleRevoked",
          inputs: [
            {
              name: "role",
              type: "bytes32",
              indexed: true,
              internalType: "bytes32"
            },
            {
              name: "account",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "sender",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "TokensBurned",
          inputs: [
            {
              name: "from",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "burner",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "TokensPurchased",
          inputs: [
            {
              name: "buyer",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "tokenAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "paymentAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "paymentToken",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "treasuryAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "propertyOwnerAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "Transfer",
          inputs: [
            {
              name: "from",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "to",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "value",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "Unpaused",
          inputs: [
            {
              name: "account",
              type: "address",
              indexed: false,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "UpgradeTimelockUpdated",
          inputs: [
            {
              name: "previousTimelock",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "newTimelock",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "Upgraded",
          inputs: [
            {
              name: "implementation",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "error",
          name: "AccessControlBadConfirmation",
          inputs: []
        },
        {
          type: "error",
          name: "AccessControlUnauthorizedAccount",
          inputs: [
            {
              name: "account",
              type: "address",
              internalType: "address"
            },
            {
              name: "neededRole",
              type: "bytes32",
              internalType: "bytes32"
            }
          ]
        },
        {
          type: "error",
          name: "ActualTransferAmountMismatch",
          inputs: []
        },
        {
          type: "error",
          name: "AddressEmptyCode",
          inputs: [
            {
              name: "target",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "AddressInsufficientBalance",
          inputs: [
            {
              name: "account",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "AmountMustBeGreaterThanZero",
          inputs: []
        },
        {
          type: "error",
          name: "BurnFromZeroAddress",
          inputs: []
        },
        {
          type: "error",
          name: "ComplianceCheckFailed",
          inputs: [
            {
              name: "reason",
              type: "bytes32",
              internalType: "bytes32"
            }
          ]
        },
        {
          type: "error",
          name: "ECDSAInvalidSignature",
          inputs: []
        },
        {
          type: "error",
          name: "ECDSAInvalidSignatureLength",
          inputs: [
            {
              name: "length",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "ECDSAInvalidSignatureS",
          inputs: [
            {
              name: "s",
              type: "bytes32",
              internalType: "bytes32"
            }
          ]
        },
        {
          type: "error",
          name: "ERC1967InvalidImplementation",
          inputs: [
            {
              name: "implementation",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ERC1967NonPayable",
          inputs: []
        },
        {
          type: "error",
          name: "ERC20InsufficientAllowance",
          inputs: [
            {
              name: "spender",
              type: "address",
              internalType: "address"
            },
            {
              name: "allowance",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "needed",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "ERC20InsufficientBalance",
          inputs: [
            {
              name: "sender",
              type: "address",
              internalType: "address"
            },
            {
              name: "balance",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "needed",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "ERC20InvalidApprover",
          inputs: [
            {
              name: "approver",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ERC20InvalidReceiver",
          inputs: [
            {
              name: "receiver",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ERC20InvalidSender",
          inputs: [
            {
              name: "sender",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ERC20InvalidSpender",
          inputs: [
            {
              name: "spender",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ERC2612ExpiredSignature",
          inputs: [
            {
              name: "deadline",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "ERC2612InvalidSigner",
          inputs: [
            {
              name: "signer",
              type: "address",
              internalType: "address"
            },
            {
              name: "owner",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "EmptyName",
          inputs: []
        },
        {
          type: "error",
          name: "EmptyPropertyCode",
          inputs: []
        },
        {
          type: "error",
          name: "EmptyServerId",
          inputs: []
        },
        {
          type: "error",
          name: "EmptySymbol",
          inputs: []
        },
        {
          type: "error",
          name: "EnforcedPause",
          inputs: []
        },
        {
          type: "error",
          name: "ExpectedPause",
          inputs: []
        },
        {
          type: "error",
          name: "FactoryReleaseExceedsSoldQuota",
          inputs: [
            {
              name: "requested",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "remainingQuota",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "FailedInnerCall",
          inputs: []
        },
        {
          type: "error",
          name: "HistoricalReleaseExceedsSoldTokens",
          inputs: [
            {
              name: "historicalReleased",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "totalSold",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "InsufficientBalance",
          inputs: [
            {
              name: "account",
              type: "address",
              internalType: "address"
            },
            {
              name: "balance",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "InsufficientContractBalance",
          inputs: [
            {
              name: "available",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "requested",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "InsufficientPaymentTokenAllowance",
          inputs: []
        },
        {
          type: "error",
          name: "InsufficientPaymentTokenBalance",
          inputs: []
        },
        {
          type: "error",
          name: "InsufficientTokensAvailable",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidAccountNonce",
          inputs: [
            {
              name: "account",
              type: "address",
              internalType: "address"
            },
            {
              name: "currentNonce",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "InvalidImplementation",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidInitialization",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidRedemptionContract",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidStatusValue",
          inputs: [
            {
              name: "provided",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "InvalidTreasuryAddress",
          inputs: []
        },
        {
          type: "error",
          name: "KYCNotApproved",
          inputs: []
        },
        {
          type: "error",
          name: "MathOverflowedMulDiv",
          inputs: []
        },
        {
          type: "error",
          name: "NotComplianceAdmin",
          inputs: []
        },
        {
          type: "error",
          name: "NotInitializing",
          inputs: []
        },
        {
          type: "error",
          name: "OnlyFactoryCanCall",
          inputs: []
        },
        {
          type: "error",
          name: "OnlyRedemptionContractCanCall",
          inputs: []
        },
        {
          type: "error",
          name: "PaymentAmountMustBeGreaterThanZero",
          inputs: []
        },
        {
          type: "error",
          name: "PaymentAmountTooSmall",
          inputs: [
            {
              name: "payment",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "minPayment",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "PurchaseDisabledForPropertyStatus",
          inputs: [
            {
              name: "status",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "PurchaseNotEnabled",
          inputs: []
        },
        {
          type: "error",
          name: "ReentrancyGuardReentrantCall",
          inputs: []
        },
        {
          type: "error",
          name: "ReleaseCounterMigrationAlreadyCompleted",
          inputs: []
        },
        {
          type: "error",
          name: "ReleaseCounterMigrationRequired",
          inputs: []
        },
        {
          type: "error",
          name: "SafeERC20FailedDecreaseAllowance",
          inputs: [
            {
              name: "spender",
              type: "address",
              internalType: "address"
            },
            {
              name: "currentAllowance",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "requestedDecrease",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "SafeERC20FailedOperation",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "TimelockNotSet",
          inputs: []
        },
        {
          type: "error",
          name: "TimelockZeroAddress",
          inputs: []
        },
        {
          type: "error",
          name: "TreasuryDepositFailed",
          inputs: []
        },
        {
          type: "error",
          name: "UUPSUnauthorizedCallContext",
          inputs: []
        },
        {
          type: "error",
          name: "UUPSUnsupportedProxiableUUID",
          inputs: [
            {
              name: "slot",
              type: "bytes32",
              internalType: "bytes32"
            }
          ]
        },
        {
          type: "error",
          name: "UnauthorizedTimelock",
          inputs: [
            {
              name: "caller",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UnsupportedPaymentToken",
          inputs: [
            {
              name: "provided",
              type: "address",
              internalType: "address"
            },
            {
              name: "expected",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockCodehashMismatch",
          inputs: [
            {
              name: "candidate",
              type: "address",
              internalType: "address"
            },
            {
              name: "actual",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "expected",
              type: "bytes32",
              internalType: "bytes32"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockDelayOutOfRange",
          inputs: [
            {
              name: "providedDelay",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "minAllowed",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "maxAllowed",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockDelayReadFailed",
          inputs: [
            {
              name: "timelock",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockMustBeContract",
          inputs: [
            {
              name: "candidate",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockNotStandard",
          inputs: [
            {
              name: "timelock",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ZeroAccessHub",
          inputs: []
        },
        {
          type: "error",
          name: "ZeroConfigHub",
          inputs: []
        },
        {
          type: "error",
          name: "ZeroDefaultPaymentToken",
          inputs: []
        },
        {
          type: "error",
          name: "ZeroFactory",
          inputs: []
        },
        {
          type: "error",
          name: "ZeroIssuePrice",
          inputs: []
        },
        {
          type: "error",
          name: "ZeroPropertyOwner",
          inputs: []
        },
        {
          type: "error",
          name: "ZeroTokenSupply",
          inputs: []
        },
        {
          type: "error",
          name: "ZeroTreasuryAddress",
          inputs: []
        },
        {
          type: "error",
          name: "ZeroUserRegistry",
          inputs: []
        }
      ]
    };
  }
});

// src/abi/PropertyTokenFactory.json
var require_PropertyTokenFactory = __commonJS({
  "src/abi/PropertyTokenFactory.json"(exports2, module2) {
    module2.exports = {
      contractName: "PropertyTokenFactory",
      version: "0.0.0",
      exportedFrom: "8320706",
      exportedAt: "2026-05-15T06:54:24Z",
      abi: [
        {
          type: "constructor",
          inputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "COMPLIANCE_OFFICER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "DEFAULT_ADMIN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "EMERGENCY_WITHDRAWER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "GOVERNANCE_ADMIN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "LOCKED_PERCENTAGE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "OPERATIONS_MANAGER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "OPERATOR_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "PAUSE_GUARDIAN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "RENT_ADMIN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "SYSTEM_CONFIG_MANAGER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "UPGRADER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "UPGRADE_INTERFACE_VERSION",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "string",
              internalType: "string"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "accessHub",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "activateProperty",
          inputs: [
            {
              name: "serverId",
              type: "string",
              internalType: "string"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "backfillUsedServerIds",
          inputs: [
            {
              name: "serverIds",
              type: "string[]",
              internalType: "string[]"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "configHub",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "createPropertyToken",
          inputs: [
            {
              name: "name",
              type: "string",
              internalType: "string"
            },
            {
              name: "symbol",
              type: "string",
              internalType: "string"
            },
            {
              name: "valuation",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "tokenSupply",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "ipfsHash",
              type: "string",
              internalType: "string"
            },
            {
              name: "location",
              type: "tuple",
              internalType: "struct IPropertyTokenFactory.PropertyLocation",
              components: [
                {
                  name: "countryCode",
                  type: "string",
                  internalType: "string"
                },
                {
                  name: "cityCode",
                  type: "string",
                  internalType: "string"
                },
                {
                  name: "propertyType",
                  type: "string",
                  internalType: "string"
                }
              ]
            },
            {
              name: "serverId",
              type: "string",
              internalType: "string"
            },
            {
              name: "propertyOwner",
              type: "address",
              internalType: "address"
            },
            {
              name: "assetType",
              type: "uint8",
              internalType: "uint8"
            }
          ],
          outputs: [
            {
              name: "tokenAddress",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "getDefaultPaymentToken",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getPropertyInfo",
          inputs: [
            {
              name: "serverId",
              type: "string",
              internalType: "string"
            }
          ],
          outputs: [
            {
              name: "",
              type: "tuple",
              internalType: "struct IPropertyTokenFactory.PropertyInfo",
              components: [
                {
                  name: "serverId",
                  type: "string",
                  internalType: "string"
                },
                {
                  name: "tokenAddress",
                  type: "address",
                  internalType: "address"
                },
                {
                  name: "propertyOwner",
                  type: "address",
                  internalType: "address"
                },
                {
                  name: "propertyValuation",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "issuePrice",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "propertyCode",
                  type: "string",
                  internalType: "string"
                },
                {
                  name: "ipfsHash",
                  type: "string",
                  internalType: "string"
                },
                {
                  name: "countryCode",
                  type: "string",
                  internalType: "string"
                },
                {
                  name: "status",
                  type: "uint8",
                  internalType: "enum IPropertyTokenFactory.PropertyStatus"
                },
                {
                  name: "createdAt",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "updatedAt",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "assetType",
                  type: "uint8",
                  internalType: "uint8"
                }
              ]
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getTotalProperties",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "initialize",
          inputs: [
            {
              name: "_userRegistry",
              type: "address",
              internalType: "address"
            },
            {
              name: "_accessHub",
              type: "address",
              internalType: "address"
            },
            {
              name: "_configHub",
              type: "address",
              internalType: "address"
            },
            {
              name: "_redemptionContract",
              type: "address",
              internalType: "address"
            },
            {
              name: "_propertyTokenImplementation",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "initializeTokenReleaseCounterBatch",
          inputs: [
            {
              name: "tokenAddresses",
              type: "address[]",
              internalType: "address[]"
            },
            {
              name: "historicalReleased",
              type: "uint256[]",
              internalType: "uint256[]"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "markServerIdBackfillCompleted",
          inputs: [],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "pauseProperty",
          inputs: [
            {
              name: "serverId",
              type: "string",
              internalType: "string"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "properties",
          inputs: [
            {
              name: "serverId",
              type: "string",
              internalType: "string"
            }
          ],
          outputs: [
            {
              name: "",
              type: "tuple",
              internalType: "struct IPropertyTokenFactory.PropertyInfo",
              components: [
                {
                  name: "serverId",
                  type: "string",
                  internalType: "string"
                },
                {
                  name: "tokenAddress",
                  type: "address",
                  internalType: "address"
                },
                {
                  name: "propertyOwner",
                  type: "address",
                  internalType: "address"
                },
                {
                  name: "propertyValuation",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "issuePrice",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "propertyCode",
                  type: "string",
                  internalType: "string"
                },
                {
                  name: "ipfsHash",
                  type: "string",
                  internalType: "string"
                },
                {
                  name: "countryCode",
                  type: "string",
                  internalType: "string"
                },
                {
                  name: "status",
                  type: "uint8",
                  internalType: "enum IPropertyTokenFactory.PropertyStatus"
                },
                {
                  name: "createdAt",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "updatedAt",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "assetType",
                  type: "uint8",
                  internalType: "uint8"
                }
              ]
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "propertyTokenImplementation",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "proxiableUUID",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "redemptionContract",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "redemptionContractUpdated",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "refreshTreasuryCache",
          inputs: [],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "releasedTokenAmounts",
          inputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "rwaExchange",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "serverIdBackfillCompleted",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "setRWAExchange",
          inputs: [
            {
              name: "_rwaExchange",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "setUpgradeTimelock",
          inputs: [
            {
              name: "newTimelock",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "syncPropertyTokenRedemptionContractBatch",
          inputs: [
            {
              name: "tokenAddresses",
              type: "address[]",
              internalType: "address[]"
            },
            {
              name: "expectedOldRedemptionContract",
              type: "address",
              internalType: "address"
            },
            {
              name: "newRedemptionContract",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "syncTokenRedemptionContract",
          inputs: [
            {
              name: "tokenAddress",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "totalProperties",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "treasuryAddress",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "updatePropertyStatus",
          inputs: [
            {
              name: "serverId",
              type: "string",
              internalType: "string"
            },
            {
              name: "newStatus",
              type: "uint8",
              internalType: "enum IPropertyTokenFactory.PropertyStatus"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "updatePropertyTokenImplementation",
          inputs: [
            {
              name: "newImplementation",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "updateRedemptionContract",
          inputs: [
            {
              name: "newRedemptionContract",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "upgradePropertyToken",
          inputs: [
            {
              name: "tokenAddress",
              type: "address",
              internalType: "address"
            },
            {
              name: "newImplementation",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "upgradeTimelock",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "upgradeToAndCall",
          inputs: [
            {
              name: "newImplementation",
              type: "address",
              internalType: "address"
            },
            {
              name: "data",
              type: "bytes",
              internalType: "bytes"
            }
          ],
          outputs: [],
          stateMutability: "payable"
        },
        {
          type: "function",
          name: "usedPropertyCodes",
          inputs: [
            {
              name: "propertyCode",
              type: "string",
              internalType: "string"
            }
          ],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "usedServerIds",
          inputs: [
            {
              name: "",
              type: "string",
              internalType: "string"
            }
          ],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "userRegistry",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "version",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "string",
              internalType: "string"
            }
          ],
          stateMutability: "pure"
        },
        {
          type: "function",
          name: "withdrawERC20ToUser",
          inputs: [
            {
              name: "tokenAddress",
              type: "address",
              internalType: "address"
            },
            {
              name: "to",
              type: "address",
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "event",
          name: "ContractUpgraded",
          inputs: [
            {
              name: "newImplementation",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "ERC20Withdrawn",
          inputs: [
            {
              name: "tokenAddress",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "to",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "operator",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "Initialized",
          inputs: [
            {
              name: "version",
              type: "uint64",
              indexed: false,
              internalType: "uint64"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "PropertyStatusUpdated",
          inputs: [
            {
              name: "serverId",
              type: "string",
              indexed: true,
              internalType: "string"
            },
            {
              name: "oldStatus",
              type: "uint8",
              indexed: false,
              internalType: "enum IPropertyTokenFactory.PropertyStatus"
            },
            {
              name: "newStatus",
              type: "uint8",
              indexed: false,
              internalType: "enum IPropertyTokenFactory.PropertyStatus"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "PropertyTokenCreated",
          inputs: [
            {
              name: "serverId",
              type: "string",
              indexed: true,
              internalType: "string"
            },
            {
              name: "tokenAddress",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "owner",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "propertyCode",
              type: "string",
              indexed: false,
              internalType: "string"
            },
            {
              name: "valuation",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "tokenSupply",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "PropertyTokenImplementationUpdated",
          inputs: [
            {
              name: "oldImplementation",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "newImplementation",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "operator",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "PropertyTokenPaymentUpdated",
          inputs: [
            {
              name: "tokenAddress",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "paymentToken",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "operator",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "PropertyTokenRedemptionContractSynced",
          inputs: [
            {
              name: "tokenAddress",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "oldRedemptionContract",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "newRedemptionContract",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "operator",
              type: "address",
              indexed: false,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "RWAExchangeUpdated",
          inputs: [
            {
              name: "oldExchange",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "newExchange",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "operator",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "RedemptionContractUpdated",
          inputs: [
            {
              name: "oldRedemptionContract",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "newRedemptionContract",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "TreasuryCacheRefreshed",
          inputs: [
            {
              name: "oldTreasury",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "newTreasury",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "caller",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "UpgradeTimelockUpdated",
          inputs: [
            {
              name: "previousTimelock",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "newTimelock",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "Upgraded",
          inputs: [
            {
              name: "implementation",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "error",
          name: "AddressEmptyCode",
          inputs: [
            {
              name: "target",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ArrayLengthMismatch",
          inputs: [
            {
              name: "left",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "right",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "ConfigHubUnavailable",
          inputs: []
        },
        {
          type: "error",
          name: "ConfigHubUnchanged",
          inputs: []
        },
        {
          type: "error",
          name: "ERC1967InvalidImplementation",
          inputs: [
            {
              name: "implementation",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ERC1967NonPayable",
          inputs: []
        },
        {
          type: "error",
          name: "EmptyInput",
          inputs: [
            {
              name: "field",
              type: "string",
              internalType: "string"
            }
          ]
        },
        {
          type: "error",
          name: "FailedInnerCall",
          inputs: []
        },
        {
          type: "error",
          name: "InputTooLong",
          inputs: [
            {
              name: "field",
              type: "string",
              internalType: "string"
            },
            {
              name: "maxLength",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "InvalidAmount",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidCityCode",
          inputs: [
            {
              name: "code",
              type: "string",
              internalType: "string"
            }
          ]
        },
        {
          type: "error",
          name: "InvalidConfigHub",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidCountryCode",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidCountryCode",
          inputs: [
            {
              name: "code",
              type: "string",
              internalType: "string"
            }
          ]
        },
        {
          type: "error",
          name: "InvalidInitialization",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidName",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidPropertyType",
          inputs: [
            {
              name: "code",
              type: "string",
              internalType: "string"
            }
          ]
        },
        {
          type: "error",
          name: "InvalidRecipientAddress",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidRedemptionContract",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidServerIdLength",
          inputs: [
            {
              name: "actual",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "expected",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "InvalidStatusTransition",
          inputs: [
            {
              name: "from",
              type: "uint8",
              internalType: "enum IPropertyTokenFactory.PropertyStatus"
            },
            {
              name: "to",
              type: "uint8",
              internalType: "enum IPropertyTokenFactory.PropertyStatus"
            }
          ]
        },
        {
          type: "error",
          name: "InvalidSymbol",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidTokenAddress",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidTreasuryAddress",
          inputs: []
        },
        {
          type: "error",
          name: "MathOverflowedMulDiv",
          inputs: []
        },
        {
          type: "error",
          name: "MissingRole",
          inputs: [
            {
              name: "role",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "caller",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "NotInitializing",
          inputs: []
        },
        {
          type: "error",
          name: "PaymentTokenDecimalsQueryFailed",
          inputs: [
            {
              name: "paymentToken",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "PropertyCodeAlreadyUsed",
          inputs: [
            {
              name: "propertyCode",
              type: "string",
              internalType: "string"
            }
          ]
        },
        {
          type: "error",
          name: "PropertyNotFound",
          inputs: [
            {
              name: "serverId",
              type: "string",
              internalType: "string"
            }
          ]
        },
        {
          type: "error",
          name: "PropertyTokenImplementationUnchanged",
          inputs: []
        },
        {
          type: "error",
          name: "ReentrancyGuardReentrantCall",
          inputs: []
        },
        {
          type: "error",
          name: "ReleaseExceedsSoldQuota",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            },
            {
              name: "requested",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "remainingQuota",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "ServerIdAlreadyUsed",
          inputs: [
            {
              name: "serverId",
              type: "string",
              internalType: "string"
            }
          ]
        },
        {
          type: "error",
          name: "ServerIdBackfillAlreadyCompleted",
          inputs: []
        },
        {
          type: "error",
          name: "ServerIdMustBe10Characters",
          inputs: []
        },
        {
          type: "error",
          name: "TimelockNotSet",
          inputs: []
        },
        {
          type: "error",
          name: "TimelockZeroAddress",
          inputs: []
        },
        {
          type: "error",
          name: "TokenFactoryMismatch",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            },
            {
              name: "expectedFactory",
              type: "address",
              internalType: "address"
            },
            {
              name: "actualFactory",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "TokenReleaseBlockedByPropertyStatus",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            },
            {
              name: "status",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "TokenSupplyTooLarge",
          inputs: [
            {
              name: "tokenSupply",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "maxSupply",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "TokenSupplyZero",
          inputs: []
        },
        {
          type: "error",
          name: "TreasuryUnchanged",
          inputs: []
        },
        {
          type: "error",
          name: "UUPSUnauthorizedCallContext",
          inputs: []
        },
        {
          type: "error",
          name: "UUPSUnsupportedProxiableUUID",
          inputs: [
            {
              name: "slot",
              type: "bytes32",
              internalType: "bytes32"
            }
          ]
        },
        {
          type: "error",
          name: "UnauthorizedTimelock",
          inputs: [
            {
              name: "caller",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UnauthorizedUpgrade",
          inputs: []
        },
        {
          type: "error",
          name: "UnexpectedRedemptionContract",
          inputs: [
            {
              name: "tokenAddress",
              type: "address",
              internalType: "address"
            },
            {
              name: "expectedContract",
              type: "address",
              internalType: "address"
            },
            {
              name: "actualContract",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UnsupportedPaymentTokenDecimals",
          inputs: [
            {
              name: "paymentToken",
              type: "address",
              internalType: "address"
            },
            {
              name: "provided",
              type: "uint8",
              internalType: "uint8"
            },
            {
              name: "maxSupported",
              type: "uint8",
              internalType: "uint8"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeFailed",
          inputs: []
        },
        {
          type: "error",
          name: "UpgradeTimelockCodehashMismatch",
          inputs: [
            {
              name: "candidate",
              type: "address",
              internalType: "address"
            },
            {
              name: "actual",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "expected",
              type: "bytes32",
              internalType: "bytes32"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockDelayOutOfRange",
          inputs: [
            {
              name: "providedDelay",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "minAllowed",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "maxAllowed",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockDelayReadFailed",
          inputs: [
            {
              name: "timelock",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockMustBeContract",
          inputs: [
            {
              name: "candidate",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockNotStandard",
          inputs: [
            {
              name: "timelock",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ValuationTooHigh",
          inputs: [
            {
              name: "valuation",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "maxValuation",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "ValuationTooLow",
          inputs: [
            {
              name: "valuation",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "minValuation",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "ZeroAccessHub",
          inputs: []
        },
        {
          type: "error",
          name: "ZeroConfigHub",
          inputs: []
        },
        {
          type: "error",
          name: "ZeroRWAExchange",
          inputs: []
        },
        {
          type: "error",
          name: "ZeroUserRegistry",
          inputs: []
        }
      ]
    };
  }
});

// src/abi/RedemptionManager.json
var require_RedemptionManager = __commonJS({
  "src/abi/RedemptionManager.json"(exports2, module2) {
    module2.exports = {
      contractName: "RedemptionManager",
      version: "0.0.0",
      exportedFrom: "8320706",
      exportedAt: "2026-05-15T06:54:24Z",
      abi: [
        {
          type: "constructor",
          inputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "COMPLIANCE_OFFICER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "EMERGENCY_WITHDRAWER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "GOVERNANCE_ADMIN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "MIN_REDEMPTION_AMOUNT",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "OPERATIONS_MANAGER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "OPERATOR_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "PAUSE_GUARDIAN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "RENT_ADMIN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "SYSTEM_CONFIG_MANAGER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "UPGRADER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "UPGRADE_INTERFACE_VERSION",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "string",
              internalType: "string"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "accessHub",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "contract IAccessHub"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "adjustGlobalAccountingMigrationTargets",
          inputs: [
            {
              name: "expectedAllocated",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "expectedSnapshot",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "adjustLegacyImportTargets",
          inputs: [
            {
              name: "expectedTokenCount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "expectedAllocated",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "expectedSnapshot",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "expectedOutstanding",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "allocateFunds",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "auctionBalances",
          inputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "availableBalances",
          inputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "clearLegacyImportStateBatch",
          inputs: [
            {
              name: "maxTokens",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "collectedFees",
          inputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "commitGlobalAccountingMigrationManifest",
          inputs: [
            {
              name: "expectedAllocated",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "expectedSnapshot",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "manifestDigest",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "commitLegacyImportManifest",
          inputs: [
            {
              name: "expectedTokenCount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "expectedAllocated",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "expectedSnapshot",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "expectedOutstanding",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "manifestDigest",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "complianceEnabled",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "complianceRegistry",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "contract IComplianceRegistry"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "configHub",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "contract IConfigHub"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "depositAuctionFunds",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "emergencyWithdraw",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "to",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "finalizeGlobalAccountingMigration",
          inputs: [],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "finalizeLegacyImport",
          inputs: [],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "getAuctionBalance",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getAvailableBalance",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getCollectedFees",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getCurrentRedeemQuote",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              internalType: "address"
            },
            {
              name: "userTokenAmount",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [
            {
              name: "currentPrice",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "netRedemptionAmount",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getFundingDetails",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "treasuryBalance",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "auctionBalance",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "totalBalance",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getPaymentToken",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getPoolHealth",
          inputs: [],
          outputs: [
            {
              name: "totalAllocated",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "contractBalance",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "utilizationRate",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "isHealthy",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getRedeemableSnapshotState",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "totalAmount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "remainingAmount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "snapshotSupply",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "remainingSupply",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getSnapshotTokenPrice",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getTokenPriceAndRedemption",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              internalType: "address"
            },
            {
              name: "userTokenAmount",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [
            {
              name: "currentPrice",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "netRedemptionAmount",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getTotalRedeemableAmount",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getTreasuryBalance",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "importLegacyPropertyBatch",
          inputs: [
            {
              name: "items",
              type: "tuple[]",
              internalType: "struct RedemptionManager.LegacyPropertyImport[]",
              components: [
                {
                  name: "propertyToken",
                  type: "address",
                  internalType: "address"
                },
                {
                  name: "cumulativeTreasuryFunded",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "cumulativeAuctionFunded",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "carriedAvailableBalance",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "snapshotAmount",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "snapshotSupply",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "remainingAmount",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "remainingSupply",
                  type: "uint256",
                  internalType: "uint256"
                }
              ]
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "initialize",
          inputs: [
            {
              name: "_accessHub",
              type: "address",
              internalType: "address"
            },
            {
              name: "_configHub",
              type: "address",
              internalType: "address"
            },
            {
              name: "_userRegistry",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "isRedeemableAmountSet",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "migrateGlobalAccountingBatch",
          inputs: [
            {
              name: "propertyTokens",
              type: "address[]",
              internalType: "address[]"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "pause",
          inputs: [],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "paused",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "paymentToken",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "proxiableUUID",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "redeemTokens",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "redeemableAmountSet",
          inputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "remainingRedeemableAmount",
          inputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "remainingRedeemableSupply",
          inputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "reopenGlobalAccountingMigration",
          inputs: [
            {
              name: "expectedAllocated",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "expectedSnapshot",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "reopenLegacyImport",
          inputs: [
            {
              name: "expectedTokenCount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "expectedAllocated",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "expectedSnapshot",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "expectedOutstanding",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "resetRedeemableAmount",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              internalType: "address"
            },
            {
              name: "newAmount",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "sealGlobalAccountingMigration",
          inputs: [
            {
              name: "manifestDigest",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "reviewDigest",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "sealLegacyImport",
          inputs: [
            {
              name: "manifestDigest",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "reviewDigest",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "setComplianceEnabled",
          inputs: [
            {
              name: "_enabled",
              type: "bool",
              internalType: "bool"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "setComplianceRegistry",
          inputs: [
            {
              name: "_complianceRegistry",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "setUpgradeTimelock",
          inputs: [
            {
              name: "newTimelock",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "startGlobalAccountingMigration",
          inputs: [
            {
              name: "expectedAllocated",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "expectedSnapshot",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "startLegacyImport",
          inputs: [
            {
              name: "expectedTokenCount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "expectedAllocated",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "expectedSnapshot",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "expectedOutstanding",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "syncTreasuryFromConfigHub",
          inputs: [],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "totalAllocatedBalance",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "totalOutstandingSnapshotAmount",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "totalRedeemableAmount",
          inputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "totalSnapshotAmount",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "treasury",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "treasuryBalances",
          inputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "unpause",
          inputs: [],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "upgradeTimelock",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "upgradeToAndCall",
          inputs: [
            {
              name: "newImplementation",
              type: "address",
              internalType: "address"
            },
            {
              name: "data",
              type: "bytes",
              internalType: "bytes"
            }
          ],
          outputs: [],
          stateMutability: "payable"
        },
        {
          type: "function",
          name: "userRegistry",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "contract IUserRegistry"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "event",
          name: "AuctionFundsDeposited",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "newAuctionBalance",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "newTotalBalance",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "depositor",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "timestamp",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "ComplianceEnabledSet",
          inputs: [
            {
              name: "enabled",
              type: "bool",
              indexed: false,
              internalType: "bool"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "ComplianceRegistrySet",
          inputs: [
            {
              name: "complianceRegistry",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "ConfigHubMigrated",
          inputs: [
            {
              name: "oldConfigHub",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "newConfigHub",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "caller",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "ContractPaused",
          inputs: [
            {
              name: "admin",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "timestamp",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "ContractUnpaused",
          inputs: [
            {
              name: "admin",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "timestamp",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "EmergencyWithdraw",
          inputs: [
            {
              name: "token",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "to",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "admin",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "FeePaid",
          inputs: [
            {
              name: "payer",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "propertyToken",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "feeAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "timestamp",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "FundsAllocated",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "newBalance",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "allocator",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "timestamp",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "GlobalAccountingMigrationFinalized",
          inputs: [
            {
              name: "totalAllocatedBalance",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "totalSnapshotAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "operator",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "timestamp",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "GlobalAccountingMigrationManifestCommitted",
          inputs: [
            {
              name: "round",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "expectedAllocatedBalance",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "expectedSnapshotAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "manifestDigest",
              type: "bytes32",
              indexed: true,
              internalType: "bytes32"
            },
            {
              name: "operator",
              type: "address",
              indexed: false,
              internalType: "address"
            },
            {
              name: "timestamp",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "GlobalAccountingMigrationReopened",
          inputs: [
            {
              name: "round",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "expectedAllocatedBalance",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "expectedSnapshotAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "operator",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "timestamp",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "GlobalAccountingMigrationSealed",
          inputs: [
            {
              name: "round",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "manifestDigest",
              type: "bytes32",
              indexed: true,
              internalType: "bytes32"
            },
            {
              name: "reviewDigest",
              type: "bytes32",
              indexed: false,
              internalType: "bytes32"
            },
            {
              name: "operator",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "timestamp",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "GlobalAccountingMigrationStarted",
          inputs: [
            {
              name: "expectedAllocatedBalance",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "expectedSnapshotAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "operator",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "timestamp",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "GlobalAccountingMigrationTargetsAdjusted",
          inputs: [
            {
              name: "round",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "expectedAllocatedBalance",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "expectedSnapshotAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "accumulatedAllocatedBalance",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "accumulatedSnapshotAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "operator",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "timestamp",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "GlobalAccountingTokenMigrated",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "allocatedBalance",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "snapshotAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "operator",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "GlobalRedemptionReduced",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "theoreticalAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "actualAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "scalingFactor",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "timestamp",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "Initialized",
          inputs: [
            {
              name: "version",
              type: "uint64",
              indexed: false,
              internalType: "uint64"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "LegacyImportFinalized",
          inputs: [
            {
              name: "round",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "totalAllocatedBalance",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "totalSnapshotAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "totalOutstandingSnapshotAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "operator",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "timestamp",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "LegacyImportManifestCommitted",
          inputs: [
            {
              name: "round",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "expectedTokenCount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "expectedAllocatedBalance",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "expectedSnapshotAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "expectedOutstandingAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "manifestDigest",
              type: "bytes32",
              indexed: true,
              internalType: "bytes32"
            },
            {
              name: "operator",
              type: "address",
              indexed: false,
              internalType: "address"
            },
            {
              name: "timestamp",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "LegacyImportReopened",
          inputs: [
            {
              name: "round",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "expectedTokenCount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "expectedAllocatedBalance",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "expectedSnapshotAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "expectedOutstandingAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "operator",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "timestamp",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "LegacyImportResetScheduled",
          inputs: [
            {
              name: "round",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "trackedTokenCount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "operator",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "timestamp",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "LegacyImportSealed",
          inputs: [
            {
              name: "round",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "manifestDigest",
              type: "bytes32",
              indexed: true,
              internalType: "bytes32"
            },
            {
              name: "reviewDigest",
              type: "bytes32",
              indexed: false,
              internalType: "bytes32"
            },
            {
              name: "operator",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "timestamp",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "LegacyImportStarted",
          inputs: [
            {
              name: "round",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "expectedTokenCount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "expectedAllocatedBalance",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "expectedSnapshotAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "expectedOutstandingAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "operator",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "timestamp",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "LegacyImportStateBatchCleared",
          inputs: [
            {
              name: "round",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "fromIndex",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "clearedCount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "remainingCount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "operator",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "LegacyImportTargetsAdjusted",
          inputs: [
            {
              name: "round",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "expectedTokenCount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "expectedAllocatedBalance",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "expectedSnapshotAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "expectedOutstandingAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "operator",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "timestamp",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "LegacyPropertyImported",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "carriedAvailableBalance",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "snapshotAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "remainingAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "snapshotSupply",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "remainingSupply",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "operator",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "Paused",
          inputs: [
            {
              name: "account",
              type: "address",
              indexed: false,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "RedeemableAmountSet",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "totalAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "timestamp",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "RedeemableAmountUpdated",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "oldAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "newAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "timestamp",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "RedeemableSupplySnapshotSet",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "initialTotalSupply",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "contractHeldSupply",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "redeemableSupply",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "timestamp",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "RedemptionAmountReduced",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "user",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "theoreticalAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "actualAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "timestamp",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "TokenBurnFallback",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "user",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "tokenAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "reason",
              type: "string",
              indexed: false,
              internalType: "string"
            },
            {
              name: "timestamp",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "TokensRedeemed",
          inputs: [
            {
              name: "user",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "propertyToken",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "tokenAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "grossPaymentAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "feeAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "netPaymentAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "timestamp",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "TreasuryFundsAllocated",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "newTreasuryBalance",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "newTotalBalance",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "allocator",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "timestamp",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "TreasuryUpdated",
          inputs: [
            {
              name: "oldTreasury",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "newTreasury",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "Unpaused",
          inputs: [
            {
              name: "account",
              type: "address",
              indexed: false,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "UpgradeTimelockUpdated",
          inputs: [
            {
              name: "previousTimelock",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "newTimelock",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "Upgraded",
          inputs: [
            {
              name: "implementation",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "error",
          name: "AccessHubNotSet",
          inputs: []
        },
        {
          type: "error",
          name: "AddressEmptyCode",
          inputs: [
            {
              name: "target",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "AddressInsufficientBalance",
          inputs: [
            {
              name: "account",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "AmountExceedsAvailableBalance",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              internalType: "address"
            },
            {
              name: "requestedAmount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "availableAmount",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "BurnFailed",
          inputs: [
            {
              name: "user",
              type: "address",
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "reason",
              type: "string",
              internalType: "string"
            }
          ]
        },
        {
          type: "error",
          name: "ComplianceRejected",
          inputs: [
            {
              name: "reason",
              type: "bytes32",
              internalType: "bytes32"
            }
          ]
        },
        {
          type: "error",
          name: "ConfigHubNotSet",
          inputs: []
        },
        {
          type: "error",
          name: "ConfigHubUnavailable",
          inputs: []
        },
        {
          type: "error",
          name: "ConfigHubUnchanged",
          inputs: []
        },
        {
          type: "error",
          name: "ERC1967InvalidImplementation",
          inputs: [
            {
              name: "implementation",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ERC1967NonPayable",
          inputs: []
        },
        {
          type: "error",
          name: "EmergencyWithdrawExceedsSurplus",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            },
            {
              name: "requested",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "maxSurplus",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "EnforcedPause",
          inputs: []
        },
        {
          type: "error",
          name: "ExpectedPause",
          inputs: []
        },
        {
          type: "error",
          name: "FailedInnerCall",
          inputs: []
        },
        {
          type: "error",
          name: "FundingTransferAmountMismatch",
          inputs: [
            {
              name: "requested",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "actualReceived",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "GlobalAccountingMigrationAlreadyCompleted",
          inputs: []
        },
        {
          type: "error",
          name: "GlobalAccountingMigrationAlreadySealed",
          inputs: []
        },
        {
          type: "error",
          name: "GlobalAccountingMigrationAlreadyStarted",
          inputs: []
        },
        {
          type: "error",
          name: "GlobalAccountingMigrationExpectedBelowAccumulated",
          inputs: [
            {
              name: "expectedAllocated",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "accumulatedAllocated",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "expectedSnapshot",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "accumulatedSnapshot",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "GlobalAccountingMigrationInProgress",
          inputs: []
        },
        {
          type: "error",
          name: "GlobalAccountingMigrationManifestDigestMismatch",
          inputs: [
            {
              name: "provided",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "expected",
              type: "bytes32",
              internalType: "bytes32"
            }
          ]
        },
        {
          type: "error",
          name: "GlobalAccountingMigrationManifestDigestRequired",
          inputs: []
        },
        {
          type: "error",
          name: "GlobalAccountingMigrationManifestMismatch",
          inputs: [
            {
              name: "expectedAllocated",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "preparedAllocated",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "expectedSnapshot",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "preparedSnapshot",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "GlobalAccountingMigrationManifestNotPrepared",
          inputs: []
        },
        {
          type: "error",
          name: "GlobalAccountingMigrationNotCompleted",
          inputs: []
        },
        {
          type: "error",
          name: "GlobalAccountingMigrationNotSealed",
          inputs: []
        },
        {
          type: "error",
          name: "GlobalAccountingMigrationNotStarted",
          inputs: []
        },
        {
          type: "error",
          name: "GlobalAccountingMigrationReviewDigestRequired",
          inputs: []
        },
        {
          type: "error",
          name: "GlobalAccountingMigrationTotalsMismatch",
          inputs: [
            {
              name: "expectedAllocated",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "actualAllocated",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "expectedSnapshot",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "actualSnapshot",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "GlobalAccountingMutationBlockedDuringMigration",
          inputs: []
        },
        {
          type: "error",
          name: "GlobalInvariantViolation",
          inputs: [
            {
              name: "totalAllocated",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "contractBalance",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "InsufficientContractBalance",
          inputs: [
            {
              name: "available",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "required",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "InsufficientPropertyShare",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              internalType: "address"
            },
            {
              name: "required",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "available",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "InsufficientTokenBalance",
          inputs: [
            {
              name: "user",
              type: "address",
              internalType: "address"
            },
            {
              name: "requested",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "available",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "InvalidAddress",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidConfigHub",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidContractAddress",
          inputs: [
            {
              name: "contractAddress",
              type: "address",
              internalType: "address"
            },
            {
              name: "contractType",
              type: "string",
              internalType: "string"
            }
          ]
        },
        {
          type: "error",
          name: "InvalidInitialization",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidPropertyStatus",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              internalType: "address"
            },
            {
              name: "currentStatus",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "requiredStatus",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "InvalidTokenAmount",
          inputs: [
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "KYCNotApproved",
          inputs: [
            {
              name: "user",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "LegacyImportAlreadyCompleted",
          inputs: []
        },
        {
          type: "error",
          name: "LegacyImportAlreadySealed",
          inputs: []
        },
        {
          type: "error",
          name: "LegacyImportAlreadyStarted",
          inputs: []
        },
        {
          type: "error",
          name: "LegacyImportBalanceMismatch",
          inputs: [
            {
              name: "expectedBalance",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "actualBalance",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "LegacyImportInProgress",
          inputs: []
        },
        {
          type: "error",
          name: "LegacyImportInvalidBatchSize",
          inputs: []
        },
        {
          type: "error",
          name: "LegacyImportInvalidSnapshotState",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "LegacyImportManifestDigestMismatch",
          inputs: [
            {
              name: "provided",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "expected",
              type: "bytes32",
              internalType: "bytes32"
            }
          ]
        },
        {
          type: "error",
          name: "LegacyImportManifestDigestRequired",
          inputs: []
        },
        {
          type: "error",
          name: "LegacyImportManifestMismatch",
          inputs: [
            {
              name: "expectedTokenCount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "preparedTokenCount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "expectedAllocated",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "preparedAllocated",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "expectedSnapshot",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "preparedSnapshot",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "expectedOutstanding",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "preparedOutstanding",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "LegacyImportManifestNotPrepared",
          inputs: []
        },
        {
          type: "error",
          name: "LegacyImportNotCompleted",
          inputs: []
        },
        {
          type: "error",
          name: "LegacyImportNotSealed",
          inputs: []
        },
        {
          type: "error",
          name: "LegacyImportNotStarted",
          inputs: []
        },
        {
          type: "error",
          name: "LegacyImportPropertyAlreadyProcessed",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              internalType: "address"
            },
            {
              name: "round",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "LegacyImportRemainingExceedsSnapshot",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              internalType: "address"
            },
            {
              name: "remainingAmount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "snapshotAmount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "remainingSupply",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "snapshotSupply",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "LegacyImportResetInProgress",
          inputs: [
            {
              name: "clearedCount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "totalCount",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "LegacyImportResetNotInProgress",
          inputs: []
        },
        {
          type: "error",
          name: "LegacyImportReviewDigestRequired",
          inputs: []
        },
        {
          type: "error",
          name: "LegacyImportTokenCountMismatch",
          inputs: [
            {
              name: "expectedCount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "actualCount",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "LegacyImportTotalsMismatch",
          inputs: [
            {
              name: "expectedAllocated",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "actualAllocated",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "expectedSnapshot",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "actualSnapshot",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "expectedOutstanding",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "actualOutstanding",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "MissingRole",
          inputs: [
            {
              name: "role",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "caller",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "NotAdmin",
          inputs: []
        },
        {
          type: "error",
          name: "NotEmergencyAdmin",
          inputs: []
        },
        {
          type: "error",
          name: "NotInitializing",
          inputs: []
        },
        {
          type: "error",
          name: "NotUpgrader",
          inputs: []
        },
        {
          type: "error",
          name: "PaymentTokenRotationNotAllowed",
          inputs: [
            {
              name: "oldToken",
              type: "address",
              internalType: "address"
            },
            {
              name: "newToken",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "PropertyStatusUpdateFailed",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              internalType: "address"
            },
            {
              name: "newStatus",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "PropertyTokenCallFailed",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              internalType: "address"
            },
            {
              name: "reason",
              type: "string",
              internalType: "string"
            }
          ]
        },
        {
          type: "error",
          name: "RedeemableAmountNotSet",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "RedemptionAmountTooSmall",
          inputs: [
            {
              name: "grossPayment",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "minPayment",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "RedemptionFrozenDueToGlobalDeficit",
          inputs: [
            {
              name: "contractBalance",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "outstandingAmount",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "ReentrancyGuardReentrantCall",
          inputs: []
        },
        {
          type: "error",
          name: "SafeERC20FailedOperation",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "SnapshotExceedsContractBalance",
          inputs: [
            {
              name: "totalSnapshots",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "contractBalance",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "TimelockNotSet",
          inputs: []
        },
        {
          type: "error",
          name: "TimelockZeroAddress",
          inputs: []
        },
        {
          type: "error",
          name: "TransferFailed",
          inputs: [
            {
              name: "from",
              type: "address",
              internalType: "address"
            },
            {
              name: "to",
              type: "address",
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "UUPSUnauthorizedCallContext",
          inputs: []
        },
        {
          type: "error",
          name: "UUPSUnsupportedProxiableUUID",
          inputs: [
            {
              name: "slot",
              type: "bytes32",
              internalType: "bytes32"
            }
          ]
        },
        {
          type: "error",
          name: "UnauthorizedTimelock",
          inputs: [
            {
              name: "caller",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockCodehashMismatch",
          inputs: [
            {
              name: "candidate",
              type: "address",
              internalType: "address"
            },
            {
              name: "actual",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "expected",
              type: "bytes32",
              internalType: "bytes32"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockDelayOutOfRange",
          inputs: [
            {
              name: "providedDelay",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "minAllowed",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "maxAllowed",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockDelayReadFailed",
          inputs: [
            {
              name: "timelock",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockMustBeContract",
          inputs: [
            {
              name: "candidate",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockNotStandard",
          inputs: [
            {
              name: "timelock",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ZeroInitialTotalSupply",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ZeroRedeemableSupply",
          inputs: [
            {
              name: "propertyToken",
              type: "address",
              internalType: "address"
            }
          ]
        }
      ]
    };
  }
});

// src/abi/RedemptionStrategy.json
var require_RedemptionStrategy = __commonJS({
  "src/abi/RedemptionStrategy.json"(exports2, module2) {
    module2.exports = {
      contractName: "RedemptionStrategy",
      version: "0.0.0",
      exportedFrom: "8320706",
      exportedAt: "2026-05-15T06:54:24Z",
      abi: [
        {
          type: "constructor",
          inputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "COMPLIANCE_OFFICER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "DEFAULT_ADMIN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "EMERGENCY_WITHDRAWER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "GOVERNANCE_ADMIN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "OPERATIONS_MANAGER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "OPERATOR_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "PAUSE_GUARDIAN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "RENT_ADMIN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "SYSTEM_CONFIG_MANAGER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "UPGRADER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "UPGRADE_INTERFACE_VERSION",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "string",
              internalType: "string"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "accessHub",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "contract IAccessHub"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "decodePropertyToken",
          inputs: [
            {
              name: "data",
              type: "bytes",
              internalType: "bytes"
            }
          ],
          outputs: [
            {
              name: "propertyToken",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "pure"
        },
        {
          type: "function",
          name: "emergencyWithdraw",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "recipient",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "execute",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "data",
              type: "bytes",
              internalType: "bytes"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "getStrategyDescription",
          inputs: [],
          outputs: [
            {
              name: "description",
              type: "string",
              internalType: "string"
            }
          ],
          stateMutability: "pure"
        },
        {
          type: "function",
          name: "getStrategyName",
          inputs: [],
          outputs: [
            {
              name: "name",
              type: "string",
              internalType: "string"
            }
          ],
          stateMutability: "pure"
        },
        {
          type: "function",
          name: "getStrategyVersion",
          inputs: [],
          outputs: [
            {
              name: "strategyVersion",
              type: "string",
              internalType: "string"
            }
          ],
          stateMutability: "pure"
        },
        {
          type: "function",
          name: "initialize",
          inputs: [
            {
              name: "_accessHub",
              type: "address",
              internalType: "address"
            },
            {
              name: "_redemptionContract",
              type: "address",
              internalType: "address"
            },
            {
              name: "_treasury",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "initializeV2",
          inputs: [
            {
              name: "_accessHub",
              type: "address",
              internalType: "address"
            },
            {
              name: "_upgradeTimelock",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "owner",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "proxiableUUID",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "redemptionContract",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "renounceOwnership",
          inputs: [],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "setUpgradeTimelock",
          inputs: [
            {
              name: "newTimelock",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "transferOwnership",
          inputs: [
            {
              name: "newOwner",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "treasury",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "updateRedemptionContract",
          inputs: [
            {
              name: "_newRedemptionContract",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "updateTreasury",
          inputs: [
            {
              name: "_newTreasury",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "upgradeTimelock",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "upgradeToAndCall",
          inputs: [
            {
              name: "newImplementation",
              type: "address",
              internalType: "address"
            },
            {
              name: "data",
              type: "bytes",
              internalType: "bytes"
            }
          ],
          outputs: [],
          stateMutability: "payable"
        },
        {
          type: "function",
          name: "validateParameters",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "data",
              type: "bytes",
              internalType: "bytes"
            }
          ],
          outputs: [
            {
              name: "isValid",
              type: "bool",
              internalType: "bool"
            },
            {
              name: "reason",
              type: "string",
              internalType: "string"
            }
          ],
          stateMutability: "pure"
        },
        {
          type: "function",
          name: "version",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "string",
              internalType: "string"
            }
          ],
          stateMutability: "pure"
        },
        {
          type: "event",
          name: "Initialized",
          inputs: [
            {
              name: "version",
              type: "uint64",
              indexed: false,
              internalType: "uint64"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "OwnershipTransferred",
          inputs: [
            {
              name: "previousOwner",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "newOwner",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "RedemptionExecuted",
          inputs: [
            {
              name: "token",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "propertyToken",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "timestamp",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "StrategyExecuted",
          inputs: [
            {
              name: "token",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "data",
              type: "bytes",
              indexed: false,
              internalType: "bytes"
            },
            {
              name: "timestamp",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "StrategyParametersUpdated",
          inputs: [
            {
              name: "oldRedemptionContract",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "newRedemptionContract",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "UpgradeTimelockUpdated",
          inputs: [
            {
              name: "previousTimelock",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "newTimelock",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "Upgraded",
          inputs: [
            {
              name: "implementation",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "error",
          name: "AccessHubAlreadyInitialized",
          inputs: []
        },
        {
          type: "error",
          name: "AddressEmptyCode",
          inputs: [
            {
              name: "target",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "AddressInsufficientBalance",
          inputs: [
            {
              name: "account",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "AllowanceNotConsumed",
          inputs: []
        },
        {
          type: "error",
          name: "ApprovalFailed",
          inputs: []
        },
        {
          type: "error",
          name: "ERC1967InvalidImplementation",
          inputs: [
            {
              name: "implementation",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ERC1967NonPayable",
          inputs: []
        },
        {
          type: "error",
          name: "FailedInnerCall",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidAccessHubAddress",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidData",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidExecutionParameters",
          inputs: [
            {
              name: "reason",
              type: "string",
              internalType: "string"
            }
          ]
        },
        {
          type: "error",
          name: "InvalidInitialization",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidPropertyTokenAddress",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidRedemptionContractAddress",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidTokenAddress",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidTreasuryAddress",
          inputs: []
        },
        {
          type: "error",
          name: "NotInitializing",
          inputs: []
        },
        {
          type: "error",
          name: "OnlySelfCallAllowed",
          inputs: []
        },
        {
          type: "error",
          name: "OwnableInvalidOwner",
          inputs: [
            {
              name: "owner",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "OwnableUnauthorizedAccount",
          inputs: [
            {
              name: "account",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "RedemptionContractCallFailed",
          inputs: [
            {
              name: "reason",
              type: "string",
              internalType: "string"
            }
          ]
        },
        {
          type: "error",
          name: "SafeERC20FailedOperation",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "TimelockNotSet",
          inputs: []
        },
        {
          type: "error",
          name: "TimelockZeroAddress",
          inputs: []
        },
        {
          type: "error",
          name: "UUPSUnauthorizedCallContext",
          inputs: []
        },
        {
          type: "error",
          name: "UUPSUnsupportedProxiableUUID",
          inputs: [
            {
              name: "slot",
              type: "bytes32",
              internalType: "bytes32"
            }
          ]
        },
        {
          type: "error",
          name: "UnauthorizedCaller",
          inputs: []
        },
        {
          type: "error",
          name: "UnauthorizedTimelock",
          inputs: [
            {
              name: "caller",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockCodehashMismatch",
          inputs: [
            {
              name: "candidate",
              type: "address",
              internalType: "address"
            },
            {
              name: "actual",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "expected",
              type: "bytes32",
              internalType: "bytes32"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockDelayOutOfRange",
          inputs: [
            {
              name: "providedDelay",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "minAllowed",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "maxAllowed",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockDelayReadFailed",
          inputs: [
            {
              name: "timelock",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockMustBeContract",
          inputs: [
            {
              name: "candidate",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockNotStandard",
          inputs: [
            {
              name: "timelock",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ZeroAmount",
          inputs: []
        }
      ]
    };
  }
});

// src/abi/RentCustodyContract.json
var require_RentCustodyContract = __commonJS({
  "src/abi/RentCustodyContract.json"(exports2, module2) {
    module2.exports = {
      contractName: "RentCustodyContract",
      version: "0.0.0",
      exportedFrom: "1a27102",
      exportedAt: "2026-05-29T07:54:00Z",
      abi: [
        {
          type: "constructor",
          inputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "COMPLIANCE_OFFICER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "EMERGENCY_WITHDRAWER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "GOVERNANCE_ADMIN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "MAX_BATCH_SIZE_LIMIT",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "MAX_DEPOSIT_AMOUNT",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "MIN_DEPOSIT_AMOUNT",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "OPERATIONS_MANAGER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "OPERATOR_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "PAUSE_GUARDIAN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "RENT_ADMIN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "SYSTEM_CONFIG_MANAGER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "UPGRADER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "UPGRADE_INTERFACE_VERSION",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "string",
              internalType: "string"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "_safeTransferWrapper",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "contract IERC20"
            },
            {
              name: "to",
              type: "address",
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "accessHub",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "contract IAccessHub"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "configHub",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "contract IConfigHub"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "defaultPaymentToken",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "defaultTokenLiabilityInitialized",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "depositCount",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "depositForHouse",
          inputs: [
            {
              name: "houseId",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [
            {
              name: "depositId",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "depositRecords",
          inputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [
            {
              name: "depositId",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "houseId",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "timestamp",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "token",
              type: "address",
              internalType: "address"
            },
            {
              name: "depositor",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "distributeRentForHouse",
          inputs: [
            {
              name: "distributionId",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "houseId",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "recipients",
              type: "address[]",
              internalType: "address[]"
            },
            {
              name: "amounts",
              type: "uint256[]",
              internalType: "uint256[]"
            }
          ],
          outputs: [
            {
              name: "result",
              type: "tuple",
              internalType: "struct RentCustodyContract.DistributionDetail",
              components: [
                {
                  name: "distributionId",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "houseId",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "totalAmount",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "timestamp",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "successCount",
                  type: "uint128",
                  internalType: "uint128"
                },
                {
                  name: "failCount",
                  type: "uint128",
                  internalType: "uint128"
                },
                {
                  name: "token",
                  type: "address",
                  internalType: "address"
                },
                {
                  name: "distributor",
                  type: "address",
                  internalType: "address"
                },
                {
                  name: "sequenceId",
                  type: "uint256",
                  internalType: "uint256"
                }
              ]
            }
          ],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "distributionCount",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "distributionRecords",
          inputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [
            {
              name: "distributionId",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "houseId",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "totalAmount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "timestamp",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "successCount",
              type: "uint128",
              internalType: "uint128"
            },
            {
              name: "failCount",
              type: "uint128",
              internalType: "uint128"
            },
            {
              name: "token",
              type: "address",
              internalType: "address"
            },
            {
              name: "distributor",
              type: "address",
              internalType: "address"
            },
            {
              name: "sequenceId",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "distributionSequenceCount",
          inputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "emergencyWithdraw",
          inputs: [
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "emergencyWithdraw",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            },
            {
              name: "to",
              type: "address",
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "getContractBalance",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getDefaultTokenSurplus",
          inputs: [],
          outputs: [
            {
              name: "surplus",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "liability",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "balance",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "initialized",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getDepositRecord",
          inputs: [
            {
              name: "depositId",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [
            {
              name: "",
              type: "tuple",
              internalType: "struct RentCustodyContract.DepositRecord",
              components: [
                {
                  name: "depositId",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "houseId",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "amount",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "timestamp",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "token",
                  type: "address",
                  internalType: "address"
                },
                {
                  name: "depositor",
                  type: "address",
                  internalType: "address"
                }
              ]
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getDistributionBySequence",
          inputs: [
            {
              name: "distributionId",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "sequenceId",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [
            {
              name: "",
              type: "tuple",
              internalType: "struct RentCustodyContract.DistributionDetail",
              components: [
                {
                  name: "distributionId",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "houseId",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "totalAmount",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "timestamp",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "successCount",
                  type: "uint128",
                  internalType: "uint128"
                },
                {
                  name: "failCount",
                  type: "uint128",
                  internalType: "uint128"
                },
                {
                  name: "token",
                  type: "address",
                  internalType: "address"
                },
                {
                  name: "distributor",
                  type: "address",
                  internalType: "address"
                },
                {
                  name: "sequenceId",
                  type: "uint256",
                  internalType: "uint256"
                }
              ]
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getDistributionCount",
          inputs: [
            {
              name: "distributionId",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getDistributionRecord",
          inputs: [
            {
              name: "distributionId",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [
            {
              name: "",
              type: "tuple",
              internalType: "struct RentCustodyContract.DistributionDetail",
              components: [
                {
                  name: "distributionId",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "houseId",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "totalAmount",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "timestamp",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "successCount",
                  type: "uint128",
                  internalType: "uint128"
                },
                {
                  name: "failCount",
                  type: "uint128",
                  internalType: "uint128"
                },
                {
                  name: "token",
                  type: "address",
                  internalType: "address"
                },
                {
                  name: "distributor",
                  type: "address",
                  internalType: "address"
                },
                {
                  name: "sequenceId",
                  type: "uint256",
                  internalType: "uint256"
                }
              ]
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getHouseBalance",
          inputs: [
            {
              name: "houseId",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getHouseBalanceDetails",
          inputs: [
            {
              name: "houseId",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [
            {
              name: "",
              type: "tuple",
              internalType: "struct RentCustodyContract.HouseBalance",
              components: [
                {
                  name: "totalDeposited",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "totalDistributed",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "currentBalance",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "lastUpdateTime",
                  type: "uint256",
                  internalType: "uint256"
                }
              ]
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "houseBalances",
          inputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [
            {
              name: "totalDeposited",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "totalDistributed",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "currentBalance",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "lastUpdateTime",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "initialize",
          inputs: [
            {
              name: "_accessHub",
              type: "address",
              internalType: "address"
            },
            {
              name: "_configHub",
              type: "address",
              internalType: "address"
            },
            {
              name: "_maxBatchSize",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "isPaused",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "maxBatchSize",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "pause",
          inputs: [],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "paused",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "proxiableUUID",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "refreshDefaultPaymentToken",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "setMaxBatchSize",
          inputs: [
            {
              name: "_maxBatchSize",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "setUpgradeTimelock",
          inputs: [
            {
              name: "newTimelock",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "systemConfig",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "trackedDefaultTokenLiability",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "unpause",
          inputs: [],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "upgradeTimelock",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "upgradeToAndCall",
          inputs: [
            {
              name: "newImplementation",
              type: "address",
              internalType: "address"
            },
            {
              name: "data",
              type: "bytes",
              internalType: "bytes"
            }
          ],
          outputs: [],
          stateMutability: "payable"
        },
        {
          type: "function",
          name: "version",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "string",
              internalType: "string"
            }
          ],
          stateMutability: "pure"
        },
        {
          type: "function",
          name: "versionDetails",
          inputs: [],
          outputs: [
            {
              name: "major",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "minor",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "patch",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "pure"
        },
        {
          type: "event",
          name: "ConfigHubMigrated",
          inputs: [
            {
              name: "oldConfigHub",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "newConfigHub",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "caller",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "ContractInitialized",
          inputs: [
            {
              name: "accessHub",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "configHub",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "defaultPaymentToken",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "maxBatchSize",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "DepositCreated",
          inputs: [
            {
              name: "depositId",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "amount",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "depositor",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "EmergencyAdminUsed",
          inputs: [
            {
              name: "admin",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "EmergencyWithdraw",
          inputs: [
            {
              name: "token",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "to",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "operator",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "Initialized",
          inputs: [
            {
              name: "version",
              type: "uint64",
              indexed: false,
              internalType: "uint64"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "MaxBatchSizeUpdated",
          inputs: [
            {
              name: "oldMaxBatchSize",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "newMaxBatchSize",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "operator",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "PartialDistributionFailure",
          inputs: [
            {
              name: "distributionId",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "failedAmount",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "failCount",
              type: "uint128",
              indexed: true,
              internalType: "uint128"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "Paused",
          inputs: [
            {
              name: "account",
              type: "address",
              indexed: false,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "RentDistributed",
          inputs: [
            {
              name: "distributionId",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "houseId",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "sequenceId",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "token",
              type: "address",
              indexed: false,
              internalType: "address"
            },
            {
              name: "totalAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "successCount",
              type: "uint128",
              indexed: false,
              internalType: "uint128"
            },
            {
              name: "failCount",
              type: "uint128",
              indexed: false,
              internalType: "uint128"
            },
            {
              name: "distributor",
              type: "address",
              indexed: false,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "TransferFailed",
          inputs: [
            {
              name: "token",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "recipient",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "reason",
              type: "string",
              indexed: false,
              internalType: "string"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "Unpaused",
          inputs: [
            {
              name: "account",
              type: "address",
              indexed: false,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "UpgradeTimelockUpdated",
          inputs: [
            {
              name: "previousTimelock",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "newTimelock",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "Upgraded",
          inputs: [
            {
              name: "implementation",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "error",
          name: "AddressEmptyCode",
          inputs: [
            {
              name: "target",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "AddressInsufficientBalance",
          inputs: [
            {
              name: "account",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ArraysLengthMismatch",
          inputs: []
        },
        {
          type: "error",
          name: "ConfigHubUnavailable",
          inputs: []
        },
        {
          type: "error",
          name: "ConfigHubUnchanged",
          inputs: []
        },
        {
          type: "error",
          name: "ContractPaused",
          inputs: []
        },
        {
          type: "error",
          name: "DefaultTokenLiabilityInvariantBroken",
          inputs: [
            {
              name: "balance",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "liability",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "DepositAmountMismatch",
          inputs: [
            {
              name: "requested",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "received",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "DuplicateDepositId",
          inputs: [
            {
              name: "depositId",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "DuplicateDistributionId",
          inputs: [
            {
              name: "distributionId",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "ERC1967InvalidImplementation",
          inputs: [
            {
              name: "implementation",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ERC1967NonPayable",
          inputs: []
        },
        {
          type: "error",
          name: "EmergencyWithdrawExceedsSurplus",
          inputs: [
            {
              name: "requested",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "maxSurplus",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "EmptyArray",
          inputs: []
        },
        {
          type: "error",
          name: "EnforcedPause",
          inputs: []
        },
        {
          type: "error",
          name: "ExceedsMaxAmount",
          inputs: []
        },
        {
          type: "error",
          name: "ExpectedPause",
          inputs: []
        },
        {
          type: "error",
          name: "FailedInnerCall",
          inputs: []
        },
        {
          type: "error",
          name: "InsufficientBalance",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidAmount",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidBatchSize",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidConfigHub",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidHouseId",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidInitialization",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidInput",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidSequenceId",
          inputs: []
        },
        {
          type: "error",
          name: "NotEmergencyAdmin",
          inputs: []
        },
        {
          type: "error",
          name: "NotInitializing",
          inputs: []
        },
        {
          type: "error",
          name: "OnlySelfCallAllowed",
          inputs: []
        },
        {
          type: "error",
          name: "PaymentTokenRotationNotAllowed",
          inputs: [
            {
              name: "cachedToken",
              type: "address",
              internalType: "address"
            },
            {
              name: "configToken",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ReentrancyGuardReentrantCall",
          inputs: []
        },
        {
          type: "error",
          name: "SafeERC20FailedOperation",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "TimelockNotSet",
          inputs: []
        },
        {
          type: "error",
          name: "TimelockZeroAddress",
          inputs: []
        },
        {
          type: "error",
          name: "UUPSUnauthorizedCallContext",
          inputs: []
        },
        {
          type: "error",
          name: "UUPSUnsupportedProxiableUUID",
          inputs: [
            {
              name: "slot",
              type: "bytes32",
              internalType: "bytes32"
            }
          ]
        },
        {
          type: "error",
          name: "UnauthorizedAccess",
          inputs: [
            {
              name: "caller",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UnauthorizedTimelock",
          inputs: [
            {
              name: "caller",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UnauthorizedUpgrade",
          inputs: [
            {
              name: "caller",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockCodehashMismatch",
          inputs: [
            {
              name: "candidate",
              type: "address",
              internalType: "address"
            },
            {
              name: "actual",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "expected",
              type: "bytes32",
              internalType: "bytes32"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockDelayOutOfRange",
          inputs: [
            {
              name: "providedDelay",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "minAllowed",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "maxAllowed",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockDelayReadFailed",
          inputs: [
            {
              name: "timelock",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockMustBeContract",
          inputs: [
            {
              name: "candidate",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockNotStandard",
          inputs: [
            {
              name: "timelock",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ZeroAddress",
          inputs: []
        }
      ]
    };
  }
});

// src/abi/TradeContract.json
var require_TradeContract = __commonJS({
  "src/abi/TradeContract.json"(exports2, module2) {
    module2.exports = {
      contractName: "TradeContract",
      version: "0.0.0",
      exportedFrom: "8320706",
      exportedAt: "2026-05-15T06:54:24Z",
      abi: [
        {
          type: "constructor",
          inputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "COMPLIANCE_OFFICER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "EMERGENCY_WITHDRAWER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "GOVERNANCE_ADMIN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "OPERATIONS_MANAGER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "OPERATOR_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "PAUSE_GUARDIAN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "RENT_ADMIN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "SYSTEM_CONFIG_MANAGER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "UPGRADER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "UPGRADE_INTERFACE_VERSION",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "string",
              internalType: "string"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "accessHub",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "contract IAccessHub"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "adjustEscrowMigrationExpectedCounts",
          inputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "pure"
        },
        {
          type: "function",
          name: "blacklist",
          inputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "buyOrder",
          inputs: [
            {
              name: "sellOrderId",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "buyOrderWithPermit",
          inputs: [
            {
              name: "sellOrderId",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "deadline",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "v",
              type: "uint8",
              internalType: "uint8"
            },
            {
              name: "r",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "s",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "cancelOrder",
          inputs: [
            {
              name: "orderId",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "commitEscrowMigrationManifest",
          inputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          outputs: [],
          stateMutability: "pure"
        },
        {
          type: "function",
          name: "complianceEnabled",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "complianceRegistry",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "contract IComplianceRegistry"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "configHub",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "contract IConfigHub"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "cooldownPeriod",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "createBuyOrder",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            },
            {
              name: "propertyId",
              type: "string",
              internalType: "string"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "price",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [
            {
              name: "orderId",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "createBuyOrderWithPermit",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            },
            {
              name: "propertyId",
              type: "string",
              internalType: "string"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "price",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "deadline",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "v",
              type: "uint8",
              internalType: "uint8"
            },
            {
              name: "r",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "s",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          outputs: [
            {
              name: "orderId",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "createSellOrder",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            },
            {
              name: "propertyId",
              type: "string",
              internalType: "string"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "price",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [
            {
              name: "orderId",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "createSellOrderWithPermit",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            },
            {
              name: "propertyId",
              type: "string",
              internalType: "string"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "price",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "deadline",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "v",
              type: "uint8",
              internalType: "uint8"
            },
            {
              name: "r",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "s",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          outputs: [
            {
              name: "orderId",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "emergencyWithdraw",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            },
            {
              name: "to",
              type: "address",
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "finalizeEscrowMigration",
          inputs: [],
          outputs: [],
          stateMutability: "pure"
        },
        {
          type: "function",
          name: "getEscrowStatus",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "liability",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "balance",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "withdrawable",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "initialize",
          inputs: [
            {
              name: "_accessHub",
              type: "address",
              internalType: "address"
            },
            {
              name: "_configHub",
              type: "address",
              internalType: "address"
            },
            {
              name: "_userRegistry",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "maxTradeAmount",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "migrateLegacyBuyOrdersBatch",
          inputs: [
            {
              name: "",
              type: "uint256[]",
              internalType: "uint256[]"
            }
          ],
          outputs: [],
          stateMutability: "pure"
        },
        {
          type: "function",
          name: "migrateLegacySellOrdersBatch",
          inputs: [
            {
              name: "",
              type: "uint256[]",
              internalType: "uint256[]"
            }
          ],
          outputs: [],
          stateMutability: "pure"
        },
        {
          type: "function",
          name: "minTradeAmount",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "orders",
          inputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [
            {
              name: "id",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "creator",
              type: "address",
              internalType: "address"
            },
            {
              name: "token",
              type: "address",
              internalType: "address"
            },
            {
              name: "propertyId",
              type: "string",
              internalType: "string"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "price",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "isSellOrder",
              type: "bool",
              internalType: "bool"
            },
            {
              name: "active",
              type: "bool",
              internalType: "bool"
            },
            {
              name: "createdAt",
              type: "uint40",
              internalType: "uint40"
            },
            {
              name: "feeBps",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "paymentToken",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "pause",
          inputs: [],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "paused",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "propertyTokenFactory",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "proxiableUUID",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "refreshTreasuryCache",
          inputs: [],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "reopenEscrowMigration",
          inputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "pure"
        },
        {
          type: "function",
          name: "sealEscrowMigration",
          inputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          outputs: [],
          stateMutability: "pure"
        },
        {
          type: "function",
          name: "sellOrder",
          inputs: [
            {
              name: "buyOrderId",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "sellOrderWithPermit",
          inputs: [
            {
              name: "buyOrderId",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "deadline",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "v",
              type: "uint8",
              internalType: "uint8"
            },
            {
              name: "r",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "s",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "setBlacklist",
          inputs: [
            {
              name: "account",
              type: "address",
              internalType: "address"
            },
            {
              name: "status",
              type: "bool",
              internalType: "bool"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "setComplianceEnabled",
          inputs: [
            {
              name: "_enabled",
              type: "bool",
              internalType: "bool"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "setComplianceRegistry",
          inputs: [
            {
              name: "_complianceRegistry",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "setCooldownPeriod",
          inputs: [
            {
              name: "_cooldown",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "setMaxTradeAmount",
          inputs: [
            {
              name: "_max",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "setMinTradeAmount",
          inputs: [
            {
              name: "_min",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "setPropertyTokenFactory",
          inputs: [
            {
              name: "factory",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "setUpgradeTimelock",
          inputs: [
            {
              name: "newTimelock",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "startEscrowMigration",
          inputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "pure"
        },
        {
          type: "function",
          name: "treasury",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "unpause",
          inputs: [],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "upgradeTimelock",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "upgradeToAndCall",
          inputs: [
            {
              name: "newImplementation",
              type: "address",
              internalType: "address"
            },
            {
              name: "data",
              type: "bytes",
              internalType: "bytes"
            }
          ],
          outputs: [],
          stateMutability: "payable"
        },
        {
          type: "function",
          name: "userActiveOrderCount",
          inputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "userRegistry",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "contract IUserRegistry"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "event",
          name: "AddressBlacklisted",
          inputs: [
            {
              name: "account",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "status",
              type: "bool",
              indexed: true,
              internalType: "bool"
            },
            {
              name: "updateTime",
              type: "uint40",
              indexed: true,
              internalType: "uint40"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "ComplianceEnabledSet",
          inputs: [
            {
              name: "enabled",
              type: "bool",
              indexed: true,
              internalType: "bool"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "ComplianceRegistrySet",
          inputs: [
            {
              name: "complianceRegistry",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "ConfigHubMigrated",
          inputs: [
            {
              name: "oldConfigHub",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "newConfigHub",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "caller",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "CooldownPeriodUpdated",
          inputs: [
            {
              name: "oldPeriod",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "newPeriod",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "updateTime",
              type: "uint40",
              indexed: true,
              internalType: "uint40"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "EmergencyWithdraw",
          inputs: [
            {
              name: "token",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "to",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "timestamp",
              type: "uint40",
              indexed: false,
              internalType: "uint40"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "EscrowMigrationExpectedAdjusted",
          inputs: [
            {
              name: "expectedActiveBuyOrders",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "expectedActiveSellOrders",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "currentMigratedBuyOrders",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "currentMigratedSellOrders",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "revision",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "operator",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "timestamp",
              type: "uint40",
              indexed: false,
              internalType: "uint40"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "EscrowMigrationFinalized",
          inputs: [
            {
              name: "expectedActiveBuyOrders",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "migratedActiveBuyOrders",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "expectedActiveSellOrders",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "migratedActiveSellOrders",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "operator",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "timestamp",
              type: "uint40",
              indexed: false,
              internalType: "uint40"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "EscrowMigrationManifestCommitted",
          inputs: [
            {
              name: "expectedActiveBuyOrders",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "expectedActiveSellOrders",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "manifestDigest",
              type: "bytes32",
              indexed: true,
              internalType: "bytes32"
            },
            {
              name: "revision",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "operator",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "timestamp",
              type: "uint40",
              indexed: false,
              internalType: "uint40"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "EscrowMigrationReopened",
          inputs: [
            {
              name: "expectedActiveBuyOrders",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "expectedActiveSellOrders",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "currentMigratedBuyOrders",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "currentMigratedSellOrders",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "revision",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "operator",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "timestamp",
              type: "uint40",
              indexed: false,
              internalType: "uint40"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "EscrowMigrationSealed",
          inputs: [
            {
              name: "manifestDigest",
              type: "bytes32",
              indexed: true,
              internalType: "bytes32"
            },
            {
              name: "reviewDigest",
              type: "bytes32",
              indexed: false,
              internalType: "bytes32"
            },
            {
              name: "revision",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "operator",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "timestamp",
              type: "uint40",
              indexed: false,
              internalType: "uint40"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "EscrowMigrationStarted",
          inputs: [
            {
              name: "expectedActiveBuyOrders",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "expectedActiveSellOrders",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "operator",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "timestamp",
              type: "uint40",
              indexed: false,
              internalType: "uint40"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "FeePaid",
          inputs: [
            {
              name: "orderId",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "payer",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "token",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "treasury",
              type: "address",
              indexed: false,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "Initialized",
          inputs: [
            {
              name: "version",
              type: "uint64",
              indexed: false,
              internalType: "uint64"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "LegacyBuyOrderEscrowMigrated",
          inputs: [
            {
              name: "orderId",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "paymentToken",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "grossEscrow",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "operator",
              type: "address",
              indexed: false,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "LegacySellOrderEscrowMigrated",
          inputs: [
            {
              name: "orderId",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "escrowToken",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "escrowAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "operator",
              type: "address",
              indexed: false,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "MaxTradeAmountUpdated",
          inputs: [
            {
              name: "oldAmount",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "newAmount",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "updateTime",
              type: "uint40",
              indexed: true,
              internalType: "uint40"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "MinTradeAmountUpdated",
          inputs: [
            {
              name: "oldAmount",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "newAmount",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "updateTime",
              type: "uint40",
              indexed: true,
              internalType: "uint40"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "OrderCancelled",
          inputs: [
            {
              name: "orderId",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "creator",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "remainingAmount",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "timestamp",
              type: "uint40",
              indexed: false,
              internalType: "uint40"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "OrderCreated",
          inputs: [
            {
              name: "orderId",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "creator",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "token",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "propertyId",
              type: "string",
              indexed: false,
              internalType: "string"
            },
            {
              name: "amount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "price",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "isSellOrder",
              type: "bool",
              indexed: false,
              internalType: "bool"
            },
            {
              name: "feeBps",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "paymentToken",
              type: "address",
              indexed: false,
              internalType: "address"
            },
            {
              name: "timestamp",
              type: "uint40",
              indexed: false,
              internalType: "uint40"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "OrderExecuted",
          inputs: [
            {
              name: "orderId",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "maker",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "taker",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "token",
              type: "address",
              indexed: false,
              internalType: "address"
            },
            {
              name: "propertyId",
              type: "string",
              indexed: false,
              internalType: "string"
            },
            {
              name: "matchedAmount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "price",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "isSellOrder",
              type: "bool",
              indexed: false,
              internalType: "bool"
            },
            {
              name: "fee",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "paymentToken",
              type: "address",
              indexed: false,
              internalType: "address"
            },
            {
              name: "timestamp",
              type: "uint40",
              indexed: false,
              internalType: "uint40"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "Paused",
          inputs: [
            {
              name: "account",
              type: "address",
              indexed: false,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "PropertyTokenFactoryUpdated",
          inputs: [
            {
              name: "oldFactory",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "newFactory",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "caller",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "TreasuryCacheRefreshed",
          inputs: [
            {
              name: "oldTreasury",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "newTreasury",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "caller",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "Unpaused",
          inputs: [
            {
              name: "account",
              type: "address",
              indexed: false,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "UpgradeTimelockUpdated",
          inputs: [
            {
              name: "previousTimelock",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "newTimelock",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "Upgraded",
          inputs: [
            {
              name: "implementation",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "error",
          name: "AddressEmptyCode",
          inputs: [
            {
              name: "target",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "AddressInsufficientBalance",
          inputs: [
            {
              name: "account",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "AmountAboveMaximum",
          inputs: [
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "max",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "AmountBelowMinimum",
          inputs: [
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "min",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "Blacklisted",
          inputs: [
            {
              name: "account",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ComplianceRejected",
          inputs: [
            {
              name: "reason",
              type: "bytes32",
              internalType: "bytes32"
            }
          ]
        },
        {
          type: "error",
          name: "ConfigHubUnavailable",
          inputs: []
        },
        {
          type: "error",
          name: "ConfigHubUnchanged",
          inputs: []
        },
        {
          type: "error",
          name: "CooldownActive",
          inputs: [
            {
              name: "user",
              type: "address",
              internalType: "address"
            },
            {
              name: "availableAt",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "ERC1967InvalidImplementation",
          inputs: [
            {
              name: "implementation",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ERC1967NonPayable",
          inputs: []
        },
        {
          type: "error",
          name: "EmergencyWithdrawFailed",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "EnforcedPause",
          inputs: []
        },
        {
          type: "error",
          name: "EscrowLiabilityUnderflow",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            },
            {
              name: "currentLiability",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "EscrowMigrationAlreadyCompleted",
          inputs: []
        },
        {
          type: "error",
          name: "EscrowMigrationAlreadySealed",
          inputs: []
        },
        {
          type: "error",
          name: "EscrowMigrationAlreadyStarted",
          inputs: []
        },
        {
          type: "error",
          name: "EscrowMigrationCountMismatch",
          inputs: [
            {
              name: "expectedBuy",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "actualBuy",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "expectedSell",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "actualSell",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "EscrowMigrationExpectedBelowCurrent",
          inputs: [
            {
              name: "expectedBuy",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "currentBuy",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "expectedSell",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "currentSell",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "EscrowMigrationManifestDigestMismatch",
          inputs: [
            {
              name: "provided",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "expected",
              type: "bytes32",
              internalType: "bytes32"
            }
          ]
        },
        {
          type: "error",
          name: "EscrowMigrationManifestDigestRequired",
          inputs: []
        },
        {
          type: "error",
          name: "EscrowMigrationManifestMismatch",
          inputs: [
            {
              name: "expectedBuy",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "preparedBuy",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "expectedSell",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "preparedSell",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "EscrowMigrationManifestNotPrepared",
          inputs: []
        },
        {
          type: "error",
          name: "EscrowMigrationNotCompleted",
          inputs: []
        },
        {
          type: "error",
          name: "EscrowMigrationNotSealed",
          inputs: []
        },
        {
          type: "error",
          name: "EscrowMigrationNotStarted",
          inputs: []
        },
        {
          type: "error",
          name: "EscrowMigrationOrderInvalid",
          inputs: [
            {
              name: "orderId",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "EscrowMigrationPendingForOrder",
          inputs: [
            {
              name: "orderId",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "EscrowMigrationReviewDigestRequired",
          inputs: []
        },
        {
          type: "error",
          name: "EscrowProtectedBalance",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            },
            {
              name: "requested",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "withdrawable",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "liability",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "ExpectedPause",
          inputs: []
        },
        {
          type: "error",
          name: "FailedInnerCall",
          inputs: []
        },
        {
          type: "error",
          name: "InsufficientAllowance",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            },
            {
              name: "owner",
              type: "address",
              internalType: "address"
            },
            {
              name: "need",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "have",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "InvalidAddress",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidConfigHub",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidInitialization",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidMaxAmount",
          inputs: [
            {
              name: "max",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "min",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "InvalidMinAmount",
          inputs: [
            {
              name: "min",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "max",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "InvalidOrderType",
          inputs: [
            {
              name: "orderId",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "expected",
              type: "bool",
              internalType: "bool"
            },
            {
              name: "actual",
              type: "bool",
              internalType: "bool"
            }
          ]
        },
        {
          type: "error",
          name: "InvalidPrice",
          inputs: [
            {
              name: "price",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "InvalidPropertyBinding",
          inputs: [
            {
              name: "propertyId",
              type: "string",
              internalType: "string"
            },
            {
              name: "providedToken",
              type: "address",
              internalType: "address"
            },
            {
              name: "expectedToken",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "InvalidPropertyTokenFactory",
          inputs: [
            {
              name: "factory",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "InvalidTokenDecimals",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            },
            {
              name: "decimals",
              type: "uint8",
              internalType: "uint8"
            }
          ]
        },
        {
          type: "error",
          name: "KYCRequired",
          inputs: [
            {
              name: "user",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "MathOverflowedMulDiv",
          inputs: []
        },
        {
          type: "error",
          name: "MissingRole",
          inputs: [
            {
              name: "role",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "caller",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "NotAdmin",
          inputs: [
            {
              name: "caller",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "NotInitializing",
          inputs: []
        },
        {
          type: "error",
          name: "NotOrderCreator",
          inputs: [
            {
              name: "caller",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "NotUpgrader",
          inputs: [
            {
              name: "caller",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "OrderNotActive",
          inputs: [
            {
              name: "orderId",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "PaymentTokenUnset",
          inputs: []
        },
        {
          type: "error",
          name: "PropertyTokenFactoryUnset",
          inputs: []
        },
        {
          type: "error",
          name: "ReentrancyGuardReentrantCall",
          inputs: []
        },
        {
          type: "error",
          name: "SafeERC20FailedOperation",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "TimelockNotSet",
          inputs: []
        },
        {
          type: "error",
          name: "TimelockZeroAddress",
          inputs: []
        },
        {
          type: "error",
          name: "TokenDecimalsCallFailed",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "TooManyActiveOrders",
          inputs: [
            {
              name: "user",
              type: "address",
              internalType: "address"
            },
            {
              name: "current",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "max",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "TreasuryUnchanged",
          inputs: []
        },
        {
          type: "error",
          name: "UUPSUnauthorizedCallContext",
          inputs: []
        },
        {
          type: "error",
          name: "UUPSUnsupportedProxiableUUID",
          inputs: [
            {
              name: "slot",
              type: "bytes32",
              internalType: "bytes32"
            }
          ]
        },
        {
          type: "error",
          name: "UnauthorizedTimelock",
          inputs: [
            {
              name: "caller",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockCodehashMismatch",
          inputs: [
            {
              name: "candidate",
              type: "address",
              internalType: "address"
            },
            {
              name: "actual",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "expected",
              type: "bytes32",
              internalType: "bytes32"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockDelayOutOfRange",
          inputs: [
            {
              name: "providedDelay",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "minAllowed",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "maxAllowed",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockDelayReadFailed",
          inputs: [
            {
              name: "timelock",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockMustBeContract",
          inputs: [
            {
              name: "candidate",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockNotStandard",
          inputs: [
            {
              name: "timelock",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ZeroGrossOrder",
          inputs: [
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "price",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        }
      ]
    };
  }
});

// src/abi/Treasury.json
var require_Treasury = __commonJS({
  "src/abi/Treasury.json"(exports2, module2) {
    module2.exports = {
      contractName: "Treasury",
      version: "0.0.0",
      exportedFrom: "8320706",
      exportedAt: "2026-05-15T06:54:24Z",
      abi: [
        {
          type: "constructor",
          inputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "COMPLIANCE_OFFICER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "DEFAULT_ADMIN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "EMERGENCY_WITHDRAWER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "GOVERNANCE_ADMIN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "OPERATIONS_MANAGER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "OPERATOR_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "PAUSE_GUARDIAN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "RENT_ADMIN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "SYSTEM_CONFIG_MANAGER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "UPGRADER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "UPGRADE_INTERFACE_VERSION",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "string",
              internalType: "string"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "accessHub",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "contract IAccessHub"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "adminWithdraw",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "recipient",
              type: "address",
              internalType: "address"
            },
            {
              name: "reason",
              type: "string",
              internalType: "string"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "checkAndLogSystemConfig",
          inputs: [],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "configHub",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "contract IConfigHub"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "depositFromPropertyToken",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "source",
              type: "string",
              internalType: "string"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "emergencyResetNonce",
          inputs: [
            {
              name: "user",
              type: "address",
              internalType: "address"
            },
            {
              name: "newNonce",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "emergencyWithdraw",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "recipient",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "executeStrategy",
          inputs: [
            {
              name: "strategyName",
              type: "string",
              internalType: "string"
            },
            {
              name: "token",
              type: "address",
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "data",
              type: "bytes",
              internalType: "bytes"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "executeStrategyWithNonce",
          inputs: [
            {
              name: "strategyName",
              type: "string",
              internalType: "string"
            },
            {
              name: "token",
              type: "address",
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "data",
              type: "bytes",
              internalType: "bytes"
            },
            {
              name: "nonce",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "getAllStrategyNames",
          inputs: [],
          outputs: [
            {
              name: "names",
              type: "string[]",
              internalType: "string[]"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getBalance",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "balance",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getNonce",
          inputs: [
            {
              name: "user",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "nonce",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getStrategyAddress",
          inputs: [
            {
              name: "strategyName",
              type: "string",
              internalType: "string"
            }
          ],
          outputs: [
            {
              name: "strategyAddress",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getStrategyByIndex",
          inputs: [
            {
              name: "index",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [
            {
              name: "strategyName",
              type: "string",
              internalType: "string"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getStrategyCount",
          inputs: [],
          outputs: [
            {
              name: "count",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getStrategyInfo",
          inputs: [
            {
              name: "strategyName",
              type: "string",
              internalType: "string"
            }
          ],
          outputs: [
            {
              name: "strategyAddress",
              type: "address",
              internalType: "address"
            },
            {
              name: "isActive",
              type: "bool",
              internalType: "bool"
            },
            {
              name: "totalExecuted",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "lastExecutionTime",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "initialize",
          inputs: [
            {
              name: "_accessHub",
              type: "address",
              internalType: "address"
            },
            {
              name: "_configHub",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "nonces",
          inputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "owner",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "pause",
          inputs: [],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "paused",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "proxiableUUID",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "recordIncoming",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "source",
              type: "string",
              internalType: "string"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "registerStrategy",
          inputs: [
            {
              name: "strategyName",
              type: "string",
              internalType: "string"
            },
            {
              name: "strategyAddress",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "removeStrategy",
          inputs: [
            {
              name: "strategyName",
              type: "string",
              internalType: "string"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "renounceOwnership",
          inputs: [],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "setUpgradeTimelock",
          inputs: [
            {
              name: "newTimelock",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "strategies",
          inputs: [
            {
              name: "",
              type: "string",
              internalType: "string"
            }
          ],
          outputs: [
            {
              name: "strategyAddress",
              type: "address",
              internalType: "address"
            },
            {
              name: "isActive",
              type: "bool",
              internalType: "bool"
            },
            {
              name: "totalExecuted",
              type: "uint88",
              internalType: "uint88"
            },
            {
              name: "lastExecutionTime",
              type: "uint32",
              internalType: "uint32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "strategyExists",
          inputs: [
            {
              name: "strategyName",
              type: "string",
              internalType: "string"
            }
          ],
          outputs: [
            {
              name: "exists",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "strategyNames",
          inputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [
            {
              name: "",
              type: "string",
              internalType: "string"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "syncBalance",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "systemConfig",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "tokenBalances",
          inputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "transferOwnership",
          inputs: [
            {
              name: "newOwner",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "unpause",
          inputs: [],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "upgradeTimelock",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "upgradeToAndCall",
          inputs: [
            {
              name: "newImplementation",
              type: "address",
              internalType: "address"
            },
            {
              name: "data",
              type: "bytes",
              internalType: "bytes"
            }
          ],
          outputs: [],
          stateMutability: "payable"
        },
        {
          type: "function",
          name: "validateSystemConfig",
          inputs: [],
          outputs: [
            {
              name: "isValid",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "version",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "string",
              internalType: "string"
            }
          ],
          stateMutability: "pure"
        },
        {
          type: "event",
          name: "AdminActionExecuted",
          inputs: [
            {
              name: "admin",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "action",
              type: "string",
              indexed: false,
              internalType: "string"
            },
            {
              name: "data",
              type: "bytes",
              indexed: false,
              internalType: "bytes"
            },
            {
              name: "timestamp",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "AdminWithdrawal",
          inputs: [
            {
              name: "token",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "recipient",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "reason",
              type: "string",
              indexed: false,
              internalType: "string"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "BalanceSynced",
          inputs: [
            {
              name: "token",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "oldBalance",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "newBalance",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "timestamp",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "EmergencyWithdraw",
          inputs: [
            {
              name: "token",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "recipient",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "caller",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "ExternalFundsRecorded",
          inputs: [
            {
              name: "token",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "source",
              type: "string",
              indexed: false,
              internalType: "string"
            },
            {
              name: "caller",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "FundsDeposited",
          inputs: [
            {
              name: "token",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "source",
              type: "string",
              indexed: false,
              internalType: "string"
            },
            {
              name: "from",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "Initialized",
          inputs: [
            {
              name: "version",
              type: "uint64",
              indexed: false,
              internalType: "uint64"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "NonceReset",
          inputs: [
            {
              name: "user",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "oldNonce",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "newNonce",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "admin",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "OwnershipTransferred",
          inputs: [
            {
              name: "previousOwner",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "newOwner",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "Paused",
          inputs: [
            {
              name: "account",
              type: "address",
              indexed: false,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "StrategyExecuted",
          inputs: [
            {
              name: "strategyName",
              type: "string",
              indexed: true,
              internalType: "string"
            },
            {
              name: "token",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "amount",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            },
            {
              name: "success",
              type: "bool",
              indexed: false,
              internalType: "bool"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "StrategyRegistered",
          inputs: [
            {
              name: "strategyName",
              type: "string",
              indexed: true,
              internalType: "string"
            },
            {
              name: "strategyAddress",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "StrategyRemoved",
          inputs: [
            {
              name: "strategyName",
              type: "string",
              indexed: true,
              internalType: "string"
            },
            {
              name: "strategyAddress",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "SystemConfigValidated",
          inputs: [
            {
              name: "configHub",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "isValid",
              type: "bool",
              indexed: true,
              internalType: "bool"
            },
            {
              name: "timestamp",
              type: "uint256",
              indexed: true,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "Unpaused",
          inputs: [
            {
              name: "account",
              type: "address",
              indexed: false,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "UpgradeTimelockUpdated",
          inputs: [
            {
              name: "previousTimelock",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "newTimelock",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "Upgraded",
          inputs: [
            {
              name: "implementation",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "error",
          name: "AddressEmptyCode",
          inputs: [
            {
              name: "target",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "AddressInsufficientBalance",
          inputs: [
            {
              name: "account",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ConfigHubUnavailable",
          inputs: []
        },
        {
          type: "error",
          name: "ConfigHubUnchanged",
          inputs: []
        },
        {
          type: "error",
          name: "ERC1967InvalidImplementation",
          inputs: [
            {
              name: "implementation",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ERC1967NonPayable",
          inputs: []
        },
        {
          type: "error",
          name: "EnforcedPause",
          inputs: []
        },
        {
          type: "error",
          name: "ExpectedPause",
          inputs: []
        },
        {
          type: "error",
          name: "FailedInnerCall",
          inputs: []
        },
        {
          type: "error",
          name: "InsufficientBalance",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            },
            {
              name: "requested",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "available",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "InvalidAccessHubAddress",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidAmount",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidConfigHub",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidConfigHubAddress",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidIndex",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidInitialization",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidNonce",
          inputs: [
            {
              name: "provided",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "expected",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "InvalidStrategyAddress",
          inputs: [
            {
              name: "strategyAddress",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "LedgerUpdateExceedsActual",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            },
            {
              name: "expected",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "actual",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "MissingRole",
          inputs: [
            {
              name: "role",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "caller",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "NonceJumpTooLarge",
          inputs: [
            {
              name: "newNonce",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "currentNonce",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "NotInitializing",
          inputs: []
        },
        {
          type: "error",
          name: "OwnableInvalidOwner",
          inputs: [
            {
              name: "owner",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "OwnableUnauthorizedAccount",
          inputs: [
            {
              name: "account",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ReentrancyGuardReentrantCall",
          inputs: []
        },
        {
          type: "error",
          name: "SafeERC20FailedOperation",
          inputs: [
            {
              name: "token",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "StrategyAlreadyExists",
          inputs: [
            {
              name: "strategyName",
              type: "string",
              internalType: "string"
            }
          ]
        },
        {
          type: "error",
          name: "StrategyExecutionFailed",
          inputs: [
            {
              name: "reason",
              type: "string",
              internalType: "string"
            }
          ]
        },
        {
          type: "error",
          name: "StrategyNotActive",
          inputs: [
            {
              name: "strategyName",
              type: "string",
              internalType: "string"
            }
          ]
        },
        {
          type: "error",
          name: "StrategyNotFound",
          inputs: [
            {
              name: "strategyName",
              type: "string",
              internalType: "string"
            }
          ]
        },
        {
          type: "error",
          name: "TimelockNotSet",
          inputs: []
        },
        {
          type: "error",
          name: "TimelockZeroAddress",
          inputs: []
        },
        {
          type: "error",
          name: "UUPSUnauthorizedCallContext",
          inputs: []
        },
        {
          type: "error",
          name: "UUPSUnsupportedProxiableUUID",
          inputs: [
            {
              name: "slot",
              type: "bytes32",
              internalType: "bytes32"
            }
          ]
        },
        {
          type: "error",
          name: "UnauthorizedStrategy",
          inputs: [
            {
              name: "strategyAddress",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UnauthorizedTimelock",
          inputs: [
            {
              name: "caller",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockCodehashMismatch",
          inputs: [
            {
              name: "candidate",
              type: "address",
              internalType: "address"
            },
            {
              name: "actual",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "expected",
              type: "bytes32",
              internalType: "bytes32"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockDelayOutOfRange",
          inputs: [
            {
              name: "providedDelay",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "minAllowed",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "maxAllowed",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockDelayReadFailed",
          inputs: [
            {
              name: "timelock",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockMustBeContract",
          inputs: [
            {
              name: "candidate",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockNotStandard",
          inputs: [
            {
              name: "timelock",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ZeroAddress",
          inputs: []
        }
      ]
    };
  }
});

// src/abi/UserRegistry.json
var require_UserRegistry = __commonJS({
  "src/abi/UserRegistry.json"(exports2, module2) {
    module2.exports = {
      contractName: "UserRegistry",
      version: "0.0.0",
      exportedFrom: "1a27102",
      exportedAt: "2026-05-29T07:54:00Z",
      abi: [
        {
          type: "constructor",
          inputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "COMPLIANCE_OFFICER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "DEFAULT_ADMIN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "EMERGENCY_WITHDRAWER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "GOVERNANCE_ADMIN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "MAX_BATCH_SIZE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "OPERATIONS_MANAGER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "OPERATOR_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "PAUSE_GUARDIAN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "RENT_ADMIN_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "SYSTEM_CONFIG_MANAGER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "UPGRADER_ROLE",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "UPGRADE_INTERFACE_VERSION",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "string",
              internalType: "string"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "accessHub",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "approveKYC",
          inputs: [
            {
              name: "user",
              type: "address",
              internalType: "address"
            },
            {
              name: "riskLevel",
              type: "uint8",
              internalType: "enum IUserRegistry.RiskLevel"
            },
            {
              name: "countryCode",
              type: "uint16",
              internalType: "uint16"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "approvedUsers",
          inputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "batchCheckKYC",
          inputs: [
            {
              name: "users",
              type: "address[]",
              internalType: "address[]"
            }
          ],
          outputs: [
            {
              name: "",
              type: "bool[]",
              internalType: "bool[]"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "cleanupExpiredUsers",
          inputs: [
            {
              name: "maxCleanupCount",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "getApprovedUsersCount",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "getUserProfile",
          inputs: [
            {
              name: "user",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "tuple",
              internalType: "struct IUserRegistry.UserProfile",
              components: [
                {
                  name: "userAddress",
                  type: "address",
                  internalType: "address"
                },
                {
                  name: "kycStatus",
                  type: "uint8",
                  internalType: "enum IUserRegistry.KYCStatus"
                },
                {
                  name: "investmentLimit",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "riskLevel",
                  type: "uint8",
                  internalType: "enum IUserRegistry.RiskLevel"
                },
                {
                  name: "kycCompletedAt",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "kycExpiresAt",
                  type: "uint256",
                  internalType: "uint256"
                },
                {
                  name: "kycPassedV2",
                  type: "bool",
                  internalType: "bool"
                },
                {
                  name: "investorType",
                  type: "uint8",
                  internalType: "uint8"
                },
                {
                  name: "countryCode",
                  type: "uint16",
                  internalType: "uint16"
                },
                {
                  name: "expiryV2",
                  type: "uint64",
                  internalType: "uint64"
                }
              ]
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "hasUpgraderRole",
          inputs: [
            {
              name: "account",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "initialize",
          inputs: [
            {
              name: "_accessHub",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "isEligibleForInvestment",
          inputs: [
            {
              name: "user",
              type: "address",
              internalType: "address"
            },
            {
              name: "assetId",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          outputs: [
            {
              name: "allowed",
              type: "bool",
              internalType: "bool"
            },
            {
              name: "reason",
              type: "string",
              internalType: "string"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "isKYCApproved",
          inputs: [
            {
              name: "user",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "proxiableUUID",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "bytes32",
              internalType: "bytes32"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "rejectKYC",
          inputs: [
            {
              name: "user",
              type: "address",
              internalType: "address"
            },
            {
              name: "reason",
              type: "string",
              internalType: "string"
            },
            {
              name: "countryCode",
              type: "uint16",
              internalType: "uint16"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "riskLimits",
          inputs: [
            {
              name: "",
              type: "uint8",
              internalType: "enum IUserRegistry.RiskLevel"
            }
          ],
          outputs: [
            {
              name: "",
              type: "uint256",
              internalType: "uint256"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "setUpgradeTimelock",
          inputs: [
            {
              name: "newTimelock",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "setUserProfile",
          inputs: [
            {
              name: "user",
              type: "address",
              internalType: "address"
            },
            {
              name: "kycPassed",
              type: "bool",
              internalType: "bool"
            },
            {
              name: "riskLevel",
              type: "uint8",
              internalType: "uint8"
            },
            {
              name: "countryCode",
              type: "uint16",
              internalType: "uint16"
            },
            {
              name: "investorType",
              type: "uint8",
              internalType: "uint8"
            },
            {
              name: "expiry",
              type: "uint64",
              internalType: "uint64"
            }
          ],
          outputs: [],
          stateMutability: "nonpayable"
        },
        {
          type: "function",
          name: "upgradeTimelock",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "upgradeToAndCall",
          inputs: [
            {
              name: "newImplementation",
              type: "address",
              internalType: "address"
            },
            {
              name: "data",
              type: "bytes",
              internalType: "bytes"
            }
          ],
          outputs: [],
          stateMutability: "payable"
        },
        {
          type: "function",
          name: "userProfiles",
          inputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "userAddress",
              type: "address",
              internalType: "address"
            },
            {
              name: "kycStatus",
              type: "uint8",
              internalType: "enum IUserRegistry.KYCStatus"
            },
            {
              name: "investmentLimit",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "riskLevel",
              type: "uint8",
              internalType: "enum IUserRegistry.RiskLevel"
            },
            {
              name: "kycCompletedAt",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "kycExpiresAt",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "kycPassedV2",
              type: "bool",
              internalType: "bool"
            },
            {
              name: "investorType",
              type: "uint8",
              internalType: "uint8"
            },
            {
              name: "countryCode",
              type: "uint16",
              internalType: "uint16"
            },
            {
              name: "expiryV2",
              type: "uint64",
              internalType: "uint64"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "function",
          name: "version",
          inputs: [],
          outputs: [
            {
              name: "",
              type: "string",
              internalType: "string"
            }
          ],
          stateMutability: "pure"
        },
        {
          type: "function",
          name: "whitelistedUsers",
          inputs: [
            {
              name: "",
              type: "address",
              internalType: "address"
            }
          ],
          outputs: [
            {
              name: "",
              type: "bool",
              internalType: "bool"
            }
          ],
          stateMutability: "view"
        },
        {
          type: "event",
          name: "BatchUsersCleaned",
          inputs: [
            {
              name: "cleanedCount",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            },
            {
              name: "timestamp",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "Initialized",
          inputs: [
            {
              name: "version",
              type: "uint64",
              indexed: false,
              internalType: "uint64"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "KYCApproved",
          inputs: [
            {
              name: "user",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "riskLevel",
              type: "uint8",
              indexed: false,
              internalType: "enum IUserRegistry.RiskLevel"
            },
            {
              name: "timestamp",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "KYCRejected",
          inputs: [
            {
              name: "user",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "reason",
              type: "string",
              indexed: false,
              internalType: "string"
            },
            {
              name: "timestamp",
              type: "uint256",
              indexed: false,
              internalType: "uint256"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "UpgradeTimelockUpdated",
          inputs: [
            {
              name: "previousTimelock",
              type: "address",
              indexed: true,
              internalType: "address"
            },
            {
              name: "newTimelock",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "event",
          name: "Upgraded",
          inputs: [
            {
              name: "implementation",
              type: "address",
              indexed: true,
              internalType: "address"
            }
          ],
          anonymous: false
        },
        {
          type: "error",
          name: "AddressEmptyCode",
          inputs: [
            {
              name: "target",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ArrayTooLarge",
          inputs: []
        },
        {
          type: "error",
          name: "ERC1967InvalidImplementation",
          inputs: [
            {
              name: "implementation",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "ERC1967NonPayable",
          inputs: []
        },
        {
          type: "error",
          name: "ExpiryOverflow",
          inputs: []
        },
        {
          type: "error",
          name: "FailedInnerCall",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidAddress",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidImplementation",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidInitialization",
          inputs: []
        },
        {
          type: "error",
          name: "InvalidLimit",
          inputs: []
        },
        {
          type: "error",
          name: "MissingRole",
          inputs: [
            {
              name: "role",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "caller",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "NotInitializing",
          inputs: []
        },
        {
          type: "error",
          name: "ReentrancyGuardReentrantCall",
          inputs: []
        },
        {
          type: "error",
          name: "TimelockNotSet",
          inputs: []
        },
        {
          type: "error",
          name: "TimelockZeroAddress",
          inputs: []
        },
        {
          type: "error",
          name: "UUPSUnauthorizedCallContext",
          inputs: []
        },
        {
          type: "error",
          name: "UUPSUnsupportedProxiableUUID",
          inputs: [
            {
              name: "slot",
              type: "bytes32",
              internalType: "bytes32"
            }
          ]
        },
        {
          type: "error",
          name: "UnauthorizedTimelock",
          inputs: [
            {
              name: "caller",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UnauthorizedUpgrade",
          inputs: [
            {
              name: "account",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockCodehashMismatch",
          inputs: [
            {
              name: "candidate",
              type: "address",
              internalType: "address"
            },
            {
              name: "actual",
              type: "bytes32",
              internalType: "bytes32"
            },
            {
              name: "expected",
              type: "bytes32",
              internalType: "bytes32"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockDelayOutOfRange",
          inputs: [
            {
              name: "providedDelay",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "minAllowed",
              type: "uint256",
              internalType: "uint256"
            },
            {
              name: "maxAllowed",
              type: "uint256",
              internalType: "uint256"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockDelayReadFailed",
          inputs: [
            {
              name: "timelock",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockMustBeContract",
          inputs: [
            {
              name: "candidate",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UpgradeTimelockNotStandard",
          inputs: [
            {
              name: "timelock",
              type: "address",
              internalType: "address"
            }
          ]
        },
        {
          type: "error",
          name: "UserNotApproved",
          inputs: []
        },
        {
          type: "error",
          name: "UserNotFound",
          inputs: []
        },
        {
          type: "error",
          name: "ZeroAccessHub",
          inputs: []
        }
      ]
    };
  }
});

// src/index.ts
var index_exports = {};
__export(index_exports, {
  AccessHubAbi: () => import_AccessHub.default,
  ClaimRegistryAbi: () => import_ClaimRegistry.default,
  ComplianceRegistryAbi: () => import_ComplianceRegistry.default,
  ConfigHubAbi: () => import_ConfigHub.default,
  MockUSDCAbi: () => import_MockUSDC.default,
  MockUSDTAbi: () => import_MockUSDT.default,
  PropertyTokenAbi: () => import_PropertyToken.default,
  PropertyTokenFactoryAbi: () => import_PropertyTokenFactory.default,
  RedemptionManagerAbi: () => import_RedemptionManager.default,
  RedemptionStrategyAbi: () => import_RedemptionStrategy.default,
  RentCustodyContractAbi: () => import_RentCustodyContract.default,
  TradeContractAbi: () => import_TradeContract.default,
  TreasuryAbi: () => import_Treasury.default,
  UserRegistryAbi: () => import_UserRegistry.default,
  getContract: () => getContract,
  getContractAddress: () => getContractAddress,
  getDeployment: () => getDeployment,
  getNativeCurrency: () => getNativeCurrency,
  getNetworkInfo: () => getNetworkInfo,
  getPaymentTokens: () => getPaymentTokens,
  listContracts: () => listContracts
});
module.exports = __toCommonJS(index_exports);

// import("../deployments/**/*/**/*.json") in src/helpers/getContract.ts
var globImport_deployments_json = __glob({
  "../deployments/op-mainnet/10.json": () => Promise.resolve().then(() => __toESM(require__())),
  "../deployments/production/10.json": () => Promise.resolve().then(() => __toESM(require__2()))
});

// import("../abi/**/*.json") in src/helpers/getContract.ts
var globImport_abi_json = __glob({
  "../abi/AccessHub.json": () => Promise.resolve().then(() => __toESM(require_AccessHub())),
  "../abi/ClaimRegistry.json": () => Promise.resolve().then(() => __toESM(require_ClaimRegistry())),
  "../abi/ComplianceRegistry.json": () => Promise.resolve().then(() => __toESM(require_ComplianceRegistry())),
  "../abi/ConfigHub.json": () => Promise.resolve().then(() => __toESM(require_ConfigHub())),
  "../abi/MockUSDC.json": () => Promise.resolve().then(() => __toESM(require_MockUSDC())),
  "../abi/MockUSDT.json": () => Promise.resolve().then(() => __toESM(require_MockUSDT())),
  "../abi/PropertyToken.json": () => Promise.resolve().then(() => __toESM(require_PropertyToken())),
  "../abi/PropertyTokenFactory.json": () => Promise.resolve().then(() => __toESM(require_PropertyTokenFactory())),
  "../abi/RedemptionManager.json": () => Promise.resolve().then(() => __toESM(require_RedemptionManager())),
  "../abi/RedemptionStrategy.json": () => Promise.resolve().then(() => __toESM(require_RedemptionStrategy())),
  "../abi/RentCustodyContract.json": () => Promise.resolve().then(() => __toESM(require_RentCustodyContract())),
  "../abi/TradeContract.json": () => Promise.resolve().then(() => __toESM(require_TradeContract())),
  "../abi/Treasury.json": () => Promise.resolve().then(() => __toESM(require_Treasury())),
  "../abi/UserRegistry.json": () => Promise.resolve().then(() => __toESM(require_UserRegistry()))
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

// src/index.ts
var import_AccessHub = __toESM(require_AccessHub());
var import_ConfigHub = __toESM(require_ConfigHub());
var import_UserRegistry = __toESM(require_UserRegistry());
var import_ComplianceRegistry = __toESM(require_ComplianceRegistry());
var import_ClaimRegistry = __toESM(require_ClaimRegistry());
var import_Treasury = __toESM(require_Treasury());
var import_RedemptionManager = __toESM(require_RedemptionManager());
var import_RedemptionStrategy = __toESM(require_RedemptionStrategy());
var import_TradeContract = __toESM(require_TradeContract());
var import_PropertyToken = __toESM(require_PropertyToken());
var import_PropertyTokenFactory = __toESM(require_PropertyTokenFactory());
var import_RentCustodyContract = __toESM(require_RentCustodyContract());
var import_MockUSDC = __toESM(require_MockUSDC());
var import_MockUSDT = __toESM(require_MockUSDT());
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AccessHubAbi,
  ClaimRegistryAbi,
  ComplianceRegistryAbi,
  ConfigHubAbi,
  MockUSDCAbi,
  MockUSDTAbi,
  PropertyTokenAbi,
  PropertyTokenFactoryAbi,
  RedemptionManagerAbi,
  RedemptionStrategyAbi,
  RentCustodyContractAbi,
  TradeContractAbi,
  TreasuryAbi,
  UserRegistryAbi,
  getContract,
  getContractAddress,
  getDeployment,
  getNativeCurrency,
  getNetworkInfo,
  getPaymentTokens,
  listContracts
});
