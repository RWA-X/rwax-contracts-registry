

```shell
set -a
source .env.op-mainnet-mockusdt-test
set +a



DRY_RUN=false forge script script/DeployOpMainnetMockUsdtTestSuite.s.sol \
  --rpc-url $OP_MAINNET_RPC_URL \
  --broadcast

```
[⠊] Compiling...
[⠃] Compiling 1 files with Solc 0.8.26
[⠊] Solc 0.8.26 finished in 28.97s
Compiler run successful with warnings:
Warning (2018): Function state mutability can be restricted to view
 --> redemption-contracts/contracts/redemption/RedemptionManagerAdminSurface.sol:8:5:
  |
8 |     function syncTreasuryFromConfigHub() external {
  |     ^ (Relevant source part starts here and spans across multiple lines).

Warning (2018): Function state mutability can be restricted to view
  --> redemption-contracts/contracts/redemption/RedemptionManagerAdminSurface.sol:13:5:
   |
13 |     function commitGlobalAccountingMigrationManifest(
   |     ^ (Relevant source part starts here and spans across multiple lines).

Warning (2018): Function state mutability can be restricted to view
  --> redemption-contracts/contracts/redemption/RedemptionManagerAdminSurface.sol:26:5:
   |
26 |     function startGlobalAccountingMigration(
   |     ^ (Relevant source part starts here and spans across multiple lines).

Warning (2018): Function state mutability can be restricted to view
  --> redemption-contracts/contracts/redemption/RedemptionManagerAdminSurface.sol:37:5:
   |
37 |     function reopenGlobalAccountingMigration(
   |     ^ (Relevant source part starts here and spans across multiple lines).

Warning (2018): Function state mutability can be restricted to view
  --> redemption-contracts/contracts/redemption/RedemptionManagerAdminSurface.sol:48:5:
   |
48 |     function adjustGlobalAccountingMigrationTargets(
   |     ^ (Relevant source part starts here and spans across multiple lines).

Warning (2018): Function state mutability can be restricted to view
  --> redemption-contracts/contracts/redemption/RedemptionManagerAdminSurface.sol:59:5:
   |
59 |     function migrateGlobalAccountingBatch(
   |     ^ (Relevant source part starts here and spans across multiple lines).

Warning (2018): Function state mutability can be restricted to view
  --> redemption-contracts/contracts/redemption/RedemptionManagerAdminSurface.sol:68:5:
   |
68 |     function finalizeGlobalAccountingMigration() external {
   |     ^ (Relevant source part starts here and spans across multiple lines).

Warning (2018): Function state mutability can be restricted to view
  --> redemption-contracts/contracts/redemption/RedemptionManagerAdminSurface.sol:74:5:
   |
74 |     function sealGlobalAccountingMigration(
   |     ^ (Relevant source part starts here and spans across multiple lines).

Warning (2018): Function state mutability can be restricted to view
  --> redemption-contracts/contracts/redemption/RedemptionManagerAdminSurface.sol:90:5:
   |
90 |     function resetRedeemableAmount(
   |     ^ (Relevant source part starts here and spans across multiple lines).

Warning (2018): Function state mutability can be restricted to view
   --> redemption-contracts/contracts/RedemptionManager.sol:105:5:
    |
105 |     function emergencyWithdraw(
    |     ^ (Relevant source part starts here and spans across multiple lines).

Script ran successfully.

== Logs ==
  === OP Mainnet MockUSDT Test Environment 全量部署脚本 ===
  网络: Optimism Mainnet
  chainId: 10
  Explorer: https://optimistic.etherscan.io/address/
  广播账户: 0x081Ec703be71f1bc709d936CcA1E3f2eBfd5b461
  MockUSDT 运营库存: 20000000000000000000000000
  费率接收地址: 0x081Ec703be71f1bc709d936CcA1E3f2eBfd5b461
  Rent maxBatchSize: 200
  Timelock delay: 0
  [0/12] 部署 MockUSDT
  MockUSDT: 0xCB84D009A6544DF836Bd9Ae0db0a522F57501277
  [1/11] 部署 AccessHub
  AccessHub impl: 0x8d73b5621761fc99fdC6C5Db48eA15C4703a0AC4
  AccessHub proxy: 0x7dc6D0C0c6C3A9C43092f7c6e79Dc35e96c5D77B
  [2/11] 部署 ConfigHub
  ConfigHub impl: 0x60D1F164dA16Cb3Ec50e07faf05929f813E3675B
  ConfigHub proxy: 0x8E030f50694F665ce5F2DC85e06058FB0C435d29
  [3/11] 部署 UserRegistry
  UserRegistry impl: 0x92eA6ed4ed6Ba15bA4a5053674d268257dfdc0CB
  UserRegistry proxy: 0x074FD3F9bf7D3e17D14023ed125cB959014c6dFd
  [4/11] 部署 ComplianceRegistry
  ComplianceRegistry impl: 0x298fb0C61A452982A81C3dEc8B19a135bE3B71EA
  ComplianceRegistry proxy: 0xC880B30E7c00CeC5BC7430a16b508ce13AD87ef8
  [5/11] 部署 ClaimRegistry
  ClaimRegistry impl: 0x5B0762C66549803c2D874a4804B6e972Dd0A6D2E
  ClaimRegistry proxy: 0x924db7566aB69eE0f8b112843d49C6D864C1979D
  [6/11] 部署 Treasury
  Treasury impl: 0x296E8083c1E72D0AF9A8b927e58ab11E1AC8c1Ab
  Treasury proxy: 0x2937E0fDbD1eB42d491b977c2dCD5995483c0c74
  [7/11] 部署 RedemptionManager
  RedemptionManager impl: 0x135989a25f789Bd6D3EDD144ffE6eBbfBEAf039d
  RedemptionManager proxy: 0xC17c337326E85856a1E3b27d064Bd9C61EaC9538
  [8/11] 部署 TradeContract steady 实现
  TradeContract impl: 0xB2B9E1d426762f8443930AB7910Bf75E0d527BB0
  TradeContract proxy: 0x6A2B8098033cF3E4618a0118966dF347a039450A
  [9/11] 部署 PropertyToken 实现合约
  PropertyToken impl: 0x211e6bc7c2e8414c4df7A4a6AdA9f5e9dDe84cc8
  [10/13] 部署 PropertyCodeGenerator 链接库
  PropertyCodeGenerator lib: 0x82B0aa74Fe579BC8E4f19E6d95864b266351E640
  [11/13] 部署 PropertyTokenFactoryBscCompat
  PropertyTokenFactory impl: 0x68e4920172765bc20E50b0F752802d4F83B55113
  PropertyTokenFactory proxy: 0xB6508f9198bb4DF0d13e809CdC8D8c224A4da8F7
  [11/13] 部署 RentCustodyContract
  RentCustody impl: 0x3D44884b85775E2fF5F87F5E778AcD755eE02536
  RentCustody proxy: 0x24F58df69E6C67Fc46d1d1252B29f5a13FA926d1
  [12/13] 部署 RedemptionStrategy
  RedemptionStrategy impl: 0xC647b982Dd54C3F83f1f92E26C590dB6800E4E45
  RedemptionStrategy proxy: 0xa80AebeC4e248ADaCdd7BA79437297e06a3cFa1F
  [13/13] 部署 RwaTimelockController
  Timelock: 0x0Ce89aB000f49E7aBA8E072D3bA89AAeb4979Cb3
  [12/13] 部署 InsuranceClaimStrategy
  InsuranceClaimStrategy impl: 0x6EA21308EffF9c55E8209eD9642d8fB92088cAef
  InsuranceClaimStrategy proxy: 0xCe655405b41cB16F4aB23F980D1B4EE64caFE7d9
  === 部署后配置 ===
  部署后配置完成
  === 部署摘要 ===
  网络: Optimism Mainnet
  Explorer: https://optimistic.etherscan.io/address/
  MOCK_USDT_ADDRESS= 0xCB84D009A6544DF836Bd9Ae0db0a522F57501277
  DEFAULT_PAYMENT_TOKEN= 0xCB84D009A6544DF836Bd9Ae0db0a522F57501277
  ACCESS_HUB_IMPL= 0x8d73b5621761fc99fdC6C5Db48eA15C4703a0AC4
  ACCESS_HUB_ADDRESS= 0x7dc6D0C0c6C3A9C43092f7c6e79Dc35e96c5D77B
  CONFIG_HUB_IMPL= 0x60D1F164dA16Cb3Ec50e07faf05929f813E3675B
  CONFIG_HUB_ADDRESS= 0x8E030f50694F665ce5F2DC85e06058FB0C435d29
  USER_REGISTRY_IMPL= 0x92eA6ed4ed6Ba15bA4a5053674d268257dfdc0CB
  USER_REGISTRY_ADDRESS= 0x074FD3F9bf7D3e17D14023ed125cB959014c6dFd
  COMPLIANCE_REGISTRY_IMPL= 0x298fb0C61A452982A81C3dEc8B19a135bE3B71EA
  COMPLIANCE_REGISTRY_PROXY= 0xC880B30E7c00CeC5BC7430a16b508ce13AD87ef8
  CLAIM_REGISTRY_IMPL= 0x5B0762C66549803c2D874a4804B6e972Dd0A6D2E
  CLAIM_REGISTRY_PROXY= 0x924db7566aB69eE0f8b112843d49C6D864C1979D
  TREASURY_IMPL= 0x296E8083c1E72D0AF9A8b927e58ab11E1AC8c1Ab
  TREASURY_ADDRESS= 0x2937E0fDbD1eB42d491b977c2dCD5995483c0c74
  REDEMPTION_MANAGER_IMPL= 0x135989a25f789Bd6D3EDD144ffE6eBbfBEAf039d
  REDEMPTION_MANAGER_PROXY= 0xC17c337326E85856a1E3b27d064Bd9C61EaC9538
  TRADE_CONTRACT_IMPL= 0xB2B9E1d426762f8443930AB7910Bf75E0d527BB0
  TRADE_CONTRACT_PROXY= 0x6A2B8098033cF3E4618a0118966dF347a039450A
  PROPERTY_CODE_GENERATOR_LIB= 0x82B0aa74Fe579BC8E4f19E6d95864b266351E640
  PROPERTY_TOKEN_IMPL= 0x211e6bc7c2e8414c4df7A4a6AdA9f5e9dDe84cc8
  PROPERTY_TOKEN_FACTORY_IMPL= 0x68e4920172765bc20E50b0F752802d4F83B55113
  PROPERTY_TOKEN_FACTORY_PROXY= 0xB6508f9198bb4DF0d13e809CdC8D8c224A4da8F7
  RENT_CUSTODY_IMPL= 0x3D44884b85775E2fF5F87F5E778AcD755eE02536
  RENT_CUSTODY_PROXY= 0x24F58df69E6C67Fc46d1d1252B29f5a13FA926d1
  REDEMPTION_STRATEGY_IMPL= 0xC647b982Dd54C3F83f1f92E26C590dB6800E4E45
  REDEMPTION_STRATEGY_PROXY= 0xa80AebeC4e248ADaCdd7BA79437297e06a3cFa1F
  INSURANCE_CLAIM_STRATEGY_IMPL= 0x6EA21308EffF9c55E8209eD9642d8fB92088cAef
  INSURANCE_CLAIM_STRATEGY_PROXY= 0xCe655405b41cB16F4aB23F980D1B4EE64caFE7d9
  UPGRADE_TIMELOCK= 0x0Ce89aB000f49E7aBA8E072D3bA89AAeb4979Cb3
  ADMIN_1_ADDRESS= 0x081Ec703be71f1bc709d936CcA1E3f2eBfd5b461
  ADMIN_2_ADDRESS= 0x081Ec703be71f1bc709d936CcA1E3f2eBfd5b461
  ADMIN_3_ADDRESS= 0x0000000000000000000000000000000000000000
  ADMIN_4_ADDRESS= 0x081Ec703be71f1bc709d936CcA1E3f2eBfd5b461
  FEE_RECIPIENT= 0x081Ec703be71f1bc709d936CcA1E3f2eBfd5b461
  RENT_MAX_BATCH_SIZE= 200
  TIMELOCK_DELAY= 0

## Setting up 1 EVM.

==========================

Chain 10

Estimated gas price: 0.000000622 gwei

Estimated total gas used for script: 73223534

Estimated amount required: 0.000000045545038148 ETH

==========================

Transactions saved to: rwax-contracts/broadcast/DeployOpMainnetMockUsdtTestSuite.s.sol/10/run-latest.json

Sensitive values saved to: rwax-contracts/cache/DeployOpMainnetMockUsdtTestSuite.s.sol/10/run-latest.json

Error: No associated wallet for addresses: [0x081ec703be71f1bc709d936cca1e3f2ebfd5b461]. Unlocked wallets: []
