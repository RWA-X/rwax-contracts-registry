DRY_RUN=false forge script script/DeployOpMainnetMockUsdtTestSuite.s.sol \
  --rpc-url $OP_MAINNET_RPC_URL \
  --broadcast
[⠊] Compiling...
No files changed, compilation skipped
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

Estimated gas price: 0.000000646 gwei

Estimated total gas used for script: 73223534

Estimated amount required: 0.000000047302402964 ETH

==========================

##### optimism
✅  [Success] Hash: 0x59eb74db78bea79d515171e4b91af361bf4d5aad6202a7acc487fc71161051ef
Contract: ERC1967Proxy
Contract Address: 0x924db7566aB69eE0f8b112843d49C6D864C1979D
Block: 158784634
Paid: 0.000000000053439229 ETH (153121 gas * 0.000000349 gwei)


##### optimism
✅  [Success] Hash: 0x4b45c5ad2bbed46a089d49c8a84911da55d6eff0532b34dcdb0d1199ba42fb1e
Contract: MockUSDT
Block: 158784634
Paid: 0.000000000024542378 ETH (70322 gas * 0.000000349 gwei)


##### optimism
✅  [Success] Hash: 0xf492bd71f4829ba5191ebbeace97a8f1d6232cc46943a2da3e32f9d5e259e480
Contract: ERC1967Proxy
Contract Address: 0x074FD3F9bf7D3e17D14023ed125cB959014c6dFd
Block: 158784634
Paid: 0.000000000085233827 ETH (244223 gas * 0.000000349 gwei)


##### optimism
✅  [Success] Hash: 0x085746c719e030f5a6de4d365dfc64af00550040ebd7cdfcf2ef44d282377595
Contract: ERC1967Proxy
Contract Address: 0x7dc6D0C0c6C3A9C43092f7c6e79Dc35e96c5D77B
Block: 158784634
Paid: 0.000000000122344044 ETH (350556 gas * 0.000000349 gwei)


##### optimism
✅  [Success] Hash: 0x25be2dd508be4a24e995ff176efc1769075a8d745c534a9ac39399d2429ab95f
Contract: ComplianceRegistry
Contract Address: 0x2937E0fDbD1eB42d491b977c2dCD5995483c0c74
Block: 158784634
Paid: 0.000000000086185201 ETH (246949 gas * 0.000000349 gwei)


##### optimism
✅  [Success] Hash: 0x811c97796267b75bb68dc9b220316f353a8e69176b210c16ffdc1c6a2a57ac70
Contract: MockUSDT
Function: mint(address,uint256)
Contract Address: 0x8E030f50694F665ce5F2DC85e06058FB0C435d29
Block: 158784634
Paid: 0.000000000127569621 ETH (365529 gas * 0.000000349 gwei)


##### optimism
✅  [Success] Hash: 0x7ec11b26025145dd4c95c992e0e6476738710a9db48556c7820ff6a60f66a84e
Contract: UserRegistry
Contract Address: 0xC880B30E7c00CeC5BC7430a16b508ce13AD87ef8
Block: 158784634
Paid: 0.000000000053479015 ETH (153235 gas * 0.000000349 gwei)


##### optimism
✅  [Success] Hash: 0x845ddc77a2ed32efd481cd003c6f35abe4d7f7611362022c50ea91167044f15a
Contract: ERC1967Proxy
Contract Address: 0x6A2B8098033cF3E4618a0118966dF347a039450A
Block: 158784634
Paid: 0.00000000012460696 ETH (357040 gas * 0.000000349 gwei)


##### optimism
✅  [Success] Hash: 0x4366ea513a079ce350b0a0b7b1329d86516f1dcdbfe8bf329f2bb878ef1ebd29
Contract: ConfigHub
Contract Address: 0x8d73b5621761fc99fdC6C5Db48eA15C4703a0AC4
Block: 158784634
Paid: 0.000000000436723244 ETH (1251356 gas * 0.000000349 gwei)


##### optimism
✅  [Success] Hash: 0x32db5f24a18f1ae44d2a0320b724f9f6e66b9e7d8331280c48dfedb157a3c3fd
Contract: ClaimRegistry
Contract Address: 0x60D1F164dA16Cb3Ec50e07faf05929f813E3675B
Block: 158784634
Paid: 0.00000000073287557 ETH (2099930 gas * 0.000000349 gwei)


##### optimism
✅  [Success] Hash: 0x6c33c4c5313af95e6fb20dbd6adcecd3d4d6dcbb72cd6cfddad5e4cb6b1b887c
Contract: AccessHub
Contract Address: 0xCB84D009A6544DF836Bd9Ae0db0a522F57501277
Block: 158784634
Paid: 0.00000000020917315 ETH (599350 gas * 0.000000349 gwei)


##### optimism
✅  [Success] Hash: 0x42e010b059830743a64f7fa8fad057d56eec52273b8750541f4491dcbb6d45c9
Contract: Treasury
Contract Address: 0xC17c337326E85856a1E3b27d064Bd9C61EaC9538
Block: 158784634
Paid: 0.000000000114645453 ETH (328497 gas * 0.000000349 gwei)


##### optimism
✅  [Success] Hash: 0x2c9a48e0c18584273ff223330831a67f84797e50dbf0baabfcab1504e3b40849
Contract: ERC1967Proxy
Block: 158784634
Paid: 0.00000000002835276 ETH (81240 gas * 0.000000349 gwei)


##### optimism
✅  [Success] Hash: 0xb4d025680e9d6cd290f77aaf859ce58e2dc40205d3e4c5b0aea5c7aefbc4c81f
Contract: ERC1967Proxy
Contract Address: 0x82B0aa74Fe579BC8E4f19E6d95864b266351E640
Block: 158784635
Paid: 0.0000000002568216 ETH (733776 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0xce5a5068b4a975696c310976d6c8e49ee3ce6d705f6cc0656c08423f326ad9bb
Contract: RedemptionManager
Block: 158784635
Paid: 0.00000000002332645 ETH (66647 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0x0fc0a9c0cc33f9bc75eb8f51785f82fdb31defb0ad53d1d78155eaacfc4de37d
Contract: RentCustodyContract
Block: 158784635
Paid: 0.00000000001999025 ETH (57115 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0xc3d6f84a31c7552d09b1a610137e4b95ec610455dd41d991f6c762ea3d17c9a6
Contract: ERC1967Proxy
Contract Address: 0xB6508f9198bb4DF0d13e809CdC8D8c224A4da8F7
Block: 158784635
Paid: 0.00000000010677835 ETH (305081 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0xf23db792a83331d94f7c3ebc24823dfc56064c9403682d303329bb522fd6445e
Contract: ERC1967Proxy
Block: 158784635
Paid: 0.00000000002186905 ETH (62483 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0x0bc9fe5be0f707da2f4e64a187837d4cfd222135bf40a4fcbf04277ad6ae6001
Contract: PropertyToken
Contract Address: 0x24F58df69E6C67Fc46d1d1252B29f5a13FA926d1
Block: 158784635
Paid: 0.00000000009707425 ETH (277355 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0x7c414b85a0c0b2dc94579a8486bfe8c093935b36ea8993c2ddae4c84581d91f9
Contract: ERC1967Proxy
Contract Address: 0xCe655405b41cB16F4aB23F980D1B4EE64caFE7d9
Block: 158784635
Paid: 0.00000000009185715 ETH (262449 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0x9252227ad0db5e3a806587ca7526f3de76cc7d71f0eeb2dbc652b93c5c317d69
Contract: ERC1967Proxy
Block: 158784635
Paid: 0.00000000001998605 ETH (57103 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0xdf9fa274dfa9dfede44bcd9531656ed3d6ce1116a7776bc4a3ba8d3c414742f6
Contract: TradeContract
Block: 158784635
Paid: 0.00000000001998605 ETH (57103 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0xc581154f6e36db40b6a62def500c056476f627b9d7cbdbc1e9dd69bd9162d00b
Contract: ERC1967Proxy
Block: 158784635
Paid: 0.00000000001985165 ETH (56719 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0x915becc8e7fab9ed17ad74515ec3c2207d7f562ffb1dd38f0045506e2d11aef2
Contract Address: 0xa80AebeC4e248ADaCdd7BA79437297e06a3cFa1F
Block: 158784635
Paid: 0.0000000000779247 ETH (222642 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0x208d068b550a6648104416fb41daea6e3f875354934540f773ee95401453498b
Contract: RedemptionStrategy
Block: 158784635
Paid: 0.00000000002085685 ETH (59591 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0x428f37d5ef197bdf4499f990a236cdc91c1a15a014b1f9605ee69fe490ca7cbc
Contract: PropertyCodeGenerator
Block: 158784635
Paid: 0.00000000002085475 ETH (59585 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0x857ea789ea97bc1541ae38643fbbd3b597769b45c6ab48b8fd3c9df67b4ba215
Contract: RwaTimelockController
Block: 158784635
Paid: 0.00000000002801155 ETH (80033 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0x6f99a9741ac26f8ec31604aef9b145541e3631c727803225206715ce4b00fb4b
Contract: InsuranceClaimStrategy
Block: 158784635
Paid: 0.00000000002332645 ETH (66647 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0x5c7f420aa44389ca455b7ceceaa96783cdfaa4024d2f27812531a9c90bf46908
Contract: ERC1967Proxy
Block: 158784635
Paid: 0.0000000000283059 ETH (80874 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0xe104b46954ff87fca65dfb3ade61b79990aac2b97a02cf62d13e85bd4dc60ebc
Contract: ERC1967Proxy
Block: 158784635
Paid: 0.00000000002818165 ETH (80519 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0x9702b664b129492f1e891dcef6a33b4213347203564b3afc1dd3e99cdc57c433
Contract: ERC1967Proxy
Block: 158784635
Paid: 0.00000000001998605 ETH (57103 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0x7968e9e80ccbde91d1381a3583174624f265716d90fed73a33a4e83bf6661f42
Contract: ERC1967Proxy
Block: 158784635
Paid: 0.00000000001895705 ETH (54163 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0x9c2c0c860f764b32d40d3e8952294c74afcce44613a3a603858e75af9b166b1a
Contract: ERC1967Proxy
Contract Address: 0x5B0762C66549803c2D874a4804B6e972Dd0A6D2E
Block: 158784634
Paid: 0.00000000086748487 ETH (2485630 gas * 0.000000349 gwei)


##### optimism
✅  [Success] Hash: 0x72b21d227c1cf94241c6f5111e0544ece1a60bfeef58b3ee1866a05ea03e1299
Contract: ERC1967Proxy
Block: 158784635
Paid: 0.00000000001998185 ETH (57091 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0xe15647c47ac11f14fc92658deabf0e5e048a2221c40df51e2b9b19b61e4c814b
Contract: ERC1967Proxy
Contract Address: 0x298fb0C61A452982A81C3dEc8B19a135bE3B71EA
Block: 158784634
Paid: 0.000000000988771444 ETH (2833156 gas * 0.000000349 gwei)


##### optimism
✅  [Success] Hash: 0x40de6d95f4bc00359f05bafb907a3b0bb38f5033e401ad44b70c6539eeac056a
Contract: ERC1967Proxy
Block: 158784635
Paid: 0.00000000001999025 ETH (57115 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0x94e5b9997d04ab6be276db45004c7c6b4f3bc9c00a369daf6f63173fc3e9f7fd
Contract: ERC1967Proxy
Block: 158784635
Paid: 0.00000000002803465 ETH (80099 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0xadbdf6c0c9c7d58bf9660815d6611ef294bf9ae7da83318f98f142acf2d208a8
Contract: ERC1967Proxy
Block: 158784635
Paid: 0.0000000000280343 ETH (80098 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0x446cd3e551c4b55bb57f8a6e40634be20a0517e12f0b394b82cda6c73864d251
Contract: ERC1967Proxy
Block: 158784635
Paid: 0.0000000000280861 ETH (80246 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0xe5adc06cd80c8d087eedcc253d7e9d26047467a3006635c22980a226b2fe9437
Contract: ERC1967Proxy
Contract Address: 0x92eA6ed4ed6Ba15bA4a5053674d268257dfdc0CB
Block: 158784634
Paid: 0.000000001222524315 ETH (3502935 gas * 0.000000349 gwei)


##### optimism
✅  [Success] Hash: 0xaf4d4019802566d9e1888a7be5ccb5a9a799cc6970a3282ebb777759547ad235
Contract: ERC1967Proxy
Block: 158784635
Paid: 0.000000000023079 ETH (65940 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0x44a64b98a4d7a0e81fe9f016094e22da132e6d1a6a27c677241f3bd11623f177
Contract: ERC1967Proxy
Block: 158784635
Paid: 0.00000000002806055 ETH (80173 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0xb77bb51be76c07ff67518e9c6b9d8b78c36c5ea341339adb3989e68619dbc503
Contract: ERC1967Proxy
Block: 158784635
Paid: 0.0000000000214641 ETH (61326 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0x9563c709f68b5cb993ea4314e0a4a89cfa92fb59993efc2480e9a2d7c5ee73d7
Contract: ERC1967Proxy
Block: 158784635
Paid: 0.0000000000419328 ETH (119808 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0x8a8ece59dca3f55e28f1ae2b7b43e391eee1e253f25bfcf334fa9cd5e88abc85
Contract: ERC1967Proxy
Contract Address: 0x296E8083c1E72D0AF9A8b927e58ab11E1AC8c1Ab
Block: 158784634
Paid: 0.000000001577802476 ETH (4520924 gas * 0.000000349 gwei)


##### optimism
✅  [Success] Hash: 0xf66099a12cd36a2e3ca5f80d11271d243c66740a41de921c7aefc422e2cbe7c6
Contract: ERC1967Proxy
Contract Address: 0x0Ce89aB000f49E7aBA8E072D3bA89AAeb4979Cb3
Block: 158784635
Paid: 0.0000000004841431 ETH (1383266 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0xd00cd892e63b28cf85f535f4dcdc61a64892058ad096911a085a83da08ccc17e
Contract: ERC1967Proxy
Contract Address: 0x68e4920172765bc20E50b0F752802d4F83B55113
Block: 158784635
Paid: 0.0000000018351914 ETH (5243404 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0x9882fe2837e3c45c8242bf931cf3221282d45982885b694fa0b29dcb4156296c
Contract: ERC1967Proxy
Block: 158784635
Paid: 0.0000000000409654 ETH (117044 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0xe55ee14c2e22f95775621b3389b914119278d210e6482a9ea598ad97450926c9
Contract: ERC1967Proxy
Contract Address: 0x6EA21308EffF9c55E8209eD9642d8fB92088cAef
Block: 158784635
Paid: 0.00000000110031005 ETH (3143743 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0x10f520136e01febc0919844b316e487adcccd96da97bcc277ece6867605ff223
Contract: ERC1967Proxy
Block: 158784635
Paid: 0.00000000001999025 ETH (57115 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0x03327f18410ed89de127437c1ab0e4fefa02ad9916f11bc233c2a8119087460c
Contract: ERC1967Proxy
Block: 158784635
Paid: 0.00000000002822575 ETH (80645 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0xee6915a798acaa5ba2daac3a3802c9b6a1cb7ea980b7bc904945e925cbe59426
Contract: ERC1967Proxy
Block: 158784635
Paid: 0.0000000000281015 ETH (80290 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0x41a7b0b20fcfb0c578b8a387b2b4a01cc04f98090ced01bb9b8db1e1c3ea821b
Contract: ERC1967Proxy
Contract Address: 0x3D44884b85775E2fF5F87F5E778AcD755eE02536
Block: 158784635
Paid: 0.00000000147694295 ETH (4219837 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0x30909c2dcbb49f48a1662b99e0753734951bd9cacafee9340ecde3f9d196eef3
Contract: ERC1967Proxy
Contract Address: 0x135989a25f789Bd6D3EDD144ffE6eBbfBEAf039d
Block: 158784634
Paid: 0.000000001759275845 ETH (5040905 gas * 0.000000349 gwei)


##### optimism
✅  [Success] Hash: 0xc7469a3da50285e63fb820fb484ae82eecc2d667e44d0828926a88c43799db9e
Contract: ERC1967Proxy
Contract Address: 0x211e6bc7c2e8414c4df7A4a6AdA9f5e9dDe84cc8
Block: 158784635
Paid: 0.0000000018857692 ETH (5387912 gas * 0.00000035 gwei)


##### optimism
✅  [Success] Hash: 0x82e1542c3923f5cb9eb3ca0f63ce992614104e2b975f5a74d57db966b116ff5c
Contract: ERC1967Proxy
Contract Address: 0xB2B9E1d426762f8443930AB7910Bf75E0d527BB0
Block: 158784634
Paid: 0.000000001867933156 ETH (5352244 gas * 0.000000349 gwei)


##### optimism
✅  [Success] Hash: 0xef3740cc7192e847453c2ccb251e688fa2390c4d1411d9f794f2a1c321d13fd0
Contract: ERC1967Proxy
Contract Address: 0xC647b982Dd54C3F83f1f92E26C590dB6800E4E45
Block: 158784635
Paid: 0.0000000010544653 ETH (3012758 gas * 0.00000035 gwei)

✅ Sequence #1 on optimism | Total Paid: 0.000000019619676858 ETH (56142040 gas * avg 0.000000349 gwei)


==========================

ONCHAIN EXECUTION COMPLETE & SUCCESSFUL.

Transactions saved to: /Users/damonxue/vscode_projects/rwax-contracts/broadcast/DeployOpMainnetMockUsdtTestSuite.s.sol/10/run-latest.json

Sensitive values saved to: /Users/damonxue/vscode_projects/rwax-contracts/cache/DeployOpMainnetMockUsdtTestSuite.s.sol/10/run-latest.json