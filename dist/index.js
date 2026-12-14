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

// src/deployments/op-mainnet-dub/10.json
var require__ = __commonJS({
  "src/deployments/op-mainnet-dub/10.json"(exports2, module2) {
    module2.exports = {
      chainId: 10,
      contracts: {
        AccessHub: {
          address: "0x7dc6d0c0c6c3a9c43092f7c6e79dc35e96c5d77b",
          implementation: "0x8d73b5621761fc99fdc6c5db48ea15c4703a0ac4",
          proxy: true,
          proxyType: "uups"
        },
        ClaimRegistry: {
          address: "0x924db7566ab69ee0f8b112843d49c6d864c1979d",
          implementation: "0x5b0762c66549803c2d874a4804b6e972dd0a6d2e",
          proxy: true,
          proxyType: "uups"
        },
        ComplianceRegistry: {
          address: "0xc880b30e7c00cec5bc7430a16b508ce13ad87ef8",
          implementation: "0x298fb0c61a452982a81c3dec8b19a135be3b71ea",
          proxy: true,
          proxyType: "uups"
        },
        ConfigHub: {
          address: "0x8e030f50694f665ce5f2dc85e06058fb0c435d29",
          implementation: "0x60d1f164da16cb3ec50e07faf05929f813e3675b",
          proxy: true,
          proxyType: "uups"
        },
        InsuranceClaimStrategy: {
          address: "0xce655405b41cb16f4ab23f980d1b4ee64cafe7d9",
          implementation: "0x6ea21308efff9c55e8209ed9642d8fb92088caef",
          proxy: true,
          proxyType: "uups"
        },
        MockUSDT: {
          address: "0xcb84d009a6544df836bd9ae0db0a522f57501277",
          proxy: false,
          notes: "Mock USDT used as payment token for this deployment"
        },
        PropertyCodeGenerator: {
          address: "0x82b0aa74fe579bc8e4f19e6d95864b266351e640",
          proxy: false
        },
        PropertyTokenFactory: {
          address: "0xB6508f9198bb4DF0d13e809CdC8D8c224A4da8F7",
          implementation: "0x68e4920172765bc20E50b0F752802d4F83B55113",
          proxy: true,
          proxyType: "uups"
        },
        PropertyToken: {
          address: "0x211e6bc7c2e8414c4df7a4a6ada9f5e9dde84cc8",
          proxy: false
        },
        RedemptionManager: {
          address: "0xc17c337326e85856a1e3b27d064bd9c61eac9538",
          implementation: "0x135989a25f789bd6d3edd144ffe6ebbfbeaf039d",
          proxy: true,
          proxyType: "uups"
        },
        RedemptionStrategy: {
          address: "0xa80aebec4e248adacdd7ba79437297e06a3cfa1f",
          implementation: "0xc647b982dd54c3f83f1f92e26c590db6800e4e45",
          proxy: true,
          proxyType: "uups"
        },
        RentCustodyContract: {
          address: "0x24f58df69e6c67fc46d1d1252b29f5a13fa926d1",
          implementation: "0x3d44884b85775e2ff5f87f5e778acd755ee02536",
          proxy: true,
          proxyType: "uups"
        },
        RwaTimelockController: {
          address: "0x0ce89ab000f49e7aba8e072d3ba89aaeb4979cb3",
          proxy: false
        },
        TradeContract: {
          address: "0x6a2b8098033cf3e4618a0118966df347a039450a",
          implementation: "0xb2b9e1d426762f8443930ab7910bf75e0d527bb0",
          proxy: true,
          proxyType: "uups"
        },
        Treasury: {
          address: "0x2937e0fdbd1eb42d491b977c2dcd5995483c0c74",
          implementation: "0x296e8083c1e72d0af9a8b927e58ab11e1ac8c1ab",
          proxy: true,
          proxyType: "uups"
        },
        UserRegistry: {
          address: "0x074fd3f9bf7d3e17d14023ed125cb959014c6dfd",
          implementation: "0x92ea6ed4ed6ba15ba4a5053674d268257dfdc0cb",
          proxy: true,
          proxyType: "uups"
        }
      },
      deployer: "",
      environment: "op-mainnet-dub",
      nativeCurrency: {
        decimals: 18,
        name: "Ether",
        symbol: "ETH"
      },
      network: "op-mainnet-dub",
      paymentTokens: "USDT"
    };
  }
});

// src/deployments/op-mainnet-equity/10.json
var require__2 = __commonJS({
  "src/deployments/op-mainnet-equity/10.json"(exports2, module2) {
    module2.exports = {
      chainId: 10,
      contracts: {
        AccessHub: {
          address: "0x8ed61f6039822cf92147364c9c1c8089e5796f75",
          implementation: "0x333f6fc52f4963a0e2e24a08387cafee9567f881",
          proxy: true,
          proxyType: "uups"
        },
        ClaimRegistry: {
          address: "0xdbe11daefa6c68d21dda4b97d7d34ce14180a94c",
          implementation: "0x09dbbeacf758778b8aab341dec60d32a6275cde8",
          proxy: true,
          proxyType: "uups"
        },
        ComplianceRegistry: {
          address: "0x371ccf3339cac173568060556b7ed16823d5a68d",
          implementation: "0xb76c39d98de29a8cd4a05f3e29cba144b7dd29ba",
          proxy: true,
          proxyType: "uups"
        },
        ConfigHub: {
          address: "0x911eeadb31ce09b93878fe9ef46d3d104fca3e86",
          implementation: "0x0ba8adfaa32b4dde329cfb792596ce0ab9014c47",
          proxy: true,
          proxyType: "uups"
        },
        InsuranceClaimStrategy: {
          address: "0x32e0c345c0bf3204ce76cd418bdbc869430847fe",
          implementation: "0xb844d820c3ea09693277059be7c3488f44ad8a6e",
          proxy: true,
          proxyType: "uups"
        },
        MockUSDT: {
          address: "0x26ed217af607474029a0d98d49fc149f694dc34b",
          proxy: false
        },
        PropertyCodeGenerator: {
          address: "0xc6a86c16c95dbf7384d6f40d8e8c37dc32879aba",
          proxy: false
        },
        PropertyToken: {
          address: "0x0d3c20e357d1fc15e18c6ca9233de6cfbc953f58",
          proxy: false
        },
        PropertyTokenFactory: {
          address: "0x05f2a8cd178e5bce10d59fe897be85679547a210",
          implementation: "0x34fcea3ae2d07d619820c4a2b4982656a17db53f",
          proxy: true,
          proxyType: "uups"
        },
        RedemptionManager: {
          address: "0xfecb09233559abdef08e71973f3449e0a68703ce",
          implementation: "0xc6110ab4d188c1b10516fd2cfc1ee56535d130ac",
          proxy: true,
          proxyType: "uups"
        },
        RedemptionStrategy: {
          address: "0x39e3f3445fbe50c6377456a243dddc898979a7c6",
          implementation: "0x313cc4d169dca10e0c660d3f6fa8bb20156d4da2",
          proxy: true,
          proxyType: "uups"
        },
        RentCustodyContract: {
          address: "0xd51aa43c10151232a8b55b5a43b20925c931c808",
          implementation: "0xbbd760a2627d802e9d8309e9c5d08a297f8db2e7",
          proxy: true,
          proxyType: "uups"
        },
        RwaTimelockController: {
          address: "0x1df38a91ed7da0eb266d74bdb800b864994467ec",
          proxy: false
        },
        TradeContract: {
          address: "0xae2cba89f9201741d9a47b0ee84865bed71838bb",
          implementation: "0xc2343f9adfde93297a94bee0fef5ea7c946fd1e3",
          proxy: true,
          proxyType: "uups"
        },
        Treasury: {
          address: "0x99c877bfb5f85c6b93a49c520e25261a252252f8",
          implementation: "0xb30c827a208f4a3eb18703a9c46635a90b515a5b",
          proxy: true,
          proxyType: "uups"
        },
        UserRegistry: {
          address: "0x71d923fc458e4a7dadaad4b9c1532917657ff9ea",
          implementation: "0x954dbf415924dbd51234e157597c1fbe0a98454c",
          proxy: true,
          proxyType: "uups"
        }
      },
      deployer: "",
      environment: "op-mainnet-equity",
      nativeCurrency: {
        decimals: 18,
        name: "Ether",
        symbol: "ETH"
      },
      network: "op-mainnet-equity",
      paymentTokens: "USDT"
    };
  }
});

// src/deployments/op-mainnet-test/10.json
var require__3 = __commonJS({
  "src/deployments/op-mainnet-test/10.json"(exports2, module2) {
    module2.exports = {
      chainId: 10,
      contracts: {
        AccessHub: {
          address: "0x270877a8f2af26f44b0d36a70cf2b7195879f29b",
          deployedAt: "2026-06-18T11:40:17Z",
          gitCommit: "e1a2937",
          implementation: "0x04e4e5dd814fce3195ee894ff1b5086858b49102",
          proxy: true,
          proxyType: "uups"
        },
        ClaimRegistry: {
          address: "0x26dcfb76e8666342e40fe5efe14bb75e8aa5884f",
          deployedAt: "2026-06-18T11:40:17Z",
          gitCommit: "e1a2937",
          implementation: "0xebde5cbbe5036c3c0454c426929328d8f628a47d",
          proxy: true,
          proxyType: "uups"
        },
        ComplianceRegistry: {
          address: "0xd67b65ecda7a69a813b3348e3afde4de945ad500",
          deployedAt: "2026-06-18T11:40:17Z",
          gitCommit: "e1a2937",
          implementation: "0x8ea11be72ff78b1fef81b93b22e4157ab85f4b5e",
          proxy: true,
          proxyType: "uups"
        },
        ConfigHub: {
          address: "0x467e0855dbb33d6e92758f23ec69697ce7c48558",
          deployedAt: "2026-06-18T11:40:17Z",
          gitCommit: "e1a2937",
          implementation: "0x373a995d77ddc32b6f8b59fdb33eb3df5bc11050",
          proxy: true,
          proxyType: "uups"
        },
        InsuranceClaimStrategy: {
          address: "0x78da0d0bfea6f43f9b6088b819a52ed90fa9e26a",
          deployedAt: "2026-06-18T11:40:17Z",
          gitCommit: "e1a2937",
          implementation: "0xa665bb5c5dc9fe97842992a98b734103afa3084c",
          proxy: true,
          proxyType: "uups"
        },
        MockUSDT: {
          address: "0xdfdc08af8991bcfdb9914960e6fd23c99080ee6f",
          proxy: false
        },
        PropertyCodeGenerator: {
          address: "0xbd3a76d9240b2941aecee25589be801a36f5743b",
          proxy: false
        },
        PropertyToken: {
          address: "0x31ca91455a5cec95d1cd038b888c33fa263623da",
          proxy: false
        },
        PropertyTokenFactory: {
          address: "0xa31f1e608c93682b1560d116622890194d812dd9",
          deployedAt: "2026-06-18T11:40:17Z",
          gitCommit: "e1a2937",
          implementation: "0xd45894a37f15d1948cf563add35fda07be5ceb63",
          proxy: true,
          proxyType: "uups"
        },
        PropertyTokenFactoryBscCompat: {
          address: "0xa31f1e608c93682b1560d116622890194d812dd9",
          deployedAt: "2026-06-18T11:28:17Z",
          gitCommit: "e1a2937"
        },
        RedemptionManager: {
          address: "0x83cf81105439bd5ba7dfcdc6d58f576ad5368a58",
          deployedAt: "2026-06-18T11:40:17Z",
          gitCommit: "e1a2937",
          implementation: "0x52c4faeed83a45fa2ddd83b6d579b476cf37f0b3",
          proxy: true,
          proxyType: "uups"
        },
        RedemptionStrategy: {
          address: "0x6d2c92f0c98d52f9272cd009311ab1053416b840",
          deployedAt: "2026-06-18T11:40:17Z",
          gitCommit: "e1a2937",
          implementation: "0x0dbdffa19783b707403238ea697ca24f3fdf2dca",
          proxy: true,
          proxyType: "uups"
        },
        RentCustodyContract: {
          address: "0x70d50c9665a4cd96a18c7855c34cb4dee431cecd",
          deployedAt: "2026-06-18T11:40:17Z",
          gitCommit: "e1a2937",
          implementation: "0x82b389350777bbdffe4c673f428aafa5c7e48832",
          proxy: true,
          proxyType: "uups"
        },
        RwaTimelockController: {
          address: "0xfb2fe38eda4bfdb262e6913c2e466e139ec47536",
          proxy: false
        },
        TradeContract: {
          address: "0x2e8043e99755e7e1fd88cdb2f556035f95c8f490",
          deployedAt: "2026-06-18T11:40:17Z",
          gitCommit: "e1a2937",
          implementation: "0x9ef545726140356b7719439311bb57989e7fb943",
          proxy: true,
          proxyType: "uups"
        },
        Treasury: {
          address: "0xfd1d3112bad0e5230bc55361c6f355cd464bb554",
          deployedAt: "2026-06-18T11:40:17Z",
          gitCommit: "e1a2937",
          implementation: "0x6363791cb934206e518ba215fe2fa519344a175e",
          proxy: true,
          proxyType: "uups"
        },
        UserRegistry: {
          address: "0x664f8e608a7ad5f4d0e8630447236a58e774f51e",
          deployedAt: "2026-06-18T11:40:17Z",
          gitCommit: "e1a2937",
          implementation: "0x0d9ab44f9d0e1d27cb7df93ebe623d06b7d5e1ee",
          proxy: true,
          proxyType: "uups"
        }
      },
      deployedAt: "2026-06-18T11:40:17Z",
      deployer: "",
      environment: "op-mainnet-test",
      gitCommit: "e1a2937",
      nativeCurrency: {
        decimals: 18,
        name: "Ether",
        symbol: "ETH"
      },
      network: "op-mainnet-test",
      paymentTokens: "USDT"
    };
  }
});

// src/deployments/op-mainnet/10.json
var require__4 = __commonJS({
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
          implementation: "0x9cabcdbae8ce3635d513180ea71156b80b4e8445",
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
          implementation: "0x4F3eEB446e732c128173448891Dd4252C957ce6A",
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
var require__5 = __commonJS({
  "src/deployments/production/10.json"(exports2, module2) {
    module2.exports = {
      network: "op-mainnet",
      chainId: 10,
      environment: "production",
      deployer: "",
      deployedAt: "2026-05-31T09:28:38Z",
      gitCommit: "80413e8",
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
          implementation: "0x9cabcdbae8ce3635d513180ea71156b80b4e8445",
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
          address: "0x6427cFdf05118E271C0574783b578A937C69Bc9F",
          implementation: "0x4F3eEB446e732c128173448891Dd4252C957ce6A",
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
          address: "0x537072fffc35f7d93597354431853ed920fe2ef1",
          implementation: "0xd01c621b19a42206024dbf06a7d2b7dceb7bb681",
          proxy: true,
          proxyType: "uups",
          gitCommit: "80413e8",
          deployedAt: "2026-05-31T09:28:38Z"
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
      abi: [
        {
          inputs: [],
          stateMutability: "nonpayable",
          type: "constructor"
        },
        {
          inputs: [],
          name: "COMPLIANCE_OFFICER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "DEFAULT_ADMIN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "EMERGENCY_WITHDRAWER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "GOVERNANCE_ADMIN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "OPERATIONS_MANAGER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "OPERATOR_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "PAUSE_GUARDIAN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "RENT_ADMIN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "SYSTEM_CONFIG_MANAGER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "UPGRADER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "UPGRADE_INTERFACE_VERSION",
          outputs: [
            {
              internalType: "string",
              name: "",
              type: "string"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "role",
              type: "bytes32"
            },
            {
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "checkRole",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "getEmergencyAdmin",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "role",
              type: "bytes32"
            }
          ],
          name: "getRoleAdmin",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "role",
              type: "bytes32"
            },
            {
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "grantRole",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "role",
              type: "bytes32"
            },
            {
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "hasRole",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "admin",
              type: "address"
            }
          ],
          name: "initialize",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "proxiableUUID",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "role",
              type: "bytes32"
            },
            {
              internalType: "address",
              name: "callerConfirmation",
              type: "address"
            }
          ],
          name: "renounceRole",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "role",
              type: "bytes32"
            },
            {
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "revokeRole",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "newAdmin",
              type: "address"
            }
          ],
          name: "setEmergencyAdmin",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "bytes4",
              name: "interfaceId",
              type: "bytes4"
            }
          ],
          name: "supportsInterface",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "newImplementation",
              type: "address"
            },
            {
              internalType: "bytes",
              name: "data",
              type: "bytes"
            }
          ],
          name: "upgradeToAndCall",
          outputs: [],
          stateMutability: "payable",
          type: "function"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "oldAdmin",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "newAdmin",
              type: "address"
            }
          ],
          name: "EmergencyAdminUpdated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: "uint64",
              name: "version",
              type: "uint64"
            }
          ],
          name: "Initialized",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "bytes32",
              name: "role",
              type: "bytes32"
            },
            {
              indexed: true,
              internalType: "bytes32",
              name: "previousAdminRole",
              type: "bytes32"
            },
            {
              indexed: true,
              internalType: "bytes32",
              name: "newAdminRole",
              type: "bytes32"
            }
          ],
          name: "RoleAdminChanged",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "bytes32",
              name: "role",
              type: "bytes32"
            },
            {
              indexed: true,
              internalType: "address",
              name: "account",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "sender",
              type: "address"
            }
          ],
          name: "RoleGranted",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "bytes32",
              name: "role",
              type: "bytes32"
            },
            {
              indexed: true,
              internalType: "address",
              name: "account",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "sender",
              type: "address"
            }
          ],
          name: "RoleRevoked",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "implementation",
              type: "address"
            }
          ],
          name: "Upgraded",
          type: "event"
        },
        {
          inputs: [],
          name: "AccessControlBadConfirmation",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "account",
              type: "address"
            },
            {
              internalType: "bytes32",
              name: "neededRole",
              type: "bytes32"
            }
          ],
          name: "AccessControlUnauthorizedAccount",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "target",
              type: "address"
            }
          ],
          name: "AddressEmptyCode",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "implementation",
              type: "address"
            }
          ],
          name: "ERC1967InvalidImplementation",
          type: "error"
        },
        {
          inputs: [],
          name: "ERC1967NonPayable",
          type: "error"
        },
        {
          inputs: [],
          name: "FailedInnerCall",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidInitialization",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "role",
              type: "bytes32"
            },
            {
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "MutuallyExclusiveRole",
          type: "error"
        },
        {
          inputs: [],
          name: "NotInitializing",
          type: "error"
        },
        {
          inputs: [],
          name: "UUPSUnauthorizedCallContext",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "slot",
              type: "bytes32"
            }
          ],
          name: "UUPSUnsupportedProxiableUUID",
          type: "error"
        },
        {
          inputs: [],
          name: "ZeroAdmin",
          type: "error"
        },
        {
          inputs: [],
          name: "ZeroEmergencyAdmin",
          type: "error"
        }
      ],
      contractName: "AccessHub",
      exportedAt: "2026-06-18T11:40:17Z",
      exportedFrom: "e1a2937",
      version: "0.0.0"
    };
  }
});

// src/abi/ClaimRegistry.json
var require_ClaimRegistry = __commonJS({
  "src/abi/ClaimRegistry.json"(exports2, module2) {
    module2.exports = {
      abi: [
        {
          inputs: [],
          stateMutability: "nonpayable",
          type: "constructor"
        },
        {
          inputs: [],
          name: "COMPLIANCE_OFFICER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "DEFAULT_ADMIN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "EMERGENCY_WITHDRAWER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "GOVERNANCE_ADMIN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "OPERATIONS_MANAGER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "OPERATOR_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "PAUSE_GUARDIAN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "RENT_ADMIN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "SYSTEM_CONFIG_MANAGER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "UPGRADER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "UPGRADE_INTERFACE_VERSION",
          outputs: [
            {
              internalType: "string",
              name: "",
              type: "string"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "accessHub",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "user",
              type: "address"
            },
            {
              internalType: "bytes32",
              name: "claimType",
              type: "bytes32"
            }
          ],
          name: "getClaim",
          outputs: [
            {
              components: [
                {
                  internalType: "address",
                  name: "issuer",
                  type: "address"
                },
                {
                  internalType: "uint64",
                  name: "issuedAt",
                  type: "uint64"
                },
                {
                  internalType: "uint64",
                  name: "validUntil",
                  type: "uint64"
                },
                {
                  internalType: "bytes32",
                  name: "dataHash",
                  type: "bytes32"
                }
              ],
              internalType: "struct IClaimRegistry.Claim",
              name: "",
              type: "tuple"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "hasUpgraderRole",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "user",
              type: "address"
            },
            {
              internalType: "bytes32",
              name: "claimType",
              type: "bytes32"
            }
          ],
          name: "hasValidClaim",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "admin",
              type: "address"
            },
            {
              internalType: "address",
              name: "_accessHub",
              type: "address"
            }
          ],
          name: "initialize",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "issuer",
              type: "address"
            }
          ],
          name: "isTrustedIssuer",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "user",
              type: "address"
            },
            {
              internalType: "bytes32",
              name: "claimType",
              type: "bytes32"
            },
            {
              internalType: "uint64",
              name: "validUntil",
              type: "uint64"
            },
            {
              internalType: "bytes32",
              name: "dataHash",
              type: "bytes32"
            }
          ],
          name: "issueClaim",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "proxiableUUID",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "user",
              type: "address"
            },
            {
              internalType: "bytes32",
              name: "claimType",
              type: "bytes32"
            }
          ],
          name: "revokeClaim",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "issuer",
              type: "address"
            },
            {
              internalType: "bool",
              name: "allowed",
              type: "bool"
            }
          ],
          name: "setTrustedIssuer",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "newTimelock",
              type: "address"
            }
          ],
          name: "setUpgradeTimelock",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          name: "trustedIssuers",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "upgradeTimelock",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "newImplementation",
              type: "address"
            },
            {
              internalType: "bytes",
              name: "data",
              type: "bytes"
            }
          ],
          name: "upgradeToAndCall",
          outputs: [],
          stateMutability: "payable",
          type: "function"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "user",
              type: "address"
            },
            {
              indexed: true,
              internalType: "bytes32",
              name: "claimType",
              type: "bytes32"
            },
            {
              components: [
                {
                  internalType: "address",
                  name: "issuer",
                  type: "address"
                },
                {
                  internalType: "uint64",
                  name: "issuedAt",
                  type: "uint64"
                },
                {
                  internalType: "uint64",
                  name: "validUntil",
                  type: "uint64"
                },
                {
                  internalType: "bytes32",
                  name: "dataHash",
                  type: "bytes32"
                }
              ],
              indexed: false,
              internalType: "struct IClaimRegistry.Claim",
              name: "claim",
              type: "tuple"
            }
          ],
          name: "ClaimIssued",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "user",
              type: "address"
            },
            {
              indexed: true,
              internalType: "bytes32",
              name: "claimType",
              type: "bytes32"
            }
          ],
          name: "ClaimRevoked",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: "uint64",
              name: "version",
              type: "uint64"
            }
          ],
          name: "Initialized",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "issuer",
              type: "address"
            },
            {
              indexed: false,
              internalType: "bool",
              name: "allowed",
              type: "bool"
            }
          ],
          name: "TrustedIssuerSet",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "previousTimelock",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "newTimelock",
              type: "address"
            }
          ],
          name: "UpgradeTimelockUpdated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "implementation",
              type: "address"
            }
          ],
          name: "Upgraded",
          type: "event"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "target",
              type: "address"
            }
          ],
          name: "AddressEmptyCode",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "implementation",
              type: "address"
            }
          ],
          name: "ERC1967InvalidImplementation",
          type: "error"
        },
        {
          inputs: [],
          name: "ERC1967NonPayable",
          type: "error"
        },
        {
          inputs: [],
          name: "FailedInnerCall",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidExpiry",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidImplementation",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidInitialization",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "role",
              type: "bytes32"
            },
            {
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "MissingRole",
          type: "error"
        },
        {
          inputs: [],
          name: "NotClaimIssuer",
          type: "error"
        },
        {
          inputs: [],
          name: "NotInitializing",
          type: "error"
        },
        {
          inputs: [],
          name: "NotTrustedIssuer",
          type: "error"
        },
        {
          inputs: [],
          name: "TimelockNotSet",
          type: "error"
        },
        {
          inputs: [],
          name: "TimelockZeroAddress",
          type: "error"
        },
        {
          inputs: [],
          name: "TimestampOverflow",
          type: "error"
        },
        {
          inputs: [],
          name: "UUPSUnauthorizedCallContext",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "slot",
              type: "bytes32"
            }
          ],
          name: "UUPSUnsupportedProxiableUUID",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "UnauthorizedTimelock",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "UnauthorizedUpgrade",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "candidate",
              type: "address"
            },
            {
              internalType: "bytes32",
              name: "actual",
              type: "bytes32"
            },
            {
              internalType: "bytes32",
              name: "expected",
              type: "bytes32"
            }
          ],
          name: "UpgradeTimelockCodehashMismatch",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "providedDelay",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "minAllowed",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "maxAllowed",
              type: "uint256"
            }
          ],
          name: "UpgradeTimelockDelayOutOfRange",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "timelock",
              type: "address"
            }
          ],
          name: "UpgradeTimelockDelayReadFailed",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "candidate",
              type: "address"
            }
          ],
          name: "UpgradeTimelockMustBeContract",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "timelock",
              type: "address"
            }
          ],
          name: "UpgradeTimelockNotStandard",
          type: "error"
        },
        {
          inputs: [],
          name: "ZeroAccessHub",
          type: "error"
        },
        {
          inputs: [],
          name: "ZeroAdmin",
          type: "error"
        }
      ],
      contractName: "ClaimRegistry",
      exportedAt: "2026-06-18T11:40:17Z",
      exportedFrom: "e1a2937",
      version: "0.0.0"
    };
  }
});

// src/abi/ComplianceRegistry.json
var require_ComplianceRegistry = __commonJS({
  "src/abi/ComplianceRegistry.json"(exports2, module2) {
    module2.exports = {
      abi: [
        {
          inputs: [],
          stateMutability: "nonpayable",
          type: "constructor"
        },
        {
          inputs: [],
          name: "COMPLIANCE_OFFICER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "DEFAULT_ADMIN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "EMERGENCY_WITHDRAWER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "GOVERNANCE_ADMIN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "MAX_RULES",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "OPERATIONS_MANAGER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "OPERATOR_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "PAUSE_GUARDIAN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "REASON_BYPASSED",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "REASON_MODULE_MISSING",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "REASON_NONE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "RENT_ADMIN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "SYSTEM_CONFIG_MANAGER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "UPGRADER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "UPGRADE_INTERFACE_VERSION",
          outputs: [
            {
              internalType: "string",
              name: "",
              type: "string"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "accessHub",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          name: "assetEnforcement",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            },
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          name: "assetRules",
          outputs: [
            {
              internalType: "bool",
              name: "enabled",
              type: "bool"
            },
            {
              internalType: "address",
              name: "module",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "from",
              type: "address"
            },
            {
              internalType: "address",
              name: "to",
              type: "address"
            },
            {
              internalType: "bytes32",
              name: "assetId",
              type: "bytes32"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            }
          ],
          name: "check",
          outputs: [
            {
              internalType: "bool",
              name: "allowed",
              type: "bool"
            },
            {
              internalType: "bytes32",
              name: "reason",
              type: "bytes32"
            }
          ],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "assetId",
              type: "bytes32"
            }
          ],
          name: "getAssetRules",
          outputs: [
            {
              components: [
                {
                  internalType: "bool",
                  name: "enabled",
                  type: "bool"
                },
                {
                  internalType: "address",
                  name: "module",
                  type: "address"
                }
              ],
              internalType: "struct IComplianceRegistry.ComplianceRule[]",
              name: "rules",
              type: "tuple[]"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "templateId",
              type: "bytes32"
            }
          ],
          name: "getRuleTemplate",
          outputs: [
            {
              internalType: "address",
              name: "module",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "globalOptional",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "hasUpgraderRole",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "admin",
              type: "address"
            },
            {
              internalType: "address",
              name: "_accessHub",
              type: "address"
            }
          ],
          name: "initialize",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "assetId",
              type: "bytes32"
            }
          ],
          name: "isAssetEnforced",
          outputs: [
            {
              internalType: "bool",
              name: "enforced",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "proxiableUUID",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "templateId",
              type: "bytes32"
            },
            {
              internalType: "address",
              name: "module",
              type: "address"
            }
          ],
          name: "registerRuleTemplate",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          name: "ruleTemplates",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "assetId",
              type: "bytes32"
            },
            {
              internalType: "bool",
              name: "enforced",
              type: "bool"
            }
          ],
          name: "setAssetEnforcement",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "assetId",
              type: "bytes32"
            },
            {
              components: [
                {
                  internalType: "bool",
                  name: "enabled",
                  type: "bool"
                },
                {
                  internalType: "address",
                  name: "module",
                  type: "address"
                }
              ],
              internalType: "struct IComplianceRegistry.ComplianceRule[]",
              name: "rules",
              type: "tuple[]"
            }
          ],
          name: "setAssetRules",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "bool",
              name: "optional",
              type: "bool"
            }
          ],
          name: "setGlobalOptional",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "caller",
              type: "address"
            },
            {
              internalType: "bool",
              name: "allowed",
              type: "bool"
            }
          ],
          name: "setTrustedCheckCaller",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "newTimelock",
              type: "address"
            }
          ],
          name: "setUpgradeTimelock",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          name: "trustedCheckCallers",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "upgradeTimelock",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "newImplementation",
              type: "address"
            },
            {
              internalType: "bytes",
              name: "data",
              type: "bytes"
            }
          ],
          name: "upgradeToAndCall",
          outputs: [],
          stateMutability: "payable",
          type: "function"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "bytes32",
              name: "assetId",
              type: "bytes32"
            },
            {
              components: [
                {
                  internalType: "bool",
                  name: "enabled",
                  type: "bool"
                },
                {
                  internalType: "address",
                  name: "module",
                  type: "address"
                }
              ],
              indexed: false,
              internalType: "struct IComplianceRegistry.ComplianceRule[]",
              name: "rules",
              type: "tuple[]"
            }
          ],
          name: "AssetRulesUpdated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "bytes32",
              name: "assetId",
              type: "bytes32"
            },
            {
              indexed: true,
              internalType: "address",
              name: "operator",
              type: "address"
            }
          ],
          name: "ComplianceBypassed",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "bytes32",
              name: "assetId",
              type: "bytes32"
            },
            {
              indexed: false,
              internalType: "bool",
              name: "enforced",
              type: "bool"
            }
          ],
          name: "EnforcementChanged",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: "uint64",
              name: "version",
              type: "uint64"
            }
          ],
          name: "Initialized",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "bytes32",
              name: "templateId",
              type: "bytes32"
            },
            {
              indexed: false,
              internalType: "address",
              name: "module",
              type: "address"
            }
          ],
          name: "RuleTemplateRegistered",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "caller",
              type: "address"
            },
            {
              indexed: false,
              internalType: "bool",
              name: "allowed",
              type: "bool"
            }
          ],
          name: "TrustedCheckCallerUpdated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "previousTimelock",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "newTimelock",
              type: "address"
            }
          ],
          name: "UpgradeTimelockUpdated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "implementation",
              type: "address"
            }
          ],
          name: "Upgraded",
          type: "event"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "target",
              type: "address"
            }
          ],
          name: "AddressEmptyCode",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "implementation",
              type: "address"
            }
          ],
          name: "ERC1967InvalidImplementation",
          type: "error"
        },
        {
          inputs: [],
          name: "ERC1967NonPayable",
          type: "error"
        },
        {
          inputs: [],
          name: "FailedInnerCall",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidImplementation",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidInitialization",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidRuleModule",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "role",
              type: "bytes32"
            },
            {
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "MissingRole",
          type: "error"
        },
        {
          inputs: [],
          name: "NotInitializing",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "length",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "maxAllowed",
              type: "uint256"
            }
          ],
          name: "RulesTooLong",
          type: "error"
        },
        {
          inputs: [],
          name: "TimelockNotSet",
          type: "error"
        },
        {
          inputs: [],
          name: "TimelockZeroAddress",
          type: "error"
        },
        {
          inputs: [],
          name: "UUPSUnauthorizedCallContext",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "slot",
              type: "bytes32"
            }
          ],
          name: "UUPSUnsupportedProxiableUUID",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "UnauthorizedComplianceCaller",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "UnauthorizedTimelock",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "UnauthorizedUpgrade",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "candidate",
              type: "address"
            },
            {
              internalType: "bytes32",
              name: "actual",
              type: "bytes32"
            },
            {
              internalType: "bytes32",
              name: "expected",
              type: "bytes32"
            }
          ],
          name: "UpgradeTimelockCodehashMismatch",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "providedDelay",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "minAllowed",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "maxAllowed",
              type: "uint256"
            }
          ],
          name: "UpgradeTimelockDelayOutOfRange",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "timelock",
              type: "address"
            }
          ],
          name: "UpgradeTimelockDelayReadFailed",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "candidate",
              type: "address"
            }
          ],
          name: "UpgradeTimelockMustBeContract",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "timelock",
              type: "address"
            }
          ],
          name: "UpgradeTimelockNotStandard",
          type: "error"
        },
        {
          inputs: [],
          name: "ZeroAccessHub",
          type: "error"
        },
        {
          inputs: [],
          name: "ZeroAddress",
          type: "error"
        }
      ],
      contractName: "ComplianceRegistry",
      exportedAt: "2026-06-18T11:40:17Z",
      exportedFrom: "e1a2937",
      version: "0.0.0"
    };
  }
});

// src/abi/ConfigHub.json
var require_ConfigHub = __commonJS({
  "src/abi/ConfigHub.json"(exports2, module2) {
    module2.exports = {
      abi: [
        {
          inputs: [],
          stateMutability: "nonpayable",
          type: "constructor"
        },
        {
          inputs: [],
          name: "COMPLIANCE_OFFICER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "DEFAULT_DAILY_LIMIT",
          outputs: [
            {
              internalType: "uint128",
              name: "",
              type: "uint128"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "DEFAULT_SINGLE_LIMIT",
          outputs: [
            {
              internalType: "uint128",
              name: "",
              type: "uint128"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "EMERGENCY_WITHDRAWER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "GOVERNANCE_ADMIN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "MAX_FEE_BPS",
          outputs: [
            {
              internalType: "uint16",
              name: "",
              type: "uint16"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "OPERATIONS_MANAGER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "OPERATOR_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "PAUSE_GUARDIAN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "RENT_ADMIN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "SYSTEM_CONFIG_MANAGER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "UPGRADER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "UPGRADE_INTERFACE_VERSION",
          outputs: [
            {
              internalType: "string",
              name: "",
              type: "string"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "accessHub",
          outputs: [
            {
              internalType: "contract IAccessHub",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "defaultPaymentToken",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            }
          ],
          name: "getEmergencyLimit",
          outputs: [
            {
              components: [
                {
                  internalType: "uint128",
                  name: "singleLimit",
                  type: "uint128"
                },
                {
                  internalType: "uint128",
                  name: "dailyLimit",
                  type: "uint128"
                },
                {
                  internalType: "uint40",
                  name: "windowStart",
                  type: "uint40"
                },
                {
                  internalType: "uint128",
                  name: "spentInWindow",
                  type: "uint128"
                }
              ],
              internalType: "struct IConfigHub.EmergencyLimit",
              name: "limit",
              type: "tuple"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "getFeeConfig",
          outputs: [
            {
              components: [
                {
                  internalType: "uint16",
                  name: "mintFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "redeemFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "tradeFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "rentFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "managementFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "liquidationFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "maxMintFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "maxRedeemFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "maxTradeFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "maxRentFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "maxManagementFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "maxLiquidationFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "address",
                  name: "feeRecipient",
                  type: "address"
                }
              ],
              internalType: "struct IConfigHub.FeeConfig",
              name: "",
              type: "tuple"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "getSystemParams",
          outputs: [
            {
              components: [
                {
                  internalType: "address",
                  name: "treasury",
                  type: "address"
                },
                {
                  internalType: "address",
                  name: "defaultPaymentToken",
                  type: "address"
                },
                {
                  internalType: "uint256",
                  name: "minPropertyValuation",
                  type: "uint256"
                },
                {
                  internalType: "uint256",
                  name: "maxPropertyValuation",
                  type: "uint256"
                }
              ],
              internalType: "struct IConfigHub.SystemParams",
              name: "",
              type: "tuple"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "globalComplianceEnabled",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "_accessHub",
              type: "address"
            },
            {
              components: [
                {
                  internalType: "uint16",
                  name: "mintFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "redeemFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "tradeFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "rentFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "managementFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "liquidationFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "maxMintFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "maxRedeemFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "maxTradeFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "maxRentFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "maxManagementFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "maxLiquidationFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "address",
                  name: "feeRecipient",
                  type: "address"
                }
              ],
              internalType: "struct IConfigHub.FeeConfig",
              name: "_feeConfig",
              type: "tuple"
            },
            {
              components: [
                {
                  internalType: "address",
                  name: "treasury",
                  type: "address"
                },
                {
                  internalType: "address",
                  name: "defaultPaymentToken",
                  type: "address"
                },
                {
                  internalType: "uint256",
                  name: "minPropertyValuation",
                  type: "uint256"
                },
                {
                  internalType: "uint256",
                  name: "maxPropertyValuation",
                  type: "uint256"
                }
              ],
              internalType: "struct IConfigHub.SystemParams",
              name: "_systemParams",
              type: "tuple"
            }
          ],
          name: "initialize",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "isEmergencyValidatorCaller",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "proxiableUUID",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "bool",
              name: "_globalComplianceEnabled",
              type: "bool"
            }
          ],
          name: "reinitialize",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "caller",
              type: "address"
            },
            {
              internalType: "bool",
              name: "allowed",
              type: "bool"
            }
          ],
          name: "setEmergencyValidatorCaller",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "singleLimit",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "dailyLimit",
              type: "uint256"
            }
          ],
          name: "setEmergencyWithdrawLimit",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              components: [
                {
                  internalType: "uint16",
                  name: "mintFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "redeemFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "tradeFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "rentFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "managementFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "liquidationFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "maxMintFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "maxRedeemFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "maxTradeFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "maxRentFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "maxManagementFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "maxLiquidationFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "address",
                  name: "feeRecipient",
                  type: "address"
                }
              ],
              internalType: "struct IConfigHub.FeeConfig",
              name: "_feeConfig",
              type: "tuple"
            }
          ],
          name: "setFeeConfig",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "bool",
              name: "enabled",
              type: "bool"
            }
          ],
          name: "setGlobalComplianceEnabled",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              components: [
                {
                  internalType: "address",
                  name: "treasury",
                  type: "address"
                },
                {
                  internalType: "address",
                  name: "defaultPaymentToken",
                  type: "address"
                },
                {
                  internalType: "uint256",
                  name: "minPropertyValuation",
                  type: "uint256"
                },
                {
                  internalType: "uint256",
                  name: "maxPropertyValuation",
                  type: "uint256"
                }
              ],
              internalType: "struct IConfigHub.SystemParams",
              name: "_systemParams",
              type: "tuple"
            }
          ],
          name: "setSystemParams",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "newImplementation",
              type: "address"
            },
            {
              internalType: "bytes",
              name: "data",
              type: "bytes"
            }
          ],
          name: "upgradeToAndCall",
          outputs: [],
          stateMutability: "payable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            }
          ],
          name: "validateEmergencyWithdraw",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              internalType: "address",
              name: "operator",
              type: "address"
            }
          ],
          name: "validateEmergencyWithdrawByOperator",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              components: [
                {
                  internalType: "uint128",
                  name: "singleLimit",
                  type: "uint128"
                },
                {
                  internalType: "uint128",
                  name: "dailyLimit",
                  type: "uint128"
                },
                {
                  internalType: "uint40",
                  name: "windowStart",
                  type: "uint40"
                },
                {
                  internalType: "uint128",
                  name: "spentInWindow",
                  type: "uint128"
                }
              ],
              indexed: false,
              internalType: "struct IConfigHub.EmergencyLimit",
              name: "limit",
              type: "tuple"
            }
          ],
          name: "EmergencyLimitUpdated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "spentInWindow",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint40",
              name: "windowStart",
              type: "uint40"
            }
          ],
          name: "EmergencySpendingRecorded",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "caller",
              type: "address"
            },
            {
              indexed: true,
              internalType: "bool",
              name: "allowed",
              type: "bool"
            },
            {
              indexed: true,
              internalType: "address",
              name: "setter",
              type: "address"
            }
          ],
          name: "EmergencyValidatorCallerUpdated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              components: [
                {
                  internalType: "uint16",
                  name: "mintFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "redeemFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "tradeFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "rentFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "managementFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "liquidationFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "maxMintFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "maxRedeemFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "maxTradeFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "maxRentFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "maxManagementFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "uint16",
                  name: "maxLiquidationFeeBps",
                  type: "uint16"
                },
                {
                  internalType: "address",
                  name: "feeRecipient",
                  type: "address"
                }
              ],
              indexed: false,
              internalType: "struct IConfigHub.FeeConfig",
              name: "newConfig",
              type: "tuple"
            }
          ],
          name: "FeeConfigUpdated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "bool",
              name: "enabled",
              type: "bool"
            },
            {
              indexed: true,
              internalType: "address",
              name: "setter",
              type: "address"
            }
          ],
          name: "GlobalComplianceStatusChanged",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: "uint64",
              name: "version",
              type: "uint64"
            }
          ],
          name: "Initialized",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              components: [
                {
                  internalType: "address",
                  name: "treasury",
                  type: "address"
                },
                {
                  internalType: "address",
                  name: "defaultPaymentToken",
                  type: "address"
                },
                {
                  internalType: "uint256",
                  name: "minPropertyValuation",
                  type: "uint256"
                },
                {
                  internalType: "uint256",
                  name: "maxPropertyValuation",
                  type: "uint256"
                }
              ],
              indexed: false,
              internalType: "struct IConfigHub.SystemParams",
              name: "newParams",
              type: "tuple"
            }
          ],
          name: "SystemParamsUpdated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "implementation",
              type: "address"
            }
          ],
          name: "Upgraded",
          type: "event"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "target",
              type: "address"
            }
          ],
          name: "AddressEmptyCode",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "implementation",
              type: "address"
            }
          ],
          name: "ERC1967InvalidImplementation",
          type: "error"
        },
        {
          inputs: [],
          name: "ERC1967NonPayable",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "newSpent",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "dailyLimit",
              type: "uint256"
            }
          ],
          name: "ExceedsDailyLimit",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "singleLimit",
              type: "uint256"
            }
          ],
          name: "ExceedsSingleLimit",
          type: "error"
        },
        {
          inputs: [],
          name: "FailedInnerCall",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "feeType",
              type: "bytes32"
            },
            {
              internalType: "uint256",
              name: "fee",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "maxFee",
              type: "uint256"
            }
          ],
          name: "FeeTooHigh",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidInitialization",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "singleLimit",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "dailyLimit",
              type: "uint256"
            }
          ],
          name: "InvalidLimitRatio",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidMaxValuation",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidMinValuation",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidOperator",
          type: "error"
        },
        {
          inputs: [],
          name: "LimitOverflow",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "feeType",
              type: "bytes32"
            },
            {
              internalType: "uint256",
              name: "maxFee",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "cap",
              type: "uint256"
            }
          ],
          name: "MaxFeeTooHigh",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "role",
              type: "bytes32"
            },
            {
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "MissingRole",
          type: "error"
        },
        {
          inputs: [],
          name: "NotInitializing",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "oldToken",
              type: "address"
            },
            {
              internalType: "address",
              name: "newToken",
              type: "address"
            }
          ],
          name: "PaymentTokenRotationNotAllowed",
          type: "error"
        },
        {
          inputs: [],
          name: "UUPSUnauthorizedCallContext",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "slot",
              type: "bytes32"
            }
          ],
          name: "UUPSUnsupportedProxiableUUID",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "UnauthorizedValidatorCaller",
          type: "error"
        },
        {
          inputs: [],
          name: "ZeroAccessHub",
          type: "error"
        },
        {
          inputs: [],
          name: "ZeroAmount",
          type: "error"
        },
        {
          inputs: [],
          name: "ZeroCaller",
          type: "error"
        },
        {
          inputs: [],
          name: "ZeroFeeRecipient",
          type: "error"
        },
        {
          inputs: [],
          name: "ZeroLimit",
          type: "error"
        },
        {
          inputs: [],
          name: "ZeroPaymentToken",
          type: "error"
        },
        {
          inputs: [],
          name: "ZeroToken",
          type: "error"
        },
        {
          inputs: [],
          name: "ZeroTreasury",
          type: "error"
        }
      ],
      contractName: "ConfigHub",
      exportedAt: "2026-06-18T11:40:17Z",
      exportedFrom: "e1a2937",
      version: "0.0.0"
    };
  }
});

// src/abi/MockUSDC.json
var require_MockUSDC = __commonJS({
  "src/abi/MockUSDC.json"(exports2, module2) {
    module2.exports = {
      abi: [
        {
          inputs: [
            {
              internalType: "string",
              name: "name",
              type: "string"
            },
            {
              internalType: "string",
              name: "symbol",
              type: "string"
            },
            {
              internalType: "uint8",
              name: "decimals_",
              type: "uint8"
            },
            {
              internalType: "uint256",
              name: "totalSupply",
              type: "uint256"
            }
          ],
          stateMutability: "nonpayable",
          type: "constructor"
        },
        {
          inputs: [],
          name: "DOMAIN_SEPARATOR",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "owner",
              type: "address"
            },
            {
              internalType: "address",
              name: "spender",
              type: "address"
            }
          ],
          name: "allowance",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "spender",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "value",
              type: "uint256"
            }
          ],
          name: "approve",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "balanceOf",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "from",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            }
          ],
          name: "burn",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "decimals",
          outputs: [
            {
              internalType: "uint8",
              name: "",
              type: "uint8"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "eip712Domain",
          outputs: [
            {
              internalType: "bytes1",
              name: "fields",
              type: "bytes1"
            },
            {
              internalType: "string",
              name: "name",
              type: "string"
            },
            {
              internalType: "string",
              name: "version",
              type: "string"
            },
            {
              internalType: "uint256",
              name: "chainId",
              type: "uint256"
            },
            {
              internalType: "address",
              name: "verifyingContract",
              type: "address"
            },
            {
              internalType: "bytes32",
              name: "salt",
              type: "bytes32"
            },
            {
              internalType: "uint256[]",
              name: "extensions",
              type: "uint256[]"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "to",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            }
          ],
          name: "mint",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "name",
          outputs: [
            {
              internalType: "string",
              name: "",
              type: "string"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "owner",
              type: "address"
            }
          ],
          name: "nonces",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "owner",
              type: "address"
            },
            {
              internalType: "address",
              name: "spender",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "value",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "deadline",
              type: "uint256"
            },
            {
              internalType: "uint8",
              name: "v",
              type: "uint8"
            },
            {
              internalType: "bytes32",
              name: "r",
              type: "bytes32"
            },
            {
              internalType: "bytes32",
              name: "s",
              type: "bytes32"
            }
          ],
          name: "permit",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "symbol",
          outputs: [
            {
              internalType: "string",
              name: "",
              type: "string"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "totalSupply",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "to",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "value",
              type: "uint256"
            }
          ],
          name: "transfer",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "from",
              type: "address"
            },
            {
              internalType: "address",
              name: "to",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "value",
              type: "uint256"
            }
          ],
          name: "transferFrom",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "owner",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "spender",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "value",
              type: "uint256"
            }
          ],
          name: "Approval",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [],
          name: "EIP712DomainChanged",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "from",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "to",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "value",
              type: "uint256"
            }
          ],
          name: "Transfer",
          type: "event"
        },
        {
          inputs: [],
          name: "ECDSAInvalidSignature",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "length",
              type: "uint256"
            }
          ],
          name: "ECDSAInvalidSignatureLength",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "s",
              type: "bytes32"
            }
          ],
          name: "ECDSAInvalidSignatureS",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "spender",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "allowance",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "needed",
              type: "uint256"
            }
          ],
          name: "ERC20InsufficientAllowance",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "sender",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "balance",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "needed",
              type: "uint256"
            }
          ],
          name: "ERC20InsufficientBalance",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "approver",
              type: "address"
            }
          ],
          name: "ERC20InvalidApprover",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "receiver",
              type: "address"
            }
          ],
          name: "ERC20InvalidReceiver",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "sender",
              type: "address"
            }
          ],
          name: "ERC20InvalidSender",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "spender",
              type: "address"
            }
          ],
          name: "ERC20InvalidSpender",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "deadline",
              type: "uint256"
            }
          ],
          name: "ERC2612ExpiredSignature",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "signer",
              type: "address"
            },
            {
              internalType: "address",
              name: "owner",
              type: "address"
            }
          ],
          name: "ERC2612InvalidSigner",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "account",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "currentNonce",
              type: "uint256"
            }
          ],
          name: "InvalidAccountNonce",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidShortString",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "string",
              name: "str",
              type: "string"
            }
          ],
          name: "StringTooLong",
          type: "error"
        }
      ],
      contractName: "MockUSDC",
      exportedAt: "2026-06-18T11:23:00Z",
      exportedFrom: "e1a2937",
      version: "0.0.0"
    };
  }
});

// src/abi/MockUSDT.json
var require_MockUSDT = __commonJS({
  "src/abi/MockUSDT.json"(exports2, module2) {
    module2.exports = {
      abi: [
        {
          inputs: [
            {
              internalType: "address",
              name: "initialOwner",
              type: "address"
            }
          ],
          stateMutability: "nonpayable",
          type: "constructor"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "owner",
              type: "address"
            },
            {
              internalType: "address",
              name: "spender",
              type: "address"
            }
          ],
          name: "allowance",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "spender",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "value",
              type: "uint256"
            }
          ],
          name: "approve",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "balanceOf",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "from",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            }
          ],
          name: "burn",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "decimals",
          outputs: [
            {
              internalType: "uint8",
              name: "",
              type: "uint8"
            }
          ],
          stateMutability: "pure",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "to",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            }
          ],
          name: "mint",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "name",
          outputs: [
            {
              internalType: "string",
              name: "",
              type: "string"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "owner",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "renounceOwnership",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "symbol",
          outputs: [
            {
              internalType: "string",
              name: "",
              type: "string"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "totalSupply",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "to",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "value",
              type: "uint256"
            }
          ],
          name: "transfer",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "from",
              type: "address"
            },
            {
              internalType: "address",
              name: "to",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "value",
              type: "uint256"
            }
          ],
          name: "transferFrom",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "newOwner",
              type: "address"
            }
          ],
          name: "transferOwnership",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "owner",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "spender",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "value",
              type: "uint256"
            }
          ],
          name: "Approval",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "previousOwner",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "newOwner",
              type: "address"
            }
          ],
          name: "OwnershipTransferred",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "from",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "to",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "value",
              type: "uint256"
            }
          ],
          name: "Transfer",
          type: "event"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "spender",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "allowance",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "needed",
              type: "uint256"
            }
          ],
          name: "ERC20InsufficientAllowance",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "sender",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "balance",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "needed",
              type: "uint256"
            }
          ],
          name: "ERC20InsufficientBalance",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "approver",
              type: "address"
            }
          ],
          name: "ERC20InvalidApprover",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "receiver",
              type: "address"
            }
          ],
          name: "ERC20InvalidReceiver",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "sender",
              type: "address"
            }
          ],
          name: "ERC20InvalidSender",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "spender",
              type: "address"
            }
          ],
          name: "ERC20InvalidSpender",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "owner",
              type: "address"
            }
          ],
          name: "OwnableInvalidOwner",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "OwnableUnauthorizedAccount",
          type: "error"
        }
      ],
      contractName: "MockUSDT",
      exportedAt: "2026-06-18T11:40:17Z",
      exportedFrom: "e1a2937",
      version: "0.0.0"
    };
  }
});

// src/abi/PropertyToken.json
var require_PropertyToken = __commonJS({
  "src/abi/PropertyToken.json"(exports2, module2) {
    module2.exports = {
      abi: [
        {
          inputs: [],
          stateMutability: "nonpayable",
          type: "constructor"
        },
        {
          inputs: [],
          name: "DEFAULT_ADMIN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "DOMAIN_SEPARATOR",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "STATUS_AUCTIONING",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "STATUS_AUCTION_SUCCESS",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "UPGRADE_INTERFACE_VERSION",
          outputs: [
            {
              internalType: "string",
              name: "",
              type: "string"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "accessHub",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "owner",
              type: "address"
            },
            {
              internalType: "address",
              name: "spender",
              type: "address"
            }
          ],
          name: "allowance",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "spender",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "value",
              type: "uint256"
            }
          ],
          name: "approve",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "assetType",
          outputs: [
            {
              internalType: "uint8",
              name: "",
              type: "uint8"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "balanceOf",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "account",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            }
          ],
          name: "burn",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "tokenAmount",
              type: "uint256"
            },
            {
              internalType: "address",
              name: "paymentToken",
              type: "address"
            }
          ],
          name: "calculatePaymentAmount",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "complianceEnabled",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "complianceRegistry",
          outputs: [
            {
              internalType: "contract IComplianceRegistry",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "configHub",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "decimals",
          outputs: [
            {
              internalType: "uint8",
              name: "",
              type: "uint8"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "defaultPaymentToken",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "eip712Domain",
          outputs: [
            {
              internalType: "bytes1",
              name: "fields",
              type: "bytes1"
            },
            {
              internalType: "string",
              name: "name",
              type: "string"
            },
            {
              internalType: "string",
              name: "version",
              type: "string"
            },
            {
              internalType: "uint256",
              name: "chainId",
              type: "uint256"
            },
            {
              internalType: "address",
              name: "verifyingContract",
              type: "address"
            },
            {
              internalType: "bytes32",
              name: "salt",
              type: "bytes32"
            },
            {
              internalType: "uint256[]",
              name: "extensions",
              type: "uint256[]"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "factory",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "to",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            }
          ],
          name: "factoryTransfer",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "getInitialTotalSupply",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "getPropertyInfo",
          outputs: [
            {
              internalType: "string",
              name: "serverId",
              type: "string"
            },
            {
              internalType: "uint256",
              name: "issuePrice",
              type: "uint256"
            },
            {
              internalType: "string",
              name: "propertyCode",
              type: "string"
            },
            {
              internalType: "address",
              name: "propertyOwner",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "totalSupply",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "getPropertyStatus",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "role",
              type: "bytes32"
            }
          ],
          name: "getRoleAdmin",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "role",
              type: "bytes32"
            },
            {
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "grantRole",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "role",
              type: "bytes32"
            },
            {
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "hasRole",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "initialTotalSupply",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "string",
              name: "name",
              type: "string"
            },
            {
              internalType: "string",
              name: "symbol",
              type: "string"
            },
            {
              internalType: "address",
              name: "propertyOwner",
              type: "address"
            },
            {
              internalType: "string",
              name: "serverId",
              type: "string"
            },
            {
              internalType: "uint256",
              name: "issuePrice",
              type: "uint256"
            },
            {
              internalType: "string",
              name: "propertyCode",
              type: "string"
            },
            {
              internalType: "address",
              name: "factory",
              type: "address"
            },
            {
              internalType: "address",
              name: "userRegistry",
              type: "address"
            },
            {
              internalType: "address",
              name: "accessHub",
              type: "address"
            },
            {
              internalType: "address",
              name: "configHub",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "tokenSupply",
              type: "uint256"
            },
            {
              internalType: "uint8",
              name: "assetType",
              type: "uint8"
            },
            {
              internalType: "address",
              name: "redemptionContract",
              type: "address"
            }
          ],
          name: "initialize",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "historicalReleased",
              type: "uint256"
            }
          ],
          name: "initializeV2ReleaseCounter",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "issuePrice",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "name",
          outputs: [
            {
              internalType: "string",
              name: "",
              type: "string"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "owner",
              type: "address"
            }
          ],
          name: "nonces",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "paused",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "owner",
              type: "address"
            },
            {
              internalType: "address",
              name: "spender",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "value",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "deadline",
              type: "uint256"
            },
            {
              internalType: "uint8",
              name: "v",
              type: "uint8"
            },
            {
              internalType: "bytes32",
              name: "r",
              type: "bytes32"
            },
            {
              internalType: "bytes32",
              name: "s",
              type: "bytes32"
            }
          ],
          name: "permit",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "propertyCode",
          outputs: [
            {
              internalType: "string",
              name: "",
              type: "string"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "propertyOwner",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "propertyStatus",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "proxiableUUID",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "purchaseEnabled",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "tokenAmount",
              type: "uint256"
            },
            {
              internalType: "address",
              name: "paymentToken",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "deadline",
              type: "uint256"
            },
            {
              internalType: "uint8",
              name: "v",
              type: "uint8"
            },
            {
              internalType: "bytes32",
              name: "r",
              type: "bytes32"
            },
            {
              internalType: "bytes32",
              name: "s",
              type: "bytes32"
            }
          ],
          name: "purchaseTokens",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "tokenAmount",
              type: "uint256"
            },
            {
              internalType: "address",
              name: "paymentToken",
              type: "address"
            }
          ],
          name: "purchaseTokensWithApproval",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "redemptionContract",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "releaseCounterMigrationCompleted",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "role",
              type: "bytes32"
            },
            {
              internalType: "address",
              name: "callerConfirmation",
              type: "address"
            }
          ],
          name: "renounceRole",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "role",
              type: "bytes32"
            },
            {
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "revokeRole",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "serverId",
          outputs: [
            {
              internalType: "string",
              name: "",
              type: "string"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "bool",
              name: "enabled",
              type: "bool"
            }
          ],
          name: "setComplianceEnabled",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "complianceRegistry",
              type: "address"
            }
          ],
          name: "setComplianceRegistry",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "newStatus",
              type: "uint256"
            }
          ],
          name: "setPropertyStatus",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "newRedemptionContract",
              type: "address"
            }
          ],
          name: "setRedemptionContract",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "newTimelock",
              type: "address"
            }
          ],
          name: "setUpgradeTimelock",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "bytes4",
              name: "interfaceId",
              type: "bytes4"
            }
          ],
          name: "supportsInterface",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "symbol",
          outputs: [
            {
              internalType: "string",
              name: "",
              type: "string"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "totalFactoryReleasedTokens",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "totalPropertyOwnerRevenue",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "totalSoldTokens",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "totalSupply",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "totalTreasuryRevenue",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "to",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "value",
              type: "uint256"
            }
          ],
          name: "transfer",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "from",
              type: "address"
            },
            {
              internalType: "address",
              name: "to",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "value",
              type: "uint256"
            }
          ],
          name: "transferFrom",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "treasuryAddress",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "bool",
              name: "enabled",
              type: "bool"
            }
          ],
          name: "updatePurchaseStatus",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "upgradeTimelock",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "newImplementation",
              type: "address"
            },
            {
              internalType: "bytes",
              name: "data",
              type: "bytes"
            }
          ],
          name: "upgradeToAndCall",
          outputs: [],
          stateMutability: "payable",
          type: "function"
        },
        {
          inputs: [],
          name: "userRegistry",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "owner",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "spender",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "value",
              type: "uint256"
            }
          ],
          name: "Approval",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "bytes32",
              name: "assetId",
              type: "bytes32"
            },
            {
              indexed: true,
              internalType: "address",
              name: "user",
              type: "address"
            },
            {
              indexed: false,
              internalType: "bytes32",
              name: "reason",
              type: "bytes32"
            }
          ],
          name: "ComplianceBypassed",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: "bool",
              name: "enabled",
              type: "bool"
            }
          ],
          name: "ComplianceEnabledSet",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "complianceRegistry",
              type: "address"
            }
          ],
          name: "ComplianceRegistrySet",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [],
          name: "EIP712DomainChanged",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: "uint64",
              name: "version",
              type: "uint64"
            }
          ],
          name: "Initialized",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "Paused",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "uint256",
              name: "oldStatus",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "uint256",
              name: "newStatus",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "updater",
              type: "address"
            }
          ],
          name: "PropertyStatusUpdated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: "bool",
              name: "enabled",
              type: "bool"
            },
            {
              indexed: true,
              internalType: "address",
              name: "changer",
              type: "address"
            }
          ],
          name: "PurchaseEnabledChanged",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "oldRedemptionContract",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "newRedemptionContract",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "updater",
              type: "address"
            }
          ],
          name: "RedemptionContractUpdated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "bytes32",
              name: "role",
              type: "bytes32"
            },
            {
              indexed: true,
              internalType: "bytes32",
              name: "previousAdminRole",
              type: "bytes32"
            },
            {
              indexed: true,
              internalType: "bytes32",
              name: "newAdminRole",
              type: "bytes32"
            }
          ],
          name: "RoleAdminChanged",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "bytes32",
              name: "role",
              type: "bytes32"
            },
            {
              indexed: true,
              internalType: "address",
              name: "account",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "sender",
              type: "address"
            }
          ],
          name: "RoleGranted",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "bytes32",
              name: "role",
              type: "bytes32"
            },
            {
              indexed: true,
              internalType: "address",
              name: "account",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "sender",
              type: "address"
            }
          ],
          name: "RoleRevoked",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "from",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "burner",
              type: "address"
            }
          ],
          name: "TokensBurned",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "buyer",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "tokenAmount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "paymentAmount",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "paymentToken",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "treasuryAmount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "propertyOwnerAmount",
              type: "uint256"
            }
          ],
          name: "TokensPurchased",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "from",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "to",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "value",
              type: "uint256"
            }
          ],
          name: "Transfer",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "Unpaused",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "previousTimelock",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "newTimelock",
              type: "address"
            }
          ],
          name: "UpgradeTimelockUpdated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "implementation",
              type: "address"
            }
          ],
          name: "Upgraded",
          type: "event"
        },
        {
          inputs: [],
          name: "AccessControlBadConfirmation",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "account",
              type: "address"
            },
            {
              internalType: "bytes32",
              name: "neededRole",
              type: "bytes32"
            }
          ],
          name: "AccessControlUnauthorizedAccount",
          type: "error"
        },
        {
          inputs: [],
          name: "ActualTransferAmountMismatch",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "target",
              type: "address"
            }
          ],
          name: "AddressEmptyCode",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "AddressInsufficientBalance",
          type: "error"
        },
        {
          inputs: [],
          name: "AmountMustBeGreaterThanZero",
          type: "error"
        },
        {
          inputs: [],
          name: "BurnFromZeroAddress",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "reason",
              type: "bytes32"
            }
          ],
          name: "ComplianceCheckFailed",
          type: "error"
        },
        {
          inputs: [],
          name: "ECDSAInvalidSignature",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "length",
              type: "uint256"
            }
          ],
          name: "ECDSAInvalidSignatureLength",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "s",
              type: "bytes32"
            }
          ],
          name: "ECDSAInvalidSignatureS",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "implementation",
              type: "address"
            }
          ],
          name: "ERC1967InvalidImplementation",
          type: "error"
        },
        {
          inputs: [],
          name: "ERC1967NonPayable",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "spender",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "allowance",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "needed",
              type: "uint256"
            }
          ],
          name: "ERC20InsufficientAllowance",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "sender",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "balance",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "needed",
              type: "uint256"
            }
          ],
          name: "ERC20InsufficientBalance",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "approver",
              type: "address"
            }
          ],
          name: "ERC20InvalidApprover",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "receiver",
              type: "address"
            }
          ],
          name: "ERC20InvalidReceiver",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "sender",
              type: "address"
            }
          ],
          name: "ERC20InvalidSender",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "spender",
              type: "address"
            }
          ],
          name: "ERC20InvalidSpender",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "deadline",
              type: "uint256"
            }
          ],
          name: "ERC2612ExpiredSignature",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "signer",
              type: "address"
            },
            {
              internalType: "address",
              name: "owner",
              type: "address"
            }
          ],
          name: "ERC2612InvalidSigner",
          type: "error"
        },
        {
          inputs: [],
          name: "EmptyName",
          type: "error"
        },
        {
          inputs: [],
          name: "EmptyPropertyCode",
          type: "error"
        },
        {
          inputs: [],
          name: "EmptyServerId",
          type: "error"
        },
        {
          inputs: [],
          name: "EmptySymbol",
          type: "error"
        },
        {
          inputs: [],
          name: "EnforcedPause",
          type: "error"
        },
        {
          inputs: [],
          name: "ExpectedPause",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "requested",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "remainingQuota",
              type: "uint256"
            }
          ],
          name: "FactoryReleaseExceedsSoldQuota",
          type: "error"
        },
        {
          inputs: [],
          name: "FailedInnerCall",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "historicalReleased",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "totalSold",
              type: "uint256"
            }
          ],
          name: "HistoricalReleaseExceedsSoldTokens",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "account",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "balance",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            }
          ],
          name: "InsufficientBalance",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "available",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "requested",
              type: "uint256"
            }
          ],
          name: "InsufficientContractBalance",
          type: "error"
        },
        {
          inputs: [],
          name: "InsufficientPaymentTokenAllowance",
          type: "error"
        },
        {
          inputs: [],
          name: "InsufficientPaymentTokenBalance",
          type: "error"
        },
        {
          inputs: [],
          name: "InsufficientTokensAvailable",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "account",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "currentNonce",
              type: "uint256"
            }
          ],
          name: "InvalidAccountNonce",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidImplementation",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidInitialization",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidRedemptionContract",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "provided",
              type: "uint256"
            }
          ],
          name: "InvalidStatusValue",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidTreasuryAddress",
          type: "error"
        },
        {
          inputs: [],
          name: "KYCNotApproved",
          type: "error"
        },
        {
          inputs: [],
          name: "MathOverflowedMulDiv",
          type: "error"
        },
        {
          inputs: [],
          name: "NotComplianceAdmin",
          type: "error"
        },
        {
          inputs: [],
          name: "NotInitializing",
          type: "error"
        },
        {
          inputs: [],
          name: "OnlyFactoryCanCall",
          type: "error"
        },
        {
          inputs: [],
          name: "OnlyRedemptionContractCanCall",
          type: "error"
        },
        {
          inputs: [],
          name: "PaymentAmountMustBeGreaterThanZero",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "payment",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "minPayment",
              type: "uint256"
            }
          ],
          name: "PaymentAmountTooSmall",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "status",
              type: "uint256"
            }
          ],
          name: "PurchaseDisabledForPropertyStatus",
          type: "error"
        },
        {
          inputs: [],
          name: "PurchaseNotEnabled",
          type: "error"
        },
        {
          inputs: [],
          name: "ReentrancyGuardReentrantCall",
          type: "error"
        },
        {
          inputs: [],
          name: "ReleaseCounterMigrationAlreadyCompleted",
          type: "error"
        },
        {
          inputs: [],
          name: "ReleaseCounterMigrationRequired",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "spender",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "currentAllowance",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "requestedDecrease",
              type: "uint256"
            }
          ],
          name: "SafeERC20FailedDecreaseAllowance",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            }
          ],
          name: "SafeERC20FailedOperation",
          type: "error"
        },
        {
          inputs: [],
          name: "TimelockNotSet",
          type: "error"
        },
        {
          inputs: [],
          name: "TimelockZeroAddress",
          type: "error"
        },
        {
          inputs: [],
          name: "TreasuryDepositFailed",
          type: "error"
        },
        {
          inputs: [],
          name: "UUPSUnauthorizedCallContext",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "slot",
              type: "bytes32"
            }
          ],
          name: "UUPSUnsupportedProxiableUUID",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "UnauthorizedTimelock",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "provided",
              type: "address"
            },
            {
              internalType: "address",
              name: "expected",
              type: "address"
            }
          ],
          name: "UnsupportedPaymentToken",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "candidate",
              type: "address"
            },
            {
              internalType: "bytes32",
              name: "actual",
              type: "bytes32"
            },
            {
              internalType: "bytes32",
              name: "expected",
              type: "bytes32"
            }
          ],
          name: "UpgradeTimelockCodehashMismatch",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "providedDelay",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "minAllowed",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "maxAllowed",
              type: "uint256"
            }
          ],
          name: "UpgradeTimelockDelayOutOfRange",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "timelock",
              type: "address"
            }
          ],
          name: "UpgradeTimelockDelayReadFailed",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "candidate",
              type: "address"
            }
          ],
          name: "UpgradeTimelockMustBeContract",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "timelock",
              type: "address"
            }
          ],
          name: "UpgradeTimelockNotStandard",
          type: "error"
        },
        {
          inputs: [],
          name: "ZeroAccessHub",
          type: "error"
        },
        {
          inputs: [],
          name: "ZeroConfigHub",
          type: "error"
        },
        {
          inputs: [],
          name: "ZeroDefaultPaymentToken",
          type: "error"
        },
        {
          inputs: [],
          name: "ZeroFactory",
          type: "error"
        },
        {
          inputs: [],
          name: "ZeroIssuePrice",
          type: "error"
        },
        {
          inputs: [],
          name: "ZeroPropertyOwner",
          type: "error"
        },
        {
          inputs: [],
          name: "ZeroTokenSupply",
          type: "error"
        },
        {
          inputs: [],
          name: "ZeroTreasuryAddress",
          type: "error"
        },
        {
          inputs: [],
          name: "ZeroUserRegistry",
          type: "error"
        }
      ],
      contractName: "PropertyToken",
      exportedAt: "2026-06-18T11:40:17Z",
      exportedFrom: "e1a2937",
      version: "0.0.0"
    };
  }
});

// src/abi/PropertyTokenFactory.json
var require_PropertyTokenFactory = __commonJS({
  "src/abi/PropertyTokenFactory.json"(exports2, module2) {
    module2.exports = {
      abi: [
        {
          inputs: [],
          stateMutability: "nonpayable",
          type: "constructor"
        },
        {
          inputs: [],
          name: "COMPLIANCE_OFFICER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "DEFAULT_ADMIN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "EMERGENCY_WITHDRAWER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "GOVERNANCE_ADMIN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "LOCKED_PERCENTAGE",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "OPERATIONS_MANAGER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "OPERATOR_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "PAUSE_GUARDIAN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "RENT_ADMIN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "SYSTEM_CONFIG_MANAGER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "UPGRADER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "UPGRADE_INTERFACE_VERSION",
          outputs: [
            {
              internalType: "string",
              name: "",
              type: "string"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "accessHub",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "string",
              name: "serverId",
              type: "string"
            }
          ],
          name: "activateProperty",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "string[]",
              name: "serverIds",
              type: "string[]"
            }
          ],
          name: "backfillUsedServerIds",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "configHub",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "string",
              name: "name",
              type: "string"
            },
            {
              internalType: "string",
              name: "symbol",
              type: "string"
            },
            {
              internalType: "uint256",
              name: "valuation",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "tokenSupply",
              type: "uint256"
            },
            {
              internalType: "string",
              name: "ipfsHash",
              type: "string"
            },
            {
              components: [
                {
                  internalType: "string",
                  name: "countryCode",
                  type: "string"
                },
                {
                  internalType: "string",
                  name: "cityCode",
                  type: "string"
                },
                {
                  internalType: "string",
                  name: "propertyType",
                  type: "string"
                }
              ],
              internalType: "struct IPropertyTokenFactory.PropertyLocation",
              name: "location",
              type: "tuple"
            },
            {
              internalType: "string",
              name: "serverId",
              type: "string"
            },
            {
              internalType: "address",
              name: "propertyOwner",
              type: "address"
            },
            {
              internalType: "uint8",
              name: "assetType",
              type: "uint8"
            }
          ],
          name: "createPropertyToken",
          outputs: [
            {
              internalType: "address",
              name: "tokenAddress",
              type: "address"
            }
          ],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "getDefaultPaymentToken",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "string",
              name: "serverId",
              type: "string"
            }
          ],
          name: "getPropertyInfo",
          outputs: [
            {
              components: [
                {
                  internalType: "string",
                  name: "serverId",
                  type: "string"
                },
                {
                  internalType: "address",
                  name: "tokenAddress",
                  type: "address"
                },
                {
                  internalType: "address",
                  name: "propertyOwner",
                  type: "address"
                },
                {
                  internalType: "uint256",
                  name: "propertyValuation",
                  type: "uint256"
                },
                {
                  internalType: "uint256",
                  name: "issuePrice",
                  type: "uint256"
                },
                {
                  internalType: "string",
                  name: "propertyCode",
                  type: "string"
                },
                {
                  internalType: "string",
                  name: "ipfsHash",
                  type: "string"
                },
                {
                  internalType: "string",
                  name: "countryCode",
                  type: "string"
                },
                {
                  internalType: "enum IPropertyTokenFactory.PropertyStatus",
                  name: "status",
                  type: "uint8"
                },
                {
                  internalType: "uint256",
                  name: "createdAt",
                  type: "uint256"
                },
                {
                  internalType: "uint256",
                  name: "updatedAt",
                  type: "uint256"
                },
                {
                  internalType: "uint8",
                  name: "assetType",
                  type: "uint8"
                }
              ],
              internalType: "struct IPropertyTokenFactory.PropertyInfo",
              name: "",
              type: "tuple"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "getTotalProperties",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "hasUpgraderRole",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "userRegistry_",
              type: "address"
            },
            {
              internalType: "address",
              name: "accessHub_",
              type: "address"
            },
            {
              internalType: "address",
              name: "configHub_",
              type: "address"
            },
            {
              internalType: "address",
              name: "redemptionContract_",
              type: "address"
            },
            {
              internalType: "address",
              name: "propertyTokenImplementation_",
              type: "address"
            }
          ],
          name: "initialize",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address[]",
              name: "tokenAddresses",
              type: "address[]"
            },
            {
              internalType: "uint256[]",
              name: "historicalReleased",
              type: "uint256[]"
            }
          ],
          name: "initializeTokenReleaseCounterBatch",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "markServerIdBackfillCompleted",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "string",
              name: "serverId",
              type: "string"
            }
          ],
          name: "pauseProperty",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "string",
              name: "serverId",
              type: "string"
            }
          ],
          name: "properties",
          outputs: [
            {
              components: [
                {
                  internalType: "string",
                  name: "serverId",
                  type: "string"
                },
                {
                  internalType: "address",
                  name: "tokenAddress",
                  type: "address"
                },
                {
                  internalType: "address",
                  name: "propertyOwner",
                  type: "address"
                },
                {
                  internalType: "uint256",
                  name: "propertyValuation",
                  type: "uint256"
                },
                {
                  internalType: "uint256",
                  name: "issuePrice",
                  type: "uint256"
                },
                {
                  internalType: "string",
                  name: "propertyCode",
                  type: "string"
                },
                {
                  internalType: "string",
                  name: "ipfsHash",
                  type: "string"
                },
                {
                  internalType: "string",
                  name: "countryCode",
                  type: "string"
                },
                {
                  internalType: "enum IPropertyTokenFactory.PropertyStatus",
                  name: "status",
                  type: "uint8"
                },
                {
                  internalType: "uint256",
                  name: "createdAt",
                  type: "uint256"
                },
                {
                  internalType: "uint256",
                  name: "updatedAt",
                  type: "uint256"
                },
                {
                  internalType: "uint8",
                  name: "assetType",
                  type: "uint8"
                }
              ],
              internalType: "struct IPropertyTokenFactory.PropertyInfo",
              name: "",
              type: "tuple"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "propertyTokenImplementation",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "proxiableUUID",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "redemptionContract",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "redemptionContractUpdated",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "refreshTreasuryCache",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          name: "releasedTokenAmounts",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "rwaExchange",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "serverIdBackfillCompleted",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "rwaExchange_",
              type: "address"
            }
          ],
          name: "setRWAExchange",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "newTimelock",
              type: "address"
            }
          ],
          name: "setUpgradeTimelock",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address[]",
              name: "tokenAddresses",
              type: "address[]"
            },
            {
              internalType: "address",
              name: "expectedOldRedemptionContract",
              type: "address"
            },
            {
              internalType: "address",
              name: "newRedemptionContract",
              type: "address"
            }
          ],
          name: "syncPropertyTokenRedemptionContractBatch",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "tokenAddress",
              type: "address"
            }
          ],
          name: "syncTokenRedemptionContract",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "totalProperties",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "treasuryAddress",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "string",
              name: "serverId",
              type: "string"
            },
            {
              internalType: "enum IPropertyTokenFactory.PropertyStatus",
              name: "newStatus",
              type: "uint8"
            }
          ],
          name: "updatePropertyStatus",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "newImplementation",
              type: "address"
            }
          ],
          name: "updatePropertyTokenImplementation",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "newRedemptionContract",
              type: "address"
            }
          ],
          name: "updateRedemptionContract",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "tokenAddress",
              type: "address"
            },
            {
              internalType: "address",
              name: "newImplementation",
              type: "address"
            }
          ],
          name: "upgradePropertyToken",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "upgradeTimelock",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "newImplementation",
              type: "address"
            },
            {
              internalType: "bytes",
              name: "data",
              type: "bytes"
            }
          ],
          name: "upgradeToAndCall",
          outputs: [],
          stateMutability: "payable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "string",
              name: "",
              type: "string"
            }
          ],
          name: "usedPropertyCodes",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "string",
              name: "",
              type: "string"
            }
          ],
          name: "usedServerIds",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "userRegistry",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "version",
          outputs: [
            {
              internalType: "string",
              name: "",
              type: "string"
            }
          ],
          stateMutability: "pure",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "tokenAddress",
              type: "address"
            },
            {
              internalType: "address",
              name: "to",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            }
          ],
          name: "withdrawERC20ToUser",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "newImplementation",
              type: "address"
            }
          ],
          name: "ContractUpgraded",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "tokenAddress",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "to",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "operator",
              type: "address"
            }
          ],
          name: "ERC20Withdrawn",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: "uint64",
              name: "version",
              type: "uint64"
            }
          ],
          name: "Initialized",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "string",
              name: "serverId",
              type: "string"
            },
            {
              indexed: false,
              internalType: "enum IPropertyTokenFactory.PropertyStatus",
              name: "oldStatus",
              type: "uint8"
            },
            {
              indexed: false,
              internalType: "enum IPropertyTokenFactory.PropertyStatus",
              name: "newStatus",
              type: "uint8"
            }
          ],
          name: "PropertyStatusUpdated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "string",
              name: "serverId",
              type: "string"
            },
            {
              indexed: true,
              internalType: "address",
              name: "tokenAddress",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "owner",
              type: "address"
            },
            {
              indexed: false,
              internalType: "string",
              name: "propertyCode",
              type: "string"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "valuation",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "tokenSupply",
              type: "uint256"
            }
          ],
          name: "PropertyTokenCreated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "oldImplementation",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "newImplementation",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "operator",
              type: "address"
            }
          ],
          name: "PropertyTokenImplementationUpdated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "tokenAddress",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "paymentToken",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "operator",
              type: "address"
            }
          ],
          name: "PropertyTokenPaymentUpdated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "tokenAddress",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "oldRedemptionContract",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "newRedemptionContract",
              type: "address"
            },
            {
              indexed: false,
              internalType: "address",
              name: "operator",
              type: "address"
            }
          ],
          name: "PropertyTokenRedemptionContractSynced",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "oldExchange",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "newExchange",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "operator",
              type: "address"
            }
          ],
          name: "RWAExchangeUpdated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "oldRedemptionContract",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "newRedemptionContract",
              type: "address"
            }
          ],
          name: "RedemptionContractUpdated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "oldTreasury",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "newTreasury",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "TreasuryCacheRefreshed",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "previousTimelock",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "newTimelock",
              type: "address"
            }
          ],
          name: "UpgradeTimelockUpdated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "implementation",
              type: "address"
            }
          ],
          name: "Upgraded",
          type: "event"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "target",
              type: "address"
            }
          ],
          name: "AddressEmptyCode",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "left",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "right",
              type: "uint256"
            }
          ],
          name: "ArrayLengthMismatch",
          type: "error"
        },
        {
          inputs: [],
          name: "ConfigHubUnavailable",
          type: "error"
        },
        {
          inputs: [],
          name: "ConfigHubUnchanged",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "implementation",
              type: "address"
            }
          ],
          name: "ERC1967InvalidImplementation",
          type: "error"
        },
        {
          inputs: [],
          name: "ERC1967NonPayable",
          type: "error"
        },
        {
          inputs: [],
          name: "FailedInnerCall",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidAmount",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidConfigHub",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidCountryCode",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidInitialization",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidName",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidRecipientAddress",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidRedemptionContract",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "actual",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "expected",
              type: "uint256"
            }
          ],
          name: "InvalidServerIdLength",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "enum IPropertyTokenFactory.PropertyStatus",
              name: "from",
              type: "uint8"
            },
            {
              internalType: "enum IPropertyTokenFactory.PropertyStatus",
              name: "to",
              type: "uint8"
            }
          ],
          name: "InvalidStatusTransition",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidSymbol",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidTokenAddress",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidTreasuryAddress",
          type: "error"
        },
        {
          inputs: [],
          name: "MathOverflowedMulDiv",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "role",
              type: "bytes32"
            },
            {
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "MissingRole",
          type: "error"
        },
        {
          inputs: [],
          name: "NotInitializing",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "paymentToken",
              type: "address"
            }
          ],
          name: "PaymentTokenDecimalsQueryFailed",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "string",
              name: "propertyCode",
              type: "string"
            }
          ],
          name: "PropertyCodeAlreadyUsed",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "string",
              name: "serverId",
              type: "string"
            }
          ],
          name: "PropertyNotFound",
          type: "error"
        },
        {
          inputs: [],
          name: "PropertyTokenImplementationUnchanged",
          type: "error"
        },
        {
          inputs: [],
          name: "ReentrancyGuardReentrantCall",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "requested",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "remainingQuota",
              type: "uint256"
            }
          ],
          name: "ReleaseExceedsSoldQuota",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "string",
              name: "serverId",
              type: "string"
            }
          ],
          name: "ServerIdAlreadyUsed",
          type: "error"
        },
        {
          inputs: [],
          name: "ServerIdBackfillAlreadyCompleted",
          type: "error"
        },
        {
          inputs: [],
          name: "TimelockNotSet",
          type: "error"
        },
        {
          inputs: [],
          name: "TimelockZeroAddress",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              internalType: "address",
              name: "expectedFactory",
              type: "address"
            },
            {
              internalType: "address",
              name: "actualFactory",
              type: "address"
            }
          ],
          name: "TokenFactoryMismatch",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "status",
              type: "uint256"
            }
          ],
          name: "TokenReleaseBlockedByPropertyStatus",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "tokenSupply",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "maxSupply",
              type: "uint256"
            }
          ],
          name: "TokenSupplyTooLarge",
          type: "error"
        },
        {
          inputs: [],
          name: "TokenSupplyZero",
          type: "error"
        },
        {
          inputs: [],
          name: "TreasuryUnchanged",
          type: "error"
        },
        {
          inputs: [],
          name: "UUPSUnauthorizedCallContext",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "slot",
              type: "bytes32"
            }
          ],
          name: "UUPSUnsupportedProxiableUUID",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "UnauthorizedTimelock",
          type: "error"
        },
        {
          inputs: [],
          name: "UnauthorizedUpgrade",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "tokenAddress",
              type: "address"
            },
            {
              internalType: "address",
              name: "expectedContract",
              type: "address"
            },
            {
              internalType: "address",
              name: "actualContract",
              type: "address"
            }
          ],
          name: "UnexpectedRedemptionContract",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "paymentToken",
              type: "address"
            },
            {
              internalType: "uint8",
              name: "provided",
              type: "uint8"
            },
            {
              internalType: "uint8",
              name: "maxSupported",
              type: "uint8"
            }
          ],
          name: "UnsupportedPaymentTokenDecimals",
          type: "error"
        },
        {
          inputs: [],
          name: "UpgradeFailed",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "candidate",
              type: "address"
            },
            {
              internalType: "bytes32",
              name: "actual",
              type: "bytes32"
            },
            {
              internalType: "bytes32",
              name: "expected",
              type: "bytes32"
            }
          ],
          name: "UpgradeTimelockCodehashMismatch",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "providedDelay",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "minAllowed",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "maxAllowed",
              type: "uint256"
            }
          ],
          name: "UpgradeTimelockDelayOutOfRange",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "timelock",
              type: "address"
            }
          ],
          name: "UpgradeTimelockDelayReadFailed",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "candidate",
              type: "address"
            }
          ],
          name: "UpgradeTimelockMustBeContract",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "timelock",
              type: "address"
            }
          ],
          name: "UpgradeTimelockNotStandard",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "valuation",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "maxValuation",
              type: "uint256"
            }
          ],
          name: "ValuationTooHigh",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "valuation",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "minValuation",
              type: "uint256"
            }
          ],
          name: "ValuationTooLow",
          type: "error"
        },
        {
          inputs: [],
          name: "ZeroAccessHub",
          type: "error"
        },
        {
          inputs: [],
          name: "ZeroConfigHub",
          type: "error"
        },
        {
          inputs: [],
          name: "ZeroRWAExchange",
          type: "error"
        },
        {
          inputs: [],
          name: "ZeroUserRegistry",
          type: "error"
        }
      ],
      contractName: "PropertyTokenFactoryBscCompat",
      version: "0.0.0"
    };
  }
});

// src/abi/RedemptionManager.json
var require_RedemptionManager = __commonJS({
  "src/abi/RedemptionManager.json"(exports2, module2) {
    module2.exports = {
      abi: [
        {
          inputs: [],
          stateMutability: "nonpayable",
          type: "constructor"
        },
        {
          inputs: [],
          name: "COMPLIANCE_OFFICER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "EMERGENCY_WITHDRAWER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "GOVERNANCE_ADMIN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "MIN_REDEMPTION_AMOUNT",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "OPERATIONS_MANAGER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "OPERATOR_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "PAUSE_GUARDIAN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "RENT_ADMIN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "SYSTEM_CONFIG_MANAGER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "UPGRADER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "UPGRADE_INTERFACE_VERSION",
          outputs: [
            {
              internalType: "string",
              name: "",
              type: "string"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "accessHub",
          outputs: [
            {
              internalType: "contract IAccessHub",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "expectedAllocated",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "expectedSnapshot",
              type: "uint256"
            }
          ],
          name: "adjustGlobalAccountingMigrationTargets",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "expectedTokenCount",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "expectedAllocated",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "expectedSnapshot",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "expectedOutstanding",
              type: "uint256"
            }
          ],
          name: "adjustLegacyImportTargets",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "propertyToken",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            }
          ],
          name: "allocateFunds",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          name: "auctionBalances",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          name: "availableBalances",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "maxTokens",
              type: "uint256"
            }
          ],
          name: "clearLegacyImportStateBatch",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          name: "collectedFees",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "expectedAllocated",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "expectedSnapshot",
              type: "uint256"
            },
            {
              internalType: "bytes32",
              name: "manifestDigest",
              type: "bytes32"
            }
          ],
          name: "commitGlobalAccountingMigrationManifest",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "expectedTokenCount",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "expectedAllocated",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "expectedSnapshot",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "expectedOutstanding",
              type: "uint256"
            },
            {
              internalType: "bytes32",
              name: "manifestDigest",
              type: "bytes32"
            }
          ],
          name: "commitLegacyImportManifest",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "complianceEnabled",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "complianceRegistry",
          outputs: [
            {
              internalType: "contract IComplianceRegistry",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "configHub",
          outputs: [
            {
              internalType: "contract IConfigHub",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "propertyToken",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            }
          ],
          name: "depositAuctionFunds",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              internalType: "address",
              name: "to",
              type: "address"
            }
          ],
          name: "emergencyWithdraw",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "finalizeGlobalAccountingMigration",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "finalizeLegacyImport",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "propertyToken",
              type: "address"
            }
          ],
          name: "getAuctionBalance",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "propertyToken",
              type: "address"
            }
          ],
          name: "getAvailableBalance",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "propertyToken",
              type: "address"
            }
          ],
          name: "getCollectedFees",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "propertyToken",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "userTokenAmount",
              type: "uint256"
            }
          ],
          name: "getCurrentRedeemQuote",
          outputs: [
            {
              internalType: "uint256",
              name: "currentPrice",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "netRedemptionAmount",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "propertyToken",
              type: "address"
            }
          ],
          name: "getFundingDetails",
          outputs: [
            {
              internalType: "uint256",
              name: "treasuryBalance",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "auctionBalance",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "totalBalance",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "getPaymentToken",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "getPoolHealth",
          outputs: [
            {
              internalType: "uint256",
              name: "totalAllocated",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "contractBalance",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "utilizationRate",
              type: "uint256"
            },
            {
              internalType: "bool",
              name: "isHealthy",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "propertyToken",
              type: "address"
            }
          ],
          name: "getRedeemableSnapshotState",
          outputs: [
            {
              internalType: "uint256",
              name: "totalAmount",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "remainingAmount",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "snapshotSupply",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "remainingSupply",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "propertyToken",
              type: "address"
            }
          ],
          name: "getSnapshotTokenPrice",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "propertyToken",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "userTokenAmount",
              type: "uint256"
            }
          ],
          name: "getTokenPriceAndRedemption",
          outputs: [
            {
              internalType: "uint256",
              name: "currentPrice",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "netRedemptionAmount",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "propertyToken",
              type: "address"
            }
          ],
          name: "getTotalRedeemableAmount",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "propertyToken",
              type: "address"
            }
          ],
          name: "getTreasuryBalance",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              components: [
                {
                  internalType: "address",
                  name: "propertyToken",
                  type: "address"
                },
                {
                  internalType: "uint256",
                  name: "cumulativeTreasuryFunded",
                  type: "uint256"
                },
                {
                  internalType: "uint256",
                  name: "cumulativeAuctionFunded",
                  type: "uint256"
                },
                {
                  internalType: "uint256",
                  name: "carriedAvailableBalance",
                  type: "uint256"
                },
                {
                  internalType: "uint256",
                  name: "snapshotAmount",
                  type: "uint256"
                },
                {
                  internalType: "uint256",
                  name: "snapshotSupply",
                  type: "uint256"
                },
                {
                  internalType: "uint256",
                  name: "remainingAmount",
                  type: "uint256"
                },
                {
                  internalType: "uint256",
                  name: "remainingSupply",
                  type: "uint256"
                }
              ],
              internalType: "struct RedemptionManager.LegacyPropertyImport[]",
              name: "items",
              type: "tuple[]"
            }
          ],
          name: "importLegacyPropertyBatch",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "_accessHub",
              type: "address"
            },
            {
              internalType: "address",
              name: "_configHub",
              type: "address"
            },
            {
              internalType: "address",
              name: "_userRegistry",
              type: "address"
            }
          ],
          name: "initialize",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "propertyToken",
              type: "address"
            }
          ],
          name: "isRedeemableAmountSet",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address[]",
              name: "propertyTokens",
              type: "address[]"
            }
          ],
          name: "migrateGlobalAccountingBatch",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "pause",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "paused",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "paymentToken",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "proxiableUUID",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "propertyToken",
              type: "address"
            }
          ],
          name: "redeemTokens",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          name: "redeemableAmountSet",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          name: "remainingRedeemableAmount",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          name: "remainingRedeemableSupply",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "expectedAllocated",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "expectedSnapshot",
              type: "uint256"
            }
          ],
          name: "reopenGlobalAccountingMigration",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "expectedTokenCount",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "expectedAllocated",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "expectedSnapshot",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "expectedOutstanding",
              type: "uint256"
            }
          ],
          name: "reopenLegacyImport",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "propertyToken",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "newAmount",
              type: "uint256"
            }
          ],
          name: "resetRedeemableAmount",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "manifestDigest",
              type: "bytes32"
            },
            {
              internalType: "bytes32",
              name: "reviewDigest",
              type: "bytes32"
            }
          ],
          name: "sealGlobalAccountingMigration",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "manifestDigest",
              type: "bytes32"
            },
            {
              internalType: "bytes32",
              name: "reviewDigest",
              type: "bytes32"
            }
          ],
          name: "sealLegacyImport",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "bool",
              name: "_enabled",
              type: "bool"
            }
          ],
          name: "setComplianceEnabled",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "_complianceRegistry",
              type: "address"
            }
          ],
          name: "setComplianceRegistry",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "newTimelock",
              type: "address"
            }
          ],
          name: "setUpgradeTimelock",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "expectedAllocated",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "expectedSnapshot",
              type: "uint256"
            }
          ],
          name: "startGlobalAccountingMigration",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "expectedTokenCount",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "expectedAllocated",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "expectedSnapshot",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "expectedOutstanding",
              type: "uint256"
            }
          ],
          name: "startLegacyImport",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "syncTreasuryFromConfigHub",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "totalAllocatedBalance",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "totalOutstandingSnapshotAmount",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          name: "totalRedeemableAmount",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "totalSnapshotAmount",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "treasury",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          name: "treasuryBalances",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "unpause",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "upgradeTimelock",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "newImplementation",
              type: "address"
            },
            {
              internalType: "bytes",
              name: "data",
              type: "bytes"
            }
          ],
          name: "upgradeToAndCall",
          outputs: [],
          stateMutability: "payable",
          type: "function"
        },
        {
          inputs: [],
          name: "userRegistry",
          outputs: [
            {
              internalType: "contract IUserRegistry",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "propertyToken",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "newAuctionBalance",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "newTotalBalance",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "depositor",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            }
          ],
          name: "AuctionFundsDeposited",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: "bool",
              name: "enabled",
              type: "bool"
            }
          ],
          name: "ComplianceEnabledSet",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "complianceRegistry",
              type: "address"
            }
          ],
          name: "ComplianceRegistrySet",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "oldConfigHub",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "newConfigHub",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "ConfigHubMigrated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "admin",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            }
          ],
          name: "ContractPaused",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "admin",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            }
          ],
          name: "ContractUnpaused",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "to",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "admin",
              type: "address"
            }
          ],
          name: "EmergencyWithdraw",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "payer",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "propertyToken",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "feeAmount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            }
          ],
          name: "FeePaid",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "propertyToken",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "newBalance",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "allocator",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            }
          ],
          name: "FundsAllocated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: "uint256",
              name: "totalAllocatedBalance",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "totalSnapshotAmount",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "operator",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            }
          ],
          name: "GlobalAccountingMigrationFinalized",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "uint256",
              name: "round",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "expectedAllocatedBalance",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "expectedSnapshotAmount",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "bytes32",
              name: "manifestDigest",
              type: "bytes32"
            },
            {
              indexed: false,
              internalType: "address",
              name: "operator",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            }
          ],
          name: "GlobalAccountingMigrationManifestCommitted",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "uint256",
              name: "round",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "expectedAllocatedBalance",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "expectedSnapshotAmount",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "operator",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            }
          ],
          name: "GlobalAccountingMigrationReopened",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "uint256",
              name: "round",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "bytes32",
              name: "manifestDigest",
              type: "bytes32"
            },
            {
              indexed: false,
              internalType: "bytes32",
              name: "reviewDigest",
              type: "bytes32"
            },
            {
              indexed: true,
              internalType: "address",
              name: "operator",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            }
          ],
          name: "GlobalAccountingMigrationSealed",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: "uint256",
              name: "expectedAllocatedBalance",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "expectedSnapshotAmount",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "operator",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            }
          ],
          name: "GlobalAccountingMigrationStarted",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "uint256",
              name: "round",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "expectedAllocatedBalance",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "expectedSnapshotAmount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "accumulatedAllocatedBalance",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "accumulatedSnapshotAmount",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "operator",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            }
          ],
          name: "GlobalAccountingMigrationTargetsAdjusted",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "propertyToken",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "allocatedBalance",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "snapshotAmount",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "operator",
              type: "address"
            }
          ],
          name: "GlobalAccountingTokenMigrated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "propertyToken",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "theoreticalAmount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "actualAmount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "scalingFactor",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            }
          ],
          name: "GlobalRedemptionReduced",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: "uint64",
              name: "version",
              type: "uint64"
            }
          ],
          name: "Initialized",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "uint256",
              name: "round",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "totalAllocatedBalance",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "totalSnapshotAmount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "totalOutstandingSnapshotAmount",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "operator",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            }
          ],
          name: "LegacyImportFinalized",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "uint256",
              name: "round",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "expectedTokenCount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "expectedAllocatedBalance",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "expectedSnapshotAmount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "expectedOutstandingAmount",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "bytes32",
              name: "manifestDigest",
              type: "bytes32"
            },
            {
              indexed: false,
              internalType: "address",
              name: "operator",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            }
          ],
          name: "LegacyImportManifestCommitted",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "uint256",
              name: "round",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "expectedTokenCount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "expectedAllocatedBalance",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "expectedSnapshotAmount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "expectedOutstandingAmount",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "operator",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            }
          ],
          name: "LegacyImportReopened",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "uint256",
              name: "round",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "trackedTokenCount",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "operator",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            }
          ],
          name: "LegacyImportResetScheduled",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "uint256",
              name: "round",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "bytes32",
              name: "manifestDigest",
              type: "bytes32"
            },
            {
              indexed: false,
              internalType: "bytes32",
              name: "reviewDigest",
              type: "bytes32"
            },
            {
              indexed: true,
              internalType: "address",
              name: "operator",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            }
          ],
          name: "LegacyImportSealed",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "uint256",
              name: "round",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "expectedTokenCount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "expectedAllocatedBalance",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "expectedSnapshotAmount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "expectedOutstandingAmount",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "operator",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            }
          ],
          name: "LegacyImportStarted",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "uint256",
              name: "round",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "fromIndex",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "clearedCount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "remainingCount",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "operator",
              type: "address"
            }
          ],
          name: "LegacyImportStateBatchCleared",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "uint256",
              name: "round",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "expectedTokenCount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "expectedAllocatedBalance",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "expectedSnapshotAmount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "expectedOutstandingAmount",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "operator",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            }
          ],
          name: "LegacyImportTargetsAdjusted",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "propertyToken",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "carriedAvailableBalance",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "snapshotAmount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "remainingAmount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "snapshotSupply",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "remainingSupply",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "operator",
              type: "address"
            }
          ],
          name: "LegacyPropertyImported",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "Paused",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "propertyToken",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "totalAmount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            }
          ],
          name: "RedeemableAmountSet",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "propertyToken",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "oldAmount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "newAmount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            }
          ],
          name: "RedeemableAmountUpdated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "propertyToken",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "initialTotalSupply",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "contractHeldSupply",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "redeemableSupply",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            }
          ],
          name: "RedeemableSupplySnapshotSet",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "propertyToken",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "user",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "theoreticalAmount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "actualAmount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            }
          ],
          name: "RedemptionAmountReduced",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "propertyToken",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "user",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "tokenAmount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "string",
              name: "reason",
              type: "string"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            }
          ],
          name: "TokenBurnFallback",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "user",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "propertyToken",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "tokenAmount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "grossPaymentAmount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "feeAmount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "netPaymentAmount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            }
          ],
          name: "TokensRedeemed",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "propertyToken",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "newTreasuryBalance",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "newTotalBalance",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "allocator",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            }
          ],
          name: "TreasuryFundsAllocated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "oldTreasury",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "newTreasury",
              type: "address"
            }
          ],
          name: "TreasuryUpdated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "Unpaused",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "previousTimelock",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "newTimelock",
              type: "address"
            }
          ],
          name: "UpgradeTimelockUpdated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "implementation",
              type: "address"
            }
          ],
          name: "Upgraded",
          type: "event"
        },
        {
          inputs: [],
          name: "AccessHubNotSet",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "target",
              type: "address"
            }
          ],
          name: "AddressEmptyCode",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "AddressInsufficientBalance",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "propertyToken",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "requestedAmount",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "availableAmount",
              type: "uint256"
            }
          ],
          name: "AmountExceedsAvailableBalance",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "user",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              internalType: "string",
              name: "reason",
              type: "string"
            }
          ],
          name: "BurnFailed",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "reason",
              type: "bytes32"
            }
          ],
          name: "ComplianceRejected",
          type: "error"
        },
        {
          inputs: [],
          name: "ConfigHubNotSet",
          type: "error"
        },
        {
          inputs: [],
          name: "ConfigHubUnavailable",
          type: "error"
        },
        {
          inputs: [],
          name: "ConfigHubUnchanged",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "implementation",
              type: "address"
            }
          ],
          name: "ERC1967InvalidImplementation",
          type: "error"
        },
        {
          inputs: [],
          name: "ERC1967NonPayable",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "requested",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "maxSurplus",
              type: "uint256"
            }
          ],
          name: "EmergencyWithdrawExceedsSurplus",
          type: "error"
        },
        {
          inputs: [],
          name: "EnforcedPause",
          type: "error"
        },
        {
          inputs: [],
          name: "ExpectedPause",
          type: "error"
        },
        {
          inputs: [],
          name: "FailedInnerCall",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "requested",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "actualReceived",
              type: "uint256"
            }
          ],
          name: "FundingTransferAmountMismatch",
          type: "error"
        },
        {
          inputs: [],
          name: "GlobalAccountingMigrationAlreadyCompleted",
          type: "error"
        },
        {
          inputs: [],
          name: "GlobalAccountingMigrationAlreadySealed",
          type: "error"
        },
        {
          inputs: [],
          name: "GlobalAccountingMigrationAlreadyStarted",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "expectedAllocated",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "accumulatedAllocated",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "expectedSnapshot",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "accumulatedSnapshot",
              type: "uint256"
            }
          ],
          name: "GlobalAccountingMigrationExpectedBelowAccumulated",
          type: "error"
        },
        {
          inputs: [],
          name: "GlobalAccountingMigrationInProgress",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "provided",
              type: "bytes32"
            },
            {
              internalType: "bytes32",
              name: "expected",
              type: "bytes32"
            }
          ],
          name: "GlobalAccountingMigrationManifestDigestMismatch",
          type: "error"
        },
        {
          inputs: [],
          name: "GlobalAccountingMigrationManifestDigestRequired",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "expectedAllocated",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "preparedAllocated",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "expectedSnapshot",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "preparedSnapshot",
              type: "uint256"
            }
          ],
          name: "GlobalAccountingMigrationManifestMismatch",
          type: "error"
        },
        {
          inputs: [],
          name: "GlobalAccountingMigrationManifestNotPrepared",
          type: "error"
        },
        {
          inputs: [],
          name: "GlobalAccountingMigrationNotCompleted",
          type: "error"
        },
        {
          inputs: [],
          name: "GlobalAccountingMigrationNotSealed",
          type: "error"
        },
        {
          inputs: [],
          name: "GlobalAccountingMigrationNotStarted",
          type: "error"
        },
        {
          inputs: [],
          name: "GlobalAccountingMigrationReviewDigestRequired",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "expectedAllocated",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "actualAllocated",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "expectedSnapshot",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "actualSnapshot",
              type: "uint256"
            }
          ],
          name: "GlobalAccountingMigrationTotalsMismatch",
          type: "error"
        },
        {
          inputs: [],
          name: "GlobalAccountingMutationBlockedDuringMigration",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "totalAllocated",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "contractBalance",
              type: "uint256"
            }
          ],
          name: "GlobalInvariantViolation",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "available",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "required",
              type: "uint256"
            }
          ],
          name: "InsufficientContractBalance",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "propertyToken",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "required",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "available",
              type: "uint256"
            }
          ],
          name: "InsufficientPropertyShare",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "user",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "requested",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "available",
              type: "uint256"
            }
          ],
          name: "InsufficientTokenBalance",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidAddress",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidConfigHub",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "contractAddress",
              type: "address"
            },
            {
              internalType: "string",
              name: "contractType",
              type: "string"
            }
          ],
          name: "InvalidContractAddress",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidInitialization",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "propertyToken",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "currentStatus",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "requiredStatus",
              type: "uint256"
            }
          ],
          name: "InvalidPropertyStatus",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            }
          ],
          name: "InvalidTokenAmount",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "user",
              type: "address"
            }
          ],
          name: "KYCNotApproved",
          type: "error"
        },
        {
          inputs: [],
          name: "LegacyImportAlreadyCompleted",
          type: "error"
        },
        {
          inputs: [],
          name: "LegacyImportAlreadySealed",
          type: "error"
        },
        {
          inputs: [],
          name: "LegacyImportAlreadyStarted",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "expectedBalance",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "actualBalance",
              type: "uint256"
            }
          ],
          name: "LegacyImportBalanceMismatch",
          type: "error"
        },
        {
          inputs: [],
          name: "LegacyImportInProgress",
          type: "error"
        },
        {
          inputs: [],
          name: "LegacyImportInvalidBatchSize",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "propertyToken",
              type: "address"
            }
          ],
          name: "LegacyImportInvalidSnapshotState",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "provided",
              type: "bytes32"
            },
            {
              internalType: "bytes32",
              name: "expected",
              type: "bytes32"
            }
          ],
          name: "LegacyImportManifestDigestMismatch",
          type: "error"
        },
        {
          inputs: [],
          name: "LegacyImportManifestDigestRequired",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "expectedTokenCount",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "preparedTokenCount",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "expectedAllocated",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "preparedAllocated",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "expectedSnapshot",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "preparedSnapshot",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "expectedOutstanding",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "preparedOutstanding",
              type: "uint256"
            }
          ],
          name: "LegacyImportManifestMismatch",
          type: "error"
        },
        {
          inputs: [],
          name: "LegacyImportManifestNotPrepared",
          type: "error"
        },
        {
          inputs: [],
          name: "LegacyImportNotCompleted",
          type: "error"
        },
        {
          inputs: [],
          name: "LegacyImportNotSealed",
          type: "error"
        },
        {
          inputs: [],
          name: "LegacyImportNotStarted",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "propertyToken",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "round",
              type: "uint256"
            }
          ],
          name: "LegacyImportPropertyAlreadyProcessed",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "propertyToken",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "remainingAmount",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "snapshotAmount",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "remainingSupply",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "snapshotSupply",
              type: "uint256"
            }
          ],
          name: "LegacyImportRemainingExceedsSnapshot",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "clearedCount",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "totalCount",
              type: "uint256"
            }
          ],
          name: "LegacyImportResetInProgress",
          type: "error"
        },
        {
          inputs: [],
          name: "LegacyImportResetNotInProgress",
          type: "error"
        },
        {
          inputs: [],
          name: "LegacyImportReviewDigestRequired",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "expectedCount",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "actualCount",
              type: "uint256"
            }
          ],
          name: "LegacyImportTokenCountMismatch",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "expectedAllocated",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "actualAllocated",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "expectedSnapshot",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "actualSnapshot",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "expectedOutstanding",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "actualOutstanding",
              type: "uint256"
            }
          ],
          name: "LegacyImportTotalsMismatch",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "role",
              type: "bytes32"
            },
            {
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "MissingRole",
          type: "error"
        },
        {
          inputs: [],
          name: "NotAdmin",
          type: "error"
        },
        {
          inputs: [],
          name: "NotEmergencyAdmin",
          type: "error"
        },
        {
          inputs: [],
          name: "NotInitializing",
          type: "error"
        },
        {
          inputs: [],
          name: "NotUpgrader",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "oldToken",
              type: "address"
            },
            {
              internalType: "address",
              name: "newToken",
              type: "address"
            }
          ],
          name: "PaymentTokenRotationNotAllowed",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "propertyToken",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "newStatus",
              type: "uint256"
            }
          ],
          name: "PropertyStatusUpdateFailed",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "propertyToken",
              type: "address"
            },
            {
              internalType: "string",
              name: "reason",
              type: "string"
            }
          ],
          name: "PropertyTokenCallFailed",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "propertyToken",
              type: "address"
            }
          ],
          name: "RedeemableAmountNotSet",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "grossPayment",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "minPayment",
              type: "uint256"
            }
          ],
          name: "RedemptionAmountTooSmall",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "contractBalance",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "outstandingAmount",
              type: "uint256"
            }
          ],
          name: "RedemptionFrozenDueToGlobalDeficit",
          type: "error"
        },
        {
          inputs: [],
          name: "ReentrancyGuardReentrantCall",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            }
          ],
          name: "SafeERC20FailedOperation",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "totalSnapshots",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "contractBalance",
              type: "uint256"
            }
          ],
          name: "SnapshotExceedsContractBalance",
          type: "error"
        },
        {
          inputs: [],
          name: "TimelockNotSet",
          type: "error"
        },
        {
          inputs: [],
          name: "TimelockZeroAddress",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "from",
              type: "address"
            },
            {
              internalType: "address",
              name: "to",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            }
          ],
          name: "TransferFailed",
          type: "error"
        },
        {
          inputs: [],
          name: "UUPSUnauthorizedCallContext",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "slot",
              type: "bytes32"
            }
          ],
          name: "UUPSUnsupportedProxiableUUID",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "UnauthorizedTimelock",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "candidate",
              type: "address"
            },
            {
              internalType: "bytes32",
              name: "actual",
              type: "bytes32"
            },
            {
              internalType: "bytes32",
              name: "expected",
              type: "bytes32"
            }
          ],
          name: "UpgradeTimelockCodehashMismatch",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "providedDelay",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "minAllowed",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "maxAllowed",
              type: "uint256"
            }
          ],
          name: "UpgradeTimelockDelayOutOfRange",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "timelock",
              type: "address"
            }
          ],
          name: "UpgradeTimelockDelayReadFailed",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "candidate",
              type: "address"
            }
          ],
          name: "UpgradeTimelockMustBeContract",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "timelock",
              type: "address"
            }
          ],
          name: "UpgradeTimelockNotStandard",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "propertyToken",
              type: "address"
            }
          ],
          name: "ZeroInitialTotalSupply",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "propertyToken",
              type: "address"
            }
          ],
          name: "ZeroRedeemableSupply",
          type: "error"
        }
      ],
      contractName: "RedemptionManager",
      exportedAt: "2026-06-18T11:40:17Z",
      exportedFrom: "e1a2937",
      version: "0.0.0"
    };
  }
});

// src/abi/RedemptionStrategy.json
var require_RedemptionStrategy = __commonJS({
  "src/abi/RedemptionStrategy.json"(exports2, module2) {
    module2.exports = {
      abi: [
        {
          inputs: [],
          stateMutability: "nonpayable",
          type: "constructor"
        },
        {
          inputs: [],
          name: "COMPLIANCE_OFFICER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "DEFAULT_ADMIN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "EMERGENCY_WITHDRAWER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "GOVERNANCE_ADMIN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "OPERATIONS_MANAGER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "OPERATOR_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "PAUSE_GUARDIAN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "RENT_ADMIN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "SYSTEM_CONFIG_MANAGER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "UPGRADER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "UPGRADE_INTERFACE_VERSION",
          outputs: [
            {
              internalType: "string",
              name: "",
              type: "string"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "accessHub",
          outputs: [
            {
              internalType: "contract IAccessHub",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "bytes",
              name: "data",
              type: "bytes"
            }
          ],
          name: "decodePropertyToken",
          outputs: [
            {
              internalType: "address",
              name: "propertyToken",
              type: "address"
            }
          ],
          stateMutability: "pure",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              internalType: "address",
              name: "recipient",
              type: "address"
            }
          ],
          name: "emergencyWithdraw",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              internalType: "bytes",
              name: "data",
              type: "bytes"
            }
          ],
          name: "execute",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "getStrategyDescription",
          outputs: [
            {
              internalType: "string",
              name: "description",
              type: "string"
            }
          ],
          stateMutability: "pure",
          type: "function"
        },
        {
          inputs: [],
          name: "getStrategyName",
          outputs: [
            {
              internalType: "string",
              name: "name",
              type: "string"
            }
          ],
          stateMutability: "pure",
          type: "function"
        },
        {
          inputs: [],
          name: "getStrategyVersion",
          outputs: [
            {
              internalType: "string",
              name: "strategyVersion",
              type: "string"
            }
          ],
          stateMutability: "pure",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "_accessHub",
              type: "address"
            },
            {
              internalType: "address",
              name: "_redemptionContract",
              type: "address"
            },
            {
              internalType: "address",
              name: "_treasury",
              type: "address"
            }
          ],
          name: "initialize",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "_accessHub",
              type: "address"
            },
            {
              internalType: "address",
              name: "_upgradeTimelock",
              type: "address"
            }
          ],
          name: "initializeV2",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "owner",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "proxiableUUID",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "redemptionContract",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "renounceOwnership",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "newTimelock",
              type: "address"
            }
          ],
          name: "setUpgradeTimelock",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "newOwner",
              type: "address"
            }
          ],
          name: "transferOwnership",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "treasury",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "_newRedemptionContract",
              type: "address"
            }
          ],
          name: "updateRedemptionContract",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "_newTreasury",
              type: "address"
            }
          ],
          name: "updateTreasury",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "upgradeTimelock",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "newImplementation",
              type: "address"
            },
            {
              internalType: "bytes",
              name: "data",
              type: "bytes"
            }
          ],
          name: "upgradeToAndCall",
          outputs: [],
          stateMutability: "payable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              internalType: "bytes",
              name: "data",
              type: "bytes"
            }
          ],
          name: "validateParameters",
          outputs: [
            {
              internalType: "bool",
              name: "isValid",
              type: "bool"
            },
            {
              internalType: "string",
              name: "reason",
              type: "string"
            }
          ],
          stateMutability: "pure",
          type: "function"
        },
        {
          inputs: [],
          name: "version",
          outputs: [
            {
              internalType: "string",
              name: "",
              type: "string"
            }
          ],
          stateMutability: "pure",
          type: "function"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: "uint64",
              name: "version",
              type: "uint64"
            }
          ],
          name: "Initialized",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "previousOwner",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "newOwner",
              type: "address"
            }
          ],
          name: "OwnershipTransferred",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              indexed: true,
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "propertyToken",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            }
          ],
          name: "RedemptionExecuted",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              indexed: true,
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "bytes",
              name: "data",
              type: "bytes"
            },
            {
              indexed: true,
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            }
          ],
          name: "StrategyExecuted",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "oldRedemptionContract",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "newRedemptionContract",
              type: "address"
            }
          ],
          name: "StrategyParametersUpdated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "previousTimelock",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "newTimelock",
              type: "address"
            }
          ],
          name: "UpgradeTimelockUpdated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "implementation",
              type: "address"
            }
          ],
          name: "Upgraded",
          type: "event"
        },
        {
          inputs: [],
          name: "AccessHubAlreadyInitialized",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "target",
              type: "address"
            }
          ],
          name: "AddressEmptyCode",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "AddressInsufficientBalance",
          type: "error"
        },
        {
          inputs: [],
          name: "AllowanceNotConsumed",
          type: "error"
        },
        {
          inputs: [],
          name: "ApprovalFailed",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "implementation",
              type: "address"
            }
          ],
          name: "ERC1967InvalidImplementation",
          type: "error"
        },
        {
          inputs: [],
          name: "ERC1967NonPayable",
          type: "error"
        },
        {
          inputs: [],
          name: "FailedInnerCall",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidAccessHubAddress",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidData",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "string",
              name: "reason",
              type: "string"
            }
          ],
          name: "InvalidExecutionParameters",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidInitialization",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidPropertyTokenAddress",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidRedemptionContractAddress",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidTokenAddress",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidTreasuryAddress",
          type: "error"
        },
        {
          inputs: [],
          name: "NotInitializing",
          type: "error"
        },
        {
          inputs: [],
          name: "OnlySelfCallAllowed",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "owner",
              type: "address"
            }
          ],
          name: "OwnableInvalidOwner",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "OwnableUnauthorizedAccount",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "string",
              name: "reason",
              type: "string"
            }
          ],
          name: "RedemptionContractCallFailed",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            }
          ],
          name: "SafeERC20FailedOperation",
          type: "error"
        },
        {
          inputs: [],
          name: "TimelockNotSet",
          type: "error"
        },
        {
          inputs: [],
          name: "TimelockZeroAddress",
          type: "error"
        },
        {
          inputs: [],
          name: "UUPSUnauthorizedCallContext",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "slot",
              type: "bytes32"
            }
          ],
          name: "UUPSUnsupportedProxiableUUID",
          type: "error"
        },
        {
          inputs: [],
          name: "UnauthorizedCaller",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "UnauthorizedTimelock",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "candidate",
              type: "address"
            },
            {
              internalType: "bytes32",
              name: "actual",
              type: "bytes32"
            },
            {
              internalType: "bytes32",
              name: "expected",
              type: "bytes32"
            }
          ],
          name: "UpgradeTimelockCodehashMismatch",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "providedDelay",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "minAllowed",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "maxAllowed",
              type: "uint256"
            }
          ],
          name: "UpgradeTimelockDelayOutOfRange",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "timelock",
              type: "address"
            }
          ],
          name: "UpgradeTimelockDelayReadFailed",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "candidate",
              type: "address"
            }
          ],
          name: "UpgradeTimelockMustBeContract",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "timelock",
              type: "address"
            }
          ],
          name: "UpgradeTimelockNotStandard",
          type: "error"
        },
        {
          inputs: [],
          name: "ZeroAmount",
          type: "error"
        }
      ],
      contractName: "RedemptionStrategy",
      exportedAt: "2026-06-18T11:40:17Z",
      exportedFrom: "e1a2937",
      version: "0.0.0"
    };
  }
});

// src/abi/RentCustodyContract.json
var require_RentCustodyContract = __commonJS({
  "src/abi/RentCustodyContract.json"(exports2, module2) {
    module2.exports = {
      abi: [
        {
          inputs: [],
          stateMutability: "nonpayable",
          type: "constructor"
        },
        {
          inputs: [],
          name: "COMPLIANCE_OFFICER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "EMERGENCY_WITHDRAWER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "GOVERNANCE_ADMIN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "MAX_BATCH_SIZE_LIMIT",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "MAX_DEPOSIT_AMOUNT",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "MIN_DEPOSIT_AMOUNT",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "OPERATIONS_MANAGER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "OPERATOR_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "PAUSE_GUARDIAN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "RENT_ADMIN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "SYSTEM_CONFIG_MANAGER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "UPGRADER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "UPGRADE_INTERFACE_VERSION",
          outputs: [
            {
              internalType: "string",
              name: "",
              type: "string"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "contract IERC20",
              name: "token",
              type: "address"
            },
            {
              internalType: "address",
              name: "to",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            }
          ],
          name: "_safeTransferWrapper",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "accessHub",
          outputs: [
            {
              internalType: "contract IAccessHub",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "configHub",
          outputs: [
            {
              internalType: "contract IConfigHub",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "defaultPaymentToken",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "defaultTokenLiabilityInitialized",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "depositCount",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "houseId",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            }
          ],
          name: "depositForHouse",
          outputs: [
            {
              internalType: "uint256",
              name: "depositId",
              type: "uint256"
            }
          ],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          name: "depositRecords",
          outputs: [
            {
              internalType: "uint256",
              name: "depositId",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "houseId",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            },
            {
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              internalType: "address",
              name: "depositor",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "distributionId",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "houseId",
              type: "uint256"
            },
            {
              internalType: "address[]",
              name: "recipients",
              type: "address[]"
            },
            {
              internalType: "uint256[]",
              name: "amounts",
              type: "uint256[]"
            }
          ],
          name: "distributeRentForHouse",
          outputs: [
            {
              components: [
                {
                  internalType: "uint256",
                  name: "distributionId",
                  type: "uint256"
                },
                {
                  internalType: "uint256",
                  name: "houseId",
                  type: "uint256"
                },
                {
                  internalType: "uint256",
                  name: "totalAmount",
                  type: "uint256"
                },
                {
                  internalType: "uint256",
                  name: "timestamp",
                  type: "uint256"
                },
                {
                  internalType: "uint128",
                  name: "successCount",
                  type: "uint128"
                },
                {
                  internalType: "uint128",
                  name: "failCount",
                  type: "uint128"
                },
                {
                  internalType: "address",
                  name: "token",
                  type: "address"
                },
                {
                  internalType: "address",
                  name: "distributor",
                  type: "address"
                },
                {
                  internalType: "uint256",
                  name: "sequenceId",
                  type: "uint256"
                }
              ],
              internalType: "struct RentCustodyContract.DistributionDetail",
              name: "result",
              type: "tuple"
            }
          ],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "distributionCount",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          name: "distributionRecords",
          outputs: [
            {
              internalType: "uint256",
              name: "distributionId",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "houseId",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "totalAmount",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            },
            {
              internalType: "uint128",
              name: "successCount",
              type: "uint128"
            },
            {
              internalType: "uint128",
              name: "failCount",
              type: "uint128"
            },
            {
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              internalType: "address",
              name: "distributor",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "sequenceId",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          name: "distributionSequenceCount",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            }
          ],
          name: "emergencyWithdraw",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              internalType: "address",
              name: "to",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            }
          ],
          name: "emergencyWithdraw",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            }
          ],
          name: "getContractBalance",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "getDefaultTokenSurplus",
          outputs: [
            {
              internalType: "uint256",
              name: "surplus",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "liability",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "balance",
              type: "uint256"
            },
            {
              internalType: "bool",
              name: "initialized",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "depositId",
              type: "uint256"
            }
          ],
          name: "getDepositRecord",
          outputs: [
            {
              components: [
                {
                  internalType: "uint256",
                  name: "depositId",
                  type: "uint256"
                },
                {
                  internalType: "uint256",
                  name: "houseId",
                  type: "uint256"
                },
                {
                  internalType: "uint256",
                  name: "amount",
                  type: "uint256"
                },
                {
                  internalType: "uint256",
                  name: "timestamp",
                  type: "uint256"
                },
                {
                  internalType: "address",
                  name: "token",
                  type: "address"
                },
                {
                  internalType: "address",
                  name: "depositor",
                  type: "address"
                }
              ],
              internalType: "struct RentCustodyContract.DepositRecord",
              name: "",
              type: "tuple"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "distributionId",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "sequenceId",
              type: "uint256"
            }
          ],
          name: "getDistributionBySequence",
          outputs: [
            {
              components: [
                {
                  internalType: "uint256",
                  name: "distributionId",
                  type: "uint256"
                },
                {
                  internalType: "uint256",
                  name: "houseId",
                  type: "uint256"
                },
                {
                  internalType: "uint256",
                  name: "totalAmount",
                  type: "uint256"
                },
                {
                  internalType: "uint256",
                  name: "timestamp",
                  type: "uint256"
                },
                {
                  internalType: "uint128",
                  name: "successCount",
                  type: "uint128"
                },
                {
                  internalType: "uint128",
                  name: "failCount",
                  type: "uint128"
                },
                {
                  internalType: "address",
                  name: "token",
                  type: "address"
                },
                {
                  internalType: "address",
                  name: "distributor",
                  type: "address"
                },
                {
                  internalType: "uint256",
                  name: "sequenceId",
                  type: "uint256"
                }
              ],
              internalType: "struct RentCustodyContract.DistributionDetail",
              name: "",
              type: "tuple"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "distributionId",
              type: "uint256"
            }
          ],
          name: "getDistributionCount",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "distributionId",
              type: "uint256"
            }
          ],
          name: "getDistributionRecord",
          outputs: [
            {
              components: [
                {
                  internalType: "uint256",
                  name: "distributionId",
                  type: "uint256"
                },
                {
                  internalType: "uint256",
                  name: "houseId",
                  type: "uint256"
                },
                {
                  internalType: "uint256",
                  name: "totalAmount",
                  type: "uint256"
                },
                {
                  internalType: "uint256",
                  name: "timestamp",
                  type: "uint256"
                },
                {
                  internalType: "uint128",
                  name: "successCount",
                  type: "uint128"
                },
                {
                  internalType: "uint128",
                  name: "failCount",
                  type: "uint128"
                },
                {
                  internalType: "address",
                  name: "token",
                  type: "address"
                },
                {
                  internalType: "address",
                  name: "distributor",
                  type: "address"
                },
                {
                  internalType: "uint256",
                  name: "sequenceId",
                  type: "uint256"
                }
              ],
              internalType: "struct RentCustodyContract.DistributionDetail",
              name: "",
              type: "tuple"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "houseId",
              type: "uint256"
            }
          ],
          name: "getHouseBalance",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "houseId",
              type: "uint256"
            }
          ],
          name: "getHouseBalanceDetails",
          outputs: [
            {
              components: [
                {
                  internalType: "uint256",
                  name: "totalDeposited",
                  type: "uint256"
                },
                {
                  internalType: "uint256",
                  name: "totalDistributed",
                  type: "uint256"
                },
                {
                  internalType: "uint256",
                  name: "currentBalance",
                  type: "uint256"
                },
                {
                  internalType: "uint256",
                  name: "lastUpdateTime",
                  type: "uint256"
                }
              ],
              internalType: "struct RentCustodyContract.HouseBalance",
              name: "",
              type: "tuple"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          name: "houseBalances",
          outputs: [
            {
              internalType: "uint256",
              name: "totalDeposited",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "totalDistributed",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "currentBalance",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "lastUpdateTime",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "_accessHub",
              type: "address"
            },
            {
              internalType: "address",
              name: "_configHub",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "_maxBatchSize",
              type: "uint256"
            }
          ],
          name: "initialize",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "isPaused",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "maxBatchSize",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "pause",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "paused",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "proxiableUUID",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "refreshDefaultPaymentToken",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "_maxBatchSize",
              type: "uint256"
            }
          ],
          name: "setMaxBatchSize",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "newTimelock",
              type: "address"
            }
          ],
          name: "setUpgradeTimelock",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "systemConfig",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "trackedDefaultTokenLiability",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "unpause",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "upgradeTimelock",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "newImplementation",
              type: "address"
            },
            {
              internalType: "bytes",
              name: "data",
              type: "bytes"
            }
          ],
          name: "upgradeToAndCall",
          outputs: [],
          stateMutability: "payable",
          type: "function"
        },
        {
          inputs: [],
          name: "version",
          outputs: [
            {
              internalType: "string",
              name: "",
              type: "string"
            }
          ],
          stateMutability: "pure",
          type: "function"
        },
        {
          inputs: [],
          name: "versionDetails",
          outputs: [
            {
              internalType: "uint256",
              name: "major",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "minor",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "patch",
              type: "uint256"
            }
          ],
          stateMutability: "pure",
          type: "function"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "oldConfigHub",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "newConfigHub",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "ConfigHubMigrated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "accessHub",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "configHub",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "defaultPaymentToken",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "maxBatchSize",
              type: "uint256"
            }
          ],
          name: "ContractInitialized",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "uint256",
              name: "depositId",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "depositor",
              type: "address"
            }
          ],
          name: "DepositCreated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "admin",
              type: "address"
            }
          ],
          name: "EmergencyAdminUsed",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "to",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "operator",
              type: "address"
            }
          ],
          name: "EmergencyWithdraw",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: "uint64",
              name: "version",
              type: "uint64"
            }
          ],
          name: "Initialized",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "uint256",
              name: "oldMaxBatchSize",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "uint256",
              name: "newMaxBatchSize",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "operator",
              type: "address"
            }
          ],
          name: "MaxBatchSizeUpdated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "uint256",
              name: "distributionId",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "uint256",
              name: "failedAmount",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "uint128",
              name: "failCount",
              type: "uint128"
            }
          ],
          name: "PartialDistributionFailure",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "Paused",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "uint256",
              name: "distributionId",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "uint256",
              name: "houseId",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "uint256",
              name: "sequenceId",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "totalAmount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint128",
              name: "successCount",
              type: "uint128"
            },
            {
              indexed: false,
              internalType: "uint128",
              name: "failCount",
              type: "uint128"
            },
            {
              indexed: false,
              internalType: "address",
              name: "distributor",
              type: "address"
            }
          ],
          name: "RentDistributed",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "recipient",
              type: "address"
            },
            {
              indexed: true,
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "string",
              name: "reason",
              type: "string"
            }
          ],
          name: "TransferFailed",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "Unpaused",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "previousTimelock",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "newTimelock",
              type: "address"
            }
          ],
          name: "UpgradeTimelockUpdated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "implementation",
              type: "address"
            }
          ],
          name: "Upgraded",
          type: "event"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "target",
              type: "address"
            }
          ],
          name: "AddressEmptyCode",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "AddressInsufficientBalance",
          type: "error"
        },
        {
          inputs: [],
          name: "ArraysLengthMismatch",
          type: "error"
        },
        {
          inputs: [],
          name: "ConfigHubUnavailable",
          type: "error"
        },
        {
          inputs: [],
          name: "ConfigHubUnchanged",
          type: "error"
        },
        {
          inputs: [],
          name: "ContractPaused",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "balance",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "liability",
              type: "uint256"
            }
          ],
          name: "DefaultTokenLiabilityInvariantBroken",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "requested",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "received",
              type: "uint256"
            }
          ],
          name: "DepositAmountMismatch",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "depositId",
              type: "uint256"
            }
          ],
          name: "DuplicateDepositId",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "distributionId",
              type: "uint256"
            }
          ],
          name: "DuplicateDistributionId",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "implementation",
              type: "address"
            }
          ],
          name: "ERC1967InvalidImplementation",
          type: "error"
        },
        {
          inputs: [],
          name: "ERC1967NonPayable",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "requested",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "maxSurplus",
              type: "uint256"
            }
          ],
          name: "EmergencyWithdrawExceedsSurplus",
          type: "error"
        },
        {
          inputs: [],
          name: "EmptyArray",
          type: "error"
        },
        {
          inputs: [],
          name: "EnforcedPause",
          type: "error"
        },
        {
          inputs: [],
          name: "ExceedsMaxAmount",
          type: "error"
        },
        {
          inputs: [],
          name: "ExpectedPause",
          type: "error"
        },
        {
          inputs: [],
          name: "FailedInnerCall",
          type: "error"
        },
        {
          inputs: [],
          name: "InsufficientBalance",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidAmount",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidBatchSize",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidConfigHub",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidHouseId",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidInitialization",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidInput",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidSequenceId",
          type: "error"
        },
        {
          inputs: [],
          name: "NotEmergencyAdmin",
          type: "error"
        },
        {
          inputs: [],
          name: "NotInitializing",
          type: "error"
        },
        {
          inputs: [],
          name: "OnlySelfCallAllowed",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "cachedToken",
              type: "address"
            },
            {
              internalType: "address",
              name: "configToken",
              type: "address"
            }
          ],
          name: "PaymentTokenRotationNotAllowed",
          type: "error"
        },
        {
          inputs: [],
          name: "ReentrancyGuardReentrantCall",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            }
          ],
          name: "SafeERC20FailedOperation",
          type: "error"
        },
        {
          inputs: [],
          name: "TimelockNotSet",
          type: "error"
        },
        {
          inputs: [],
          name: "TimelockZeroAddress",
          type: "error"
        },
        {
          inputs: [],
          name: "UUPSUnauthorizedCallContext",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "slot",
              type: "bytes32"
            }
          ],
          name: "UUPSUnsupportedProxiableUUID",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "UnauthorizedAccess",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "UnauthorizedTimelock",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "UnauthorizedUpgrade",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "candidate",
              type: "address"
            },
            {
              internalType: "bytes32",
              name: "actual",
              type: "bytes32"
            },
            {
              internalType: "bytes32",
              name: "expected",
              type: "bytes32"
            }
          ],
          name: "UpgradeTimelockCodehashMismatch",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "providedDelay",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "minAllowed",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "maxAllowed",
              type: "uint256"
            }
          ],
          name: "UpgradeTimelockDelayOutOfRange",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "timelock",
              type: "address"
            }
          ],
          name: "UpgradeTimelockDelayReadFailed",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "candidate",
              type: "address"
            }
          ],
          name: "UpgradeTimelockMustBeContract",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "timelock",
              type: "address"
            }
          ],
          name: "UpgradeTimelockNotStandard",
          type: "error"
        },
        {
          inputs: [],
          name: "ZeroAddress",
          type: "error"
        }
      ],
      contractName: "RentCustodyContract",
      exportedAt: "2026-06-18T11:40:17Z",
      exportedFrom: "e1a2937",
      version: "0.0.0"
    };
  }
});

// src/abi/TradeContract.json
var require_TradeContract = __commonJS({
  "src/abi/TradeContract.json"(exports2, module2) {
    module2.exports = {
      abi: [
        {
          inputs: [],
          stateMutability: "nonpayable",
          type: "constructor"
        },
        {
          inputs: [],
          name: "COMPLIANCE_OFFICER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "EMERGENCY_WITHDRAWER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "GOVERNANCE_ADMIN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "OPERATIONS_MANAGER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "OPERATOR_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "PAUSE_GUARDIAN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "RENT_ADMIN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "SYSTEM_CONFIG_MANAGER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "UPGRADER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "UPGRADE_INTERFACE_VERSION",
          outputs: [
            {
              internalType: "string",
              name: "",
              type: "string"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "accessHub",
          outputs: [
            {
              internalType: "contract IAccessHub",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          name: "adjustEscrowMigrationExpectedCounts",
          outputs: [],
          stateMutability: "pure",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          name: "blacklist",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "sellOrderId",
              type: "uint256"
            }
          ],
          name: "buyOrder",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "sellOrderId",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "deadline",
              type: "uint256"
            },
            {
              internalType: "uint8",
              name: "v",
              type: "uint8"
            },
            {
              internalType: "bytes32",
              name: "r",
              type: "bytes32"
            },
            {
              internalType: "bytes32",
              name: "s",
              type: "bytes32"
            }
          ],
          name: "buyOrderWithPermit",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "orderId",
              type: "uint256"
            }
          ],
          name: "cancelOrder",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            },
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          name: "commitEscrowMigrationManifest",
          outputs: [],
          stateMutability: "pure",
          type: "function"
        },
        {
          inputs: [],
          name: "complianceEnabled",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "complianceRegistry",
          outputs: [
            {
              internalType: "contract IComplianceRegistry",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "configHub",
          outputs: [
            {
              internalType: "contract IConfigHub",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "cooldownPeriod",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              internalType: "string",
              name: "propertyId",
              type: "string"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "price",
              type: "uint256"
            }
          ],
          name: "createBuyOrder",
          outputs: [
            {
              internalType: "uint256",
              name: "orderId",
              type: "uint256"
            }
          ],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              internalType: "string",
              name: "propertyId",
              type: "string"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "price",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "deadline",
              type: "uint256"
            },
            {
              internalType: "uint8",
              name: "v",
              type: "uint8"
            },
            {
              internalType: "bytes32",
              name: "r",
              type: "bytes32"
            },
            {
              internalType: "bytes32",
              name: "s",
              type: "bytes32"
            }
          ],
          name: "createBuyOrderWithPermit",
          outputs: [
            {
              internalType: "uint256",
              name: "orderId",
              type: "uint256"
            }
          ],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              internalType: "string",
              name: "propertyId",
              type: "string"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "price",
              type: "uint256"
            }
          ],
          name: "createSellOrder",
          outputs: [
            {
              internalType: "uint256",
              name: "orderId",
              type: "uint256"
            }
          ],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              internalType: "string",
              name: "propertyId",
              type: "string"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "price",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "deadline",
              type: "uint256"
            },
            {
              internalType: "uint8",
              name: "v",
              type: "uint8"
            },
            {
              internalType: "bytes32",
              name: "r",
              type: "bytes32"
            },
            {
              internalType: "bytes32",
              name: "s",
              type: "bytes32"
            }
          ],
          name: "createSellOrderWithPermit",
          outputs: [
            {
              internalType: "uint256",
              name: "orderId",
              type: "uint256"
            }
          ],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              internalType: "address",
              name: "to",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            }
          ],
          name: "emergencyWithdraw",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "finalizeEscrowMigration",
          outputs: [],
          stateMutability: "pure",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            }
          ],
          name: "getEscrowStatus",
          outputs: [
            {
              internalType: "uint256",
              name: "liability",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "balance",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "withdrawable",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "_accessHub",
              type: "address"
            },
            {
              internalType: "address",
              name: "_configHub",
              type: "address"
            },
            {
              internalType: "address",
              name: "_userRegistry",
              type: "address"
            }
          ],
          name: "initialize",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "maxTradeAmount",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256[]",
              name: "",
              type: "uint256[]"
            }
          ],
          name: "migrateLegacyBuyOrdersBatch",
          outputs: [],
          stateMutability: "pure",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256[]",
              name: "",
              type: "uint256[]"
            }
          ],
          name: "migrateLegacySellOrdersBatch",
          outputs: [],
          stateMutability: "pure",
          type: "function"
        },
        {
          inputs: [],
          name: "minTradeAmount",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          name: "orders",
          outputs: [
            {
              internalType: "uint256",
              name: "id",
              type: "uint256"
            },
            {
              internalType: "address",
              name: "creator",
              type: "address"
            },
            {
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              internalType: "string",
              name: "propertyId",
              type: "string"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "price",
              type: "uint256"
            },
            {
              internalType: "bool",
              name: "isSellOrder",
              type: "bool"
            },
            {
              internalType: "bool",
              name: "active",
              type: "bool"
            },
            {
              internalType: "uint40",
              name: "createdAt",
              type: "uint40"
            },
            {
              internalType: "uint256",
              name: "feeBps",
              type: "uint256"
            },
            {
              internalType: "address",
              name: "paymentToken",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "pause",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "paused",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "propertyTokenFactory",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "proxiableUUID",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "refreshTreasuryCache",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          name: "reopenEscrowMigration",
          outputs: [],
          stateMutability: "pure",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            },
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          name: "sealEscrowMigration",
          outputs: [],
          stateMutability: "pure",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "buyOrderId",
              type: "uint256"
            }
          ],
          name: "sellOrder",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "buyOrderId",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "deadline",
              type: "uint256"
            },
            {
              internalType: "uint8",
              name: "v",
              type: "uint8"
            },
            {
              internalType: "bytes32",
              name: "r",
              type: "bytes32"
            },
            {
              internalType: "bytes32",
              name: "s",
              type: "bytes32"
            }
          ],
          name: "sellOrderWithPermit",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "account",
              type: "address"
            },
            {
              internalType: "bool",
              name: "status",
              type: "bool"
            }
          ],
          name: "setBlacklist",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "bool",
              name: "_enabled",
              type: "bool"
            }
          ],
          name: "setComplianceEnabled",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "_complianceRegistry",
              type: "address"
            }
          ],
          name: "setComplianceRegistry",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "_cooldown",
              type: "uint256"
            }
          ],
          name: "setCooldownPeriod",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "_max",
              type: "uint256"
            }
          ],
          name: "setMaxTradeAmount",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "_min",
              type: "uint256"
            }
          ],
          name: "setMinTradeAmount",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "factory",
              type: "address"
            }
          ],
          name: "setPropertyTokenFactory",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "newTimelock",
              type: "address"
            }
          ],
          name: "setUpgradeTimelock",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          name: "startEscrowMigration",
          outputs: [],
          stateMutability: "pure",
          type: "function"
        },
        {
          inputs: [],
          name: "treasury",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "unpause",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "upgradeTimelock",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "newImplementation",
              type: "address"
            },
            {
              internalType: "bytes",
              name: "data",
              type: "bytes"
            }
          ],
          name: "upgradeToAndCall",
          outputs: [],
          stateMutability: "payable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          name: "userActiveOrderCount",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "userRegistry",
          outputs: [
            {
              internalType: "contract IUserRegistry",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "account",
              type: "address"
            },
            {
              indexed: true,
              internalType: "bool",
              name: "status",
              type: "bool"
            },
            {
              indexed: true,
              internalType: "uint40",
              name: "updateTime",
              type: "uint40"
            }
          ],
          name: "AddressBlacklisted",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "bool",
              name: "enabled",
              type: "bool"
            }
          ],
          name: "ComplianceEnabledSet",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "complianceRegistry",
              type: "address"
            }
          ],
          name: "ComplianceRegistrySet",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "oldConfigHub",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "newConfigHub",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "ConfigHubMigrated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "uint256",
              name: "oldPeriod",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "uint256",
              name: "newPeriod",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "uint40",
              name: "updateTime",
              type: "uint40"
            }
          ],
          name: "CooldownPeriodUpdated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "to",
              type: "address"
            },
            {
              indexed: true,
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint40",
              name: "timestamp",
              type: "uint40"
            }
          ],
          name: "EmergencyWithdraw",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: "uint256",
              name: "expectedActiveBuyOrders",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "expectedActiveSellOrders",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "currentMigratedBuyOrders",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "currentMigratedSellOrders",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "uint256",
              name: "revision",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "operator",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint40",
              name: "timestamp",
              type: "uint40"
            }
          ],
          name: "EscrowMigrationExpectedAdjusted",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: "uint256",
              name: "expectedActiveBuyOrders",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "migratedActiveBuyOrders",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "expectedActiveSellOrders",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "migratedActiveSellOrders",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "operator",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint40",
              name: "timestamp",
              type: "uint40"
            }
          ],
          name: "EscrowMigrationFinalized",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: "uint256",
              name: "expectedActiveBuyOrders",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "expectedActiveSellOrders",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "bytes32",
              name: "manifestDigest",
              type: "bytes32"
            },
            {
              indexed: true,
              internalType: "uint256",
              name: "revision",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "operator",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint40",
              name: "timestamp",
              type: "uint40"
            }
          ],
          name: "EscrowMigrationManifestCommitted",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: "uint256",
              name: "expectedActiveBuyOrders",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "expectedActiveSellOrders",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "currentMigratedBuyOrders",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "currentMigratedSellOrders",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "uint256",
              name: "revision",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "operator",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint40",
              name: "timestamp",
              type: "uint40"
            }
          ],
          name: "EscrowMigrationReopened",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "bytes32",
              name: "manifestDigest",
              type: "bytes32"
            },
            {
              indexed: false,
              internalType: "bytes32",
              name: "reviewDigest",
              type: "bytes32"
            },
            {
              indexed: true,
              internalType: "uint256",
              name: "revision",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "operator",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint40",
              name: "timestamp",
              type: "uint40"
            }
          ],
          name: "EscrowMigrationSealed",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: "uint256",
              name: "expectedActiveBuyOrders",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "expectedActiveSellOrders",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "operator",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint40",
              name: "timestamp",
              type: "uint40"
            }
          ],
          name: "EscrowMigrationStarted",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "uint256",
              name: "orderId",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "payer",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "address",
              name: "treasury",
              type: "address"
            }
          ],
          name: "FeePaid",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: "uint64",
              name: "version",
              type: "uint64"
            }
          ],
          name: "Initialized",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "uint256",
              name: "orderId",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "paymentToken",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "grossEscrow",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "address",
              name: "operator",
              type: "address"
            }
          ],
          name: "LegacyBuyOrderEscrowMigrated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "uint256",
              name: "orderId",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "escrowToken",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "escrowAmount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "address",
              name: "operator",
              type: "address"
            }
          ],
          name: "LegacySellOrderEscrowMigrated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "uint256",
              name: "oldAmount",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "uint256",
              name: "newAmount",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "uint40",
              name: "updateTime",
              type: "uint40"
            }
          ],
          name: "MaxTradeAmountUpdated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "uint256",
              name: "oldAmount",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "uint256",
              name: "newAmount",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "uint40",
              name: "updateTime",
              type: "uint40"
            }
          ],
          name: "MinTradeAmountUpdated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "uint256",
              name: "orderId",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "creator",
              type: "address"
            },
            {
              indexed: true,
              internalType: "uint256",
              name: "remainingAmount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint40",
              name: "timestamp",
              type: "uint40"
            }
          ],
          name: "OrderCancelled",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "uint256",
              name: "orderId",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "creator",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              indexed: false,
              internalType: "string",
              name: "propertyId",
              type: "string"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "price",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "bool",
              name: "isSellOrder",
              type: "bool"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "feeBps",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "address",
              name: "paymentToken",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint40",
              name: "timestamp",
              type: "uint40"
            }
          ],
          name: "OrderCreated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "uint256",
              name: "orderId",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "maker",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "taker",
              type: "address"
            },
            {
              indexed: false,
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              indexed: false,
              internalType: "string",
              name: "propertyId",
              type: "string"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "matchedAmount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "price",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "bool",
              name: "isSellOrder",
              type: "bool"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "fee",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "address",
              name: "paymentToken",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint40",
              name: "timestamp",
              type: "uint40"
            }
          ],
          name: "OrderExecuted",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "Paused",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "oldFactory",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "newFactory",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "PropertyTokenFactoryUpdated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "oldTreasury",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "newTreasury",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "TreasuryCacheRefreshed",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "Unpaused",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "previousTimelock",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "newTimelock",
              type: "address"
            }
          ],
          name: "UpgradeTimelockUpdated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "implementation",
              type: "address"
            }
          ],
          name: "Upgraded",
          type: "event"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "target",
              type: "address"
            }
          ],
          name: "AddressEmptyCode",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "AddressInsufficientBalance",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "max",
              type: "uint256"
            }
          ],
          name: "AmountAboveMaximum",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "min",
              type: "uint256"
            }
          ],
          name: "AmountBelowMinimum",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "Blacklisted",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "reason",
              type: "bytes32"
            }
          ],
          name: "ComplianceRejected",
          type: "error"
        },
        {
          inputs: [],
          name: "ConfigHubUnavailable",
          type: "error"
        },
        {
          inputs: [],
          name: "ConfigHubUnchanged",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "user",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "availableAt",
              type: "uint256"
            }
          ],
          name: "CooldownActive",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "implementation",
              type: "address"
            }
          ],
          name: "ERC1967InvalidImplementation",
          type: "error"
        },
        {
          inputs: [],
          name: "ERC1967NonPayable",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            }
          ],
          name: "EmergencyWithdrawFailed",
          type: "error"
        },
        {
          inputs: [],
          name: "EnforcedPause",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "currentLiability",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            }
          ],
          name: "EscrowLiabilityUnderflow",
          type: "error"
        },
        {
          inputs: [],
          name: "EscrowMigrationAlreadyCompleted",
          type: "error"
        },
        {
          inputs: [],
          name: "EscrowMigrationAlreadySealed",
          type: "error"
        },
        {
          inputs: [],
          name: "EscrowMigrationAlreadyStarted",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "expectedBuy",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "actualBuy",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "expectedSell",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "actualSell",
              type: "uint256"
            }
          ],
          name: "EscrowMigrationCountMismatch",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "expectedBuy",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "currentBuy",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "expectedSell",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "currentSell",
              type: "uint256"
            }
          ],
          name: "EscrowMigrationExpectedBelowCurrent",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "provided",
              type: "bytes32"
            },
            {
              internalType: "bytes32",
              name: "expected",
              type: "bytes32"
            }
          ],
          name: "EscrowMigrationManifestDigestMismatch",
          type: "error"
        },
        {
          inputs: [],
          name: "EscrowMigrationManifestDigestRequired",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "expectedBuy",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "preparedBuy",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "expectedSell",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "preparedSell",
              type: "uint256"
            }
          ],
          name: "EscrowMigrationManifestMismatch",
          type: "error"
        },
        {
          inputs: [],
          name: "EscrowMigrationManifestNotPrepared",
          type: "error"
        },
        {
          inputs: [],
          name: "EscrowMigrationNotCompleted",
          type: "error"
        },
        {
          inputs: [],
          name: "EscrowMigrationNotSealed",
          type: "error"
        },
        {
          inputs: [],
          name: "EscrowMigrationNotStarted",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "orderId",
              type: "uint256"
            }
          ],
          name: "EscrowMigrationOrderInvalid",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "orderId",
              type: "uint256"
            }
          ],
          name: "EscrowMigrationPendingForOrder",
          type: "error"
        },
        {
          inputs: [],
          name: "EscrowMigrationReviewDigestRequired",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "requested",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "withdrawable",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "liability",
              type: "uint256"
            }
          ],
          name: "EscrowProtectedBalance",
          type: "error"
        },
        {
          inputs: [],
          name: "ExpectedPause",
          type: "error"
        },
        {
          inputs: [],
          name: "FailedInnerCall",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              internalType: "address",
              name: "owner",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "need",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "have",
              type: "uint256"
            }
          ],
          name: "InsufficientAllowance",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidAddress",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidConfigHub",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidInitialization",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "max",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "min",
              type: "uint256"
            }
          ],
          name: "InvalidMaxAmount",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "min",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "max",
              type: "uint256"
            }
          ],
          name: "InvalidMinAmount",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "orderId",
              type: "uint256"
            },
            {
              internalType: "bool",
              name: "expected",
              type: "bool"
            },
            {
              internalType: "bool",
              name: "actual",
              type: "bool"
            }
          ],
          name: "InvalidOrderType",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "price",
              type: "uint256"
            }
          ],
          name: "InvalidPrice",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "string",
              name: "propertyId",
              type: "string"
            },
            {
              internalType: "address",
              name: "providedToken",
              type: "address"
            },
            {
              internalType: "address",
              name: "expectedToken",
              type: "address"
            }
          ],
          name: "InvalidPropertyBinding",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "factory",
              type: "address"
            }
          ],
          name: "InvalidPropertyTokenFactory",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              internalType: "uint8",
              name: "decimals",
              type: "uint8"
            }
          ],
          name: "InvalidTokenDecimals",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "user",
              type: "address"
            }
          ],
          name: "KYCRequired",
          type: "error"
        },
        {
          inputs: [],
          name: "MathOverflowedMulDiv",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "role",
              type: "bytes32"
            },
            {
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "MissingRole",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "NotAdmin",
          type: "error"
        },
        {
          inputs: [],
          name: "NotInitializing",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "NotOrderCreator",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "NotUpgrader",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "orderId",
              type: "uint256"
            }
          ],
          name: "OrderNotActive",
          type: "error"
        },
        {
          inputs: [],
          name: "PaymentTokenUnset",
          type: "error"
        },
        {
          inputs: [],
          name: "PropertyTokenFactoryUnset",
          type: "error"
        },
        {
          inputs: [],
          name: "ReentrancyGuardReentrantCall",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            }
          ],
          name: "SafeERC20FailedOperation",
          type: "error"
        },
        {
          inputs: [],
          name: "TimelockNotSet",
          type: "error"
        },
        {
          inputs: [],
          name: "TimelockZeroAddress",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            }
          ],
          name: "TokenDecimalsCallFailed",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "user",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "current",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "max",
              type: "uint256"
            }
          ],
          name: "TooManyActiveOrders",
          type: "error"
        },
        {
          inputs: [],
          name: "TreasuryUnchanged",
          type: "error"
        },
        {
          inputs: [],
          name: "UUPSUnauthorizedCallContext",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "slot",
              type: "bytes32"
            }
          ],
          name: "UUPSUnsupportedProxiableUUID",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "UnauthorizedTimelock",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "candidate",
              type: "address"
            },
            {
              internalType: "bytes32",
              name: "actual",
              type: "bytes32"
            },
            {
              internalType: "bytes32",
              name: "expected",
              type: "bytes32"
            }
          ],
          name: "UpgradeTimelockCodehashMismatch",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "providedDelay",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "minAllowed",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "maxAllowed",
              type: "uint256"
            }
          ],
          name: "UpgradeTimelockDelayOutOfRange",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "timelock",
              type: "address"
            }
          ],
          name: "UpgradeTimelockDelayReadFailed",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "candidate",
              type: "address"
            }
          ],
          name: "UpgradeTimelockMustBeContract",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "timelock",
              type: "address"
            }
          ],
          name: "UpgradeTimelockNotStandard",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "price",
              type: "uint256"
            }
          ],
          name: "ZeroGrossOrder",
          type: "error"
        }
      ],
      contractName: "TradeContract",
      exportedAt: "2026-06-18T11:40:17Z",
      exportedFrom: "e1a2937",
      version: "0.0.0"
    };
  }
});

// src/abi/Treasury.json
var require_Treasury = __commonJS({
  "src/abi/Treasury.json"(exports2, module2) {
    module2.exports = {
      abi: [
        {
          inputs: [],
          stateMutability: "nonpayable",
          type: "constructor"
        },
        {
          inputs: [],
          name: "COMPLIANCE_OFFICER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "DEFAULT_ADMIN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "EMERGENCY_WITHDRAWER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "GOVERNANCE_ADMIN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "OPERATIONS_MANAGER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "OPERATOR_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "PAUSE_GUARDIAN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "RENT_ADMIN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "SYSTEM_CONFIG_MANAGER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "UPGRADER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "UPGRADE_INTERFACE_VERSION",
          outputs: [
            {
              internalType: "string",
              name: "",
              type: "string"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "accessHub",
          outputs: [
            {
              internalType: "contract IAccessHub",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              internalType: "address",
              name: "recipient",
              type: "address"
            },
            {
              internalType: "string",
              name: "reason",
              type: "string"
            }
          ],
          name: "adminWithdraw",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "checkAndLogSystemConfig",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "configHub",
          outputs: [
            {
              internalType: "contract IConfigHub",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              internalType: "string",
              name: "source",
              type: "string"
            }
          ],
          name: "depositFromPropertyToken",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "user",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "newNonce",
              type: "uint256"
            }
          ],
          name: "emergencyResetNonce",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              internalType: "address",
              name: "recipient",
              type: "address"
            }
          ],
          name: "emergencyWithdraw",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "string",
              name: "strategyName",
              type: "string"
            },
            {
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              internalType: "bytes",
              name: "data",
              type: "bytes"
            }
          ],
          name: "executeStrategy",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "string",
              name: "strategyName",
              type: "string"
            },
            {
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              internalType: "bytes",
              name: "data",
              type: "bytes"
            },
            {
              internalType: "uint256",
              name: "nonce",
              type: "uint256"
            }
          ],
          name: "executeStrategyWithNonce",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "getAllStrategyNames",
          outputs: [
            {
              internalType: "string[]",
              name: "names",
              type: "string[]"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            }
          ],
          name: "getBalance",
          outputs: [
            {
              internalType: "uint256",
              name: "balance",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "user",
              type: "address"
            }
          ],
          name: "getNonce",
          outputs: [
            {
              internalType: "uint256",
              name: "nonce",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "string",
              name: "strategyName",
              type: "string"
            }
          ],
          name: "getStrategyAddress",
          outputs: [
            {
              internalType: "address",
              name: "strategyAddress",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "index",
              type: "uint256"
            }
          ],
          name: "getStrategyByIndex",
          outputs: [
            {
              internalType: "string",
              name: "strategyName",
              type: "string"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "getStrategyCount",
          outputs: [
            {
              internalType: "uint256",
              name: "count",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "string",
              name: "strategyName",
              type: "string"
            }
          ],
          name: "getStrategyInfo",
          outputs: [
            {
              internalType: "address",
              name: "strategyAddress",
              type: "address"
            },
            {
              internalType: "bool",
              name: "isActive",
              type: "bool"
            },
            {
              internalType: "uint256",
              name: "totalExecuted",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "lastExecutionTime",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "_accessHub",
              type: "address"
            },
            {
              internalType: "address",
              name: "_configHub",
              type: "address"
            }
          ],
          name: "initialize",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          name: "nonces",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "owner",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "pause",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "paused",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "proxiableUUID",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              internalType: "string",
              name: "source",
              type: "string"
            }
          ],
          name: "recordIncoming",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "string",
              name: "strategyName",
              type: "string"
            },
            {
              internalType: "address",
              name: "strategyAddress",
              type: "address"
            }
          ],
          name: "registerStrategy",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "string",
              name: "strategyName",
              type: "string"
            }
          ],
          name: "removeStrategy",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "renounceOwnership",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "newTimelock",
              type: "address"
            }
          ],
          name: "setUpgradeTimelock",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "string",
              name: "",
              type: "string"
            }
          ],
          name: "strategies",
          outputs: [
            {
              internalType: "address",
              name: "strategyAddress",
              type: "address"
            },
            {
              internalType: "bool",
              name: "isActive",
              type: "bool"
            },
            {
              internalType: "uint88",
              name: "totalExecuted",
              type: "uint88"
            },
            {
              internalType: "uint32",
              name: "lastExecutionTime",
              type: "uint32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "string",
              name: "strategyName",
              type: "string"
            }
          ],
          name: "strategyExists",
          outputs: [
            {
              internalType: "bool",
              name: "exists",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          name: "strategyNames",
          outputs: [
            {
              internalType: "string",
              name: "",
              type: "string"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            }
          ],
          name: "syncBalance",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "systemConfig",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          name: "tokenBalances",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "newOwner",
              type: "address"
            }
          ],
          name: "transferOwnership",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "unpause",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "upgradeTimelock",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "newImplementation",
              type: "address"
            },
            {
              internalType: "bytes",
              name: "data",
              type: "bytes"
            }
          ],
          name: "upgradeToAndCall",
          outputs: [],
          stateMutability: "payable",
          type: "function"
        },
        {
          inputs: [],
          name: "validateSystemConfig",
          outputs: [
            {
              internalType: "bool",
              name: "isValid",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "version",
          outputs: [
            {
              internalType: "string",
              name: "",
              type: "string"
            }
          ],
          stateMutability: "pure",
          type: "function"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "admin",
              type: "address"
            },
            {
              indexed: false,
              internalType: "string",
              name: "action",
              type: "string"
            },
            {
              indexed: false,
              internalType: "bytes",
              name: "data",
              type: "bytes"
            },
            {
              indexed: true,
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            }
          ],
          name: "AdminActionExecuted",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              indexed: true,
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "recipient",
              type: "address"
            },
            {
              indexed: false,
              internalType: "string",
              name: "reason",
              type: "string"
            }
          ],
          name: "AdminWithdrawal",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              indexed: true,
              internalType: "uint256",
              name: "oldBalance",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "uint256",
              name: "newBalance",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            }
          ],
          name: "BalanceSynced",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "recipient",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "EmergencyWithdraw",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              indexed: true,
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "string",
              name: "source",
              type: "string"
            },
            {
              indexed: true,
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "ExternalFundsRecorded",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              indexed: true,
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "string",
              name: "source",
              type: "string"
            },
            {
              indexed: true,
              internalType: "address",
              name: "from",
              type: "address"
            }
          ],
          name: "FundsDeposited",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: "uint64",
              name: "version",
              type: "uint64"
            }
          ],
          name: "Initialized",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "user",
              type: "address"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "oldNonce",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "uint256",
              name: "newNonce",
              type: "uint256"
            },
            {
              indexed: true,
              internalType: "address",
              name: "admin",
              type: "address"
            }
          ],
          name: "NonceReset",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "previousOwner",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "newOwner",
              type: "address"
            }
          ],
          name: "OwnershipTransferred",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "Paused",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "string",
              name: "strategyName",
              type: "string"
            },
            {
              indexed: true,
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              indexed: true,
              internalType: "uint256",
              name: "amount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "bool",
              name: "success",
              type: "bool"
            }
          ],
          name: "StrategyExecuted",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "string",
              name: "strategyName",
              type: "string"
            },
            {
              indexed: true,
              internalType: "address",
              name: "strategyAddress",
              type: "address"
            }
          ],
          name: "StrategyRegistered",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "string",
              name: "strategyName",
              type: "string"
            },
            {
              indexed: true,
              internalType: "address",
              name: "strategyAddress",
              type: "address"
            }
          ],
          name: "StrategyRemoved",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "configHub",
              type: "address"
            },
            {
              indexed: true,
              internalType: "bool",
              name: "isValid",
              type: "bool"
            },
            {
              indexed: true,
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            }
          ],
          name: "SystemConfigValidated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "Unpaused",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "previousTimelock",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "newTimelock",
              type: "address"
            }
          ],
          name: "UpgradeTimelockUpdated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "implementation",
              type: "address"
            }
          ],
          name: "Upgraded",
          type: "event"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "target",
              type: "address"
            }
          ],
          name: "AddressEmptyCode",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "AddressInsufficientBalance",
          type: "error"
        },
        {
          inputs: [],
          name: "ConfigHubUnavailable",
          type: "error"
        },
        {
          inputs: [],
          name: "ConfigHubUnchanged",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "implementation",
              type: "address"
            }
          ],
          name: "ERC1967InvalidImplementation",
          type: "error"
        },
        {
          inputs: [],
          name: "ERC1967NonPayable",
          type: "error"
        },
        {
          inputs: [],
          name: "EnforcedPause",
          type: "error"
        },
        {
          inputs: [],
          name: "ExpectedPause",
          type: "error"
        },
        {
          inputs: [],
          name: "FailedInnerCall",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "requested",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "available",
              type: "uint256"
            }
          ],
          name: "InsufficientBalance",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidAccessHubAddress",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidAmount",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidConfigHub",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidConfigHubAddress",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidIndex",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidInitialization",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "provided",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "expected",
              type: "uint256"
            }
          ],
          name: "InvalidNonce",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "strategyAddress",
              type: "address"
            }
          ],
          name: "InvalidStrategyAddress",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            },
            {
              internalType: "uint256",
              name: "expected",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "actual",
              type: "uint256"
            }
          ],
          name: "LedgerUpdateExceedsActual",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "role",
              type: "bytes32"
            },
            {
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "MissingRole",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "newNonce",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "currentNonce",
              type: "uint256"
            }
          ],
          name: "NonceJumpTooLarge",
          type: "error"
        },
        {
          inputs: [],
          name: "NotInitializing",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "owner",
              type: "address"
            }
          ],
          name: "OwnableInvalidOwner",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "OwnableUnauthorizedAccount",
          type: "error"
        },
        {
          inputs: [],
          name: "ReentrancyGuardReentrantCall",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "token",
              type: "address"
            }
          ],
          name: "SafeERC20FailedOperation",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "string",
              name: "strategyName",
              type: "string"
            }
          ],
          name: "StrategyAlreadyExists",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "string",
              name: "reason",
              type: "string"
            }
          ],
          name: "StrategyExecutionFailed",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "string",
              name: "strategyName",
              type: "string"
            }
          ],
          name: "StrategyNotActive",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "string",
              name: "strategyName",
              type: "string"
            }
          ],
          name: "StrategyNotFound",
          type: "error"
        },
        {
          inputs: [],
          name: "TimelockNotSet",
          type: "error"
        },
        {
          inputs: [],
          name: "TimelockZeroAddress",
          type: "error"
        },
        {
          inputs: [],
          name: "UUPSUnauthorizedCallContext",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "slot",
              type: "bytes32"
            }
          ],
          name: "UUPSUnsupportedProxiableUUID",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "strategyAddress",
              type: "address"
            }
          ],
          name: "UnauthorizedStrategy",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "UnauthorizedTimelock",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "candidate",
              type: "address"
            },
            {
              internalType: "bytes32",
              name: "actual",
              type: "bytes32"
            },
            {
              internalType: "bytes32",
              name: "expected",
              type: "bytes32"
            }
          ],
          name: "UpgradeTimelockCodehashMismatch",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "providedDelay",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "minAllowed",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "maxAllowed",
              type: "uint256"
            }
          ],
          name: "UpgradeTimelockDelayOutOfRange",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "timelock",
              type: "address"
            }
          ],
          name: "UpgradeTimelockDelayReadFailed",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "candidate",
              type: "address"
            }
          ],
          name: "UpgradeTimelockMustBeContract",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "timelock",
              type: "address"
            }
          ],
          name: "UpgradeTimelockNotStandard",
          type: "error"
        },
        {
          inputs: [],
          name: "ZeroAddress",
          type: "error"
        }
      ],
      contractName: "Treasury",
      exportedAt: "2026-06-18T11:40:17Z",
      exportedFrom: "e1a2937",
      version: "0.0.0"
    };
  }
});

// src/abi/UserRegistry.json
var require_UserRegistry = __commonJS({
  "src/abi/UserRegistry.json"(exports2, module2) {
    module2.exports = {
      abi: [
        {
          inputs: [],
          stateMutability: "nonpayable",
          type: "constructor"
        },
        {
          inputs: [],
          name: "COMPLIANCE_OFFICER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "DEFAULT_ADMIN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "EMERGENCY_WITHDRAWER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "GOVERNANCE_ADMIN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "MAX_BATCH_SIZE",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "OPERATIONS_MANAGER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "OPERATOR_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "PAUSE_GUARDIAN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "RENT_ADMIN_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "SYSTEM_CONFIG_MANAGER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "UPGRADER_ROLE",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "UPGRADE_INTERFACE_VERSION",
          outputs: [
            {
              internalType: "string",
              name: "",
              type: "string"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "accessHub",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "user",
              type: "address"
            },
            {
              internalType: "enum IUserRegistry.RiskLevel",
              name: "riskLevel",
              type: "uint8"
            },
            {
              internalType: "uint16",
              name: "countryCode",
              type: "uint16"
            }
          ],
          name: "approveKYC",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          name: "approvedUsers",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address[]",
              name: "users",
              type: "address[]"
            }
          ],
          name: "batchCheckKYC",
          outputs: [
            {
              internalType: "bool[]",
              name: "",
              type: "bool[]"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "maxCleanupCount",
              type: "uint256"
            }
          ],
          name: "cleanupExpiredUsers",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "getApprovedUsersCount",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "user",
              type: "address"
            }
          ],
          name: "getUserProfile",
          outputs: [
            {
              components: [
                {
                  internalType: "address",
                  name: "userAddress",
                  type: "address"
                },
                {
                  internalType: "enum IUserRegistry.KYCStatus",
                  name: "kycStatus",
                  type: "uint8"
                },
                {
                  internalType: "uint256",
                  name: "investmentLimit",
                  type: "uint256"
                },
                {
                  internalType: "enum IUserRegistry.RiskLevel",
                  name: "riskLevel",
                  type: "uint8"
                },
                {
                  internalType: "uint256",
                  name: "kycCompletedAt",
                  type: "uint256"
                },
                {
                  internalType: "uint256",
                  name: "kycExpiresAt",
                  type: "uint256"
                },
                {
                  internalType: "bool",
                  name: "kycPassedV2",
                  type: "bool"
                },
                {
                  internalType: "uint8",
                  name: "investorType",
                  type: "uint8"
                },
                {
                  internalType: "uint16",
                  name: "countryCode",
                  type: "uint16"
                },
                {
                  internalType: "uint64",
                  name: "expiryV2",
                  type: "uint64"
                }
              ],
              internalType: "struct IUserRegistry.UserProfile",
              name: "",
              type: "tuple"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "hasUpgraderRole",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "_accessHub",
              type: "address"
            }
          ],
          name: "initialize",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "user",
              type: "address"
            },
            {
              internalType: "bytes32",
              name: "assetId",
              type: "bytes32"
            }
          ],
          name: "isEligibleForInvestment",
          outputs: [
            {
              internalType: "bool",
              name: "allowed",
              type: "bool"
            },
            {
              internalType: "string",
              name: "reason",
              type: "string"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "user",
              type: "address"
            }
          ],
          name: "isKYCApproved",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "proxiableUUID",
          outputs: [
            {
              internalType: "bytes32",
              name: "",
              type: "bytes32"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "user",
              type: "address"
            },
            {
              internalType: "string",
              name: "reason",
              type: "string"
            },
            {
              internalType: "uint16",
              name: "countryCode",
              type: "uint16"
            }
          ],
          name: "rejectKYC",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "enum IUserRegistry.RiskLevel",
              name: "",
              type: "uint8"
            }
          ],
          name: "riskLimits",
          outputs: [
            {
              internalType: "uint256",
              name: "",
              type: "uint256"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "newTimelock",
              type: "address"
            }
          ],
          name: "setUpgradeTimelock",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "user",
              type: "address"
            },
            {
              internalType: "bool",
              name: "kycPassed",
              type: "bool"
            },
            {
              internalType: "uint8",
              name: "riskLevel",
              type: "uint8"
            },
            {
              internalType: "uint16",
              name: "countryCode",
              type: "uint16"
            },
            {
              internalType: "uint8",
              name: "investorType",
              type: "uint8"
            },
            {
              internalType: "uint64",
              name: "expiry",
              type: "uint64"
            }
          ],
          name: "setUserProfile",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function"
        },
        {
          inputs: [],
          name: "upgradeTimelock",
          outputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "newImplementation",
              type: "address"
            },
            {
              internalType: "bytes",
              name: "data",
              type: "bytes"
            }
          ],
          name: "upgradeToAndCall",
          outputs: [],
          stateMutability: "payable",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          name: "userProfiles",
          outputs: [
            {
              internalType: "address",
              name: "userAddress",
              type: "address"
            },
            {
              internalType: "enum IUserRegistry.KYCStatus",
              name: "kycStatus",
              type: "uint8"
            },
            {
              internalType: "uint256",
              name: "investmentLimit",
              type: "uint256"
            },
            {
              internalType: "enum IUserRegistry.RiskLevel",
              name: "riskLevel",
              type: "uint8"
            },
            {
              internalType: "uint256",
              name: "kycCompletedAt",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "kycExpiresAt",
              type: "uint256"
            },
            {
              internalType: "bool",
              name: "kycPassedV2",
              type: "bool"
            },
            {
              internalType: "uint8",
              name: "investorType",
              type: "uint8"
            },
            {
              internalType: "uint16",
              name: "countryCode",
              type: "uint16"
            },
            {
              internalType: "uint64",
              name: "expiryV2",
              type: "uint64"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          inputs: [],
          name: "version",
          outputs: [
            {
              internalType: "string",
              name: "",
              type: "string"
            }
          ],
          stateMutability: "pure",
          type: "function"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "",
              type: "address"
            }
          ],
          name: "whitelistedUsers",
          outputs: [
            {
              internalType: "bool",
              name: "",
              type: "bool"
            }
          ],
          stateMutability: "view",
          type: "function"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: "uint256",
              name: "cleanedCount",
              type: "uint256"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            }
          ],
          name: "BatchUsersCleaned",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: "uint64",
              name: "version",
              type: "uint64"
            }
          ],
          name: "Initialized",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "user",
              type: "address"
            },
            {
              indexed: false,
              internalType: "enum IUserRegistry.RiskLevel",
              name: "riskLevel",
              type: "uint8"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            }
          ],
          name: "KYCApproved",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "user",
              type: "address"
            },
            {
              indexed: false,
              internalType: "string",
              name: "reason",
              type: "string"
            },
            {
              indexed: false,
              internalType: "uint256",
              name: "timestamp",
              type: "uint256"
            }
          ],
          name: "KYCRejected",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "previousTimelock",
              type: "address"
            },
            {
              indexed: true,
              internalType: "address",
              name: "newTimelock",
              type: "address"
            }
          ],
          name: "UpgradeTimelockUpdated",
          type: "event"
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: "address",
              name: "implementation",
              type: "address"
            }
          ],
          name: "Upgraded",
          type: "event"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "target",
              type: "address"
            }
          ],
          name: "AddressEmptyCode",
          type: "error"
        },
        {
          inputs: [],
          name: "ArrayTooLarge",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "implementation",
              type: "address"
            }
          ],
          name: "ERC1967InvalidImplementation",
          type: "error"
        },
        {
          inputs: [],
          name: "ERC1967NonPayable",
          type: "error"
        },
        {
          inputs: [],
          name: "ExpiryOverflow",
          type: "error"
        },
        {
          inputs: [],
          name: "FailedInnerCall",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidAddress",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidImplementation",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidInitialization",
          type: "error"
        },
        {
          inputs: [],
          name: "InvalidLimit",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "role",
              type: "bytes32"
            },
            {
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "MissingRole",
          type: "error"
        },
        {
          inputs: [],
          name: "NotInitializing",
          type: "error"
        },
        {
          inputs: [],
          name: "ReentrancyGuardReentrantCall",
          type: "error"
        },
        {
          inputs: [],
          name: "TimelockNotSet",
          type: "error"
        },
        {
          inputs: [],
          name: "TimelockZeroAddress",
          type: "error"
        },
        {
          inputs: [],
          name: "UUPSUnauthorizedCallContext",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "bytes32",
              name: "slot",
              type: "bytes32"
            }
          ],
          name: "UUPSUnsupportedProxiableUUID",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "caller",
              type: "address"
            }
          ],
          name: "UnauthorizedTimelock",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "account",
              type: "address"
            }
          ],
          name: "UnauthorizedUpgrade",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "candidate",
              type: "address"
            },
            {
              internalType: "bytes32",
              name: "actual",
              type: "bytes32"
            },
            {
              internalType: "bytes32",
              name: "expected",
              type: "bytes32"
            }
          ],
          name: "UpgradeTimelockCodehashMismatch",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "uint256",
              name: "providedDelay",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "minAllowed",
              type: "uint256"
            },
            {
              internalType: "uint256",
              name: "maxAllowed",
              type: "uint256"
            }
          ],
          name: "UpgradeTimelockDelayOutOfRange",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "timelock",
              type: "address"
            }
          ],
          name: "UpgradeTimelockDelayReadFailed",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "candidate",
              type: "address"
            }
          ],
          name: "UpgradeTimelockMustBeContract",
          type: "error"
        },
        {
          inputs: [
            {
              internalType: "address",
              name: "timelock",
              type: "address"
            }
          ],
          name: "UpgradeTimelockNotStandard",
          type: "error"
        },
        {
          inputs: [],
          name: "UserNotApproved",
          type: "error"
        },
        {
          inputs: [],
          name: "UserNotFound",
          type: "error"
        },
        {
          inputs: [],
          name: "ZeroAccessHub",
          type: "error"
        }
      ],
      contractName: "UserRegistry",
      exportedAt: "2026-06-18T11:40:17Z",
      exportedFrom: "e1a2937",
      version: "0.0.0"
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
  "../deployments/op-mainnet-dub/10.json": () => Promise.resolve().then(() => __toESM(require__())),
  "../deployments/op-mainnet-equity/10.json": () => Promise.resolve().then(() => __toESM(require__2())),
  "../deployments/op-mainnet-test/10.json": () => Promise.resolve().then(() => __toESM(require__3())),
  "../deployments/op-mainnet/10.json": () => Promise.resolve().then(() => __toESM(require__4())),
  "../deployments/production/10.json": () => Promise.resolve().then(() => __toESM(require__5()))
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
