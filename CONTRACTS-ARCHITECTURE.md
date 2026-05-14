# RWA-X 合约架构说明

> 本文档描述 `rwax-contracts` monorepo 的整体合约设计，涵盖架构分层、各合约职责、升级机制以及 Foundry 部署工作流。

---

## 目录

1. [Monorepo 结构](#1-monorepo-结构)
2. [合约架构总览](#2-合约架构总览)
3. [核心合约详解](#3-核心合约详解)
4. [权限体系](#4-权限体系)
5. [UUPS 升级机制](#5-uups-升级机制)
6. [Foundry 部署工作流](#6-foundry-部署工作流)
7. [单链升级 / 重新部署指南](#7-单链升级--重新部署指南)
8. [broadcast 文件详解](#8-broadcast-文件详解)
9. [多链环境映射](#9-多链环境映射)
10. [与 contracts-registry 的联动](#10-与-contracts-registry-的联动)

---

## 1. Monorepo 结构

`rwax-contracts` 是一个 **git-subtree 组合的 Foundry monorepo**，每个子模块是独立的 Solidity 子项目：

```
rwax-contracts/
├── rwa-husd-contracts/          # 核心：AccessHub / ConfigHub / PropertyTokenFactory / PropertyToken / UserRegistry / Compliance
├── rwa-husd-trading/            # 交易层：TradeContract
├── treasury-contracts/          # 资金管理：Treasury / RedemptionStrategy
├── redemption-contracts/        # 赎回层：RedemptionManager
├── batch-token-transfer/        # 租金层：RentCustodyContract
├── script/                      # Foundry 部署 & 升级脚本（*.s.sol）
├── scripts/                     # Shell 辅助脚本（sync-registry.sh 等）
├── foundry.toml                 # 全局 Foundry 配置
├── broadcast/                   # 
└── out/                         # forge build 编译产物（ABIs、bytecodes）
```

根 `foundry.toml` 将所有子模块的 `contracts/` 目录加入 `libs`，使顶层 `script/` 可以跨子模块 import。

---

## 2. 合约架构总览

```
                        ┌─────────────────────────────────────────────────────────┐
                        │                     AccessHub (UUPS Proxy)              │
                        │         统一权限中心：所有角色的声明、授予、校验               │
                        └──────────────────────────┬──────────────────────────────┘
                                                   │ checkRole / hasRole
           ┌───────────────────────────────────────┼─────────────────────────────────────┐
           │                                       │                                     │
           ▼                                       ▼                                     ▼
  ┌─────────────────┐                   ┌─────────────────┐                  ┌──────────────────────┐
  │  ConfigHub      │                   │  UserRegistry   │                  │ ComplianceRegistry   │
  │  (UUPS Proxy)   │◄──────────────────│  (UUPS Proxy)   │                  │  (UUPS Proxy)        │
  │  系统参数/费率    │                   │  KYC / 用户状态  │                   │  资产合规规则          │
  └────────┬────────┘                   └─────────────────┘                  └──────────────────────┘
           │ defaultPaymentToken / fee                                               │ assetRules
           │                                                                         │
     ┌─────┴──────────────────────────────────────────────────────────────────────────┘
     │
     ├──► PropertyTokenFactory (UUPS Proxy) ──► PropertyToken × N (Clone / UUPS)
     │        工厂：一房一币
     │
     ├──► TradeContract (UUPS Proxy)
     │        二级市场撮合
     │
     ├──► RedemptionManager (UUPS Proxy)
     │        房产代币赎回（买方回收）
     │
     ├──► Treasury (UUPS Proxy)
     │        资金保管 / RedemptionStrategy 路由
     │
     └──► RentCustodyContract (UUPS Proxy)
              租金批量分发
```

所有协议层合约均通过 **UUPS 代理** 部署，升级权限受 `AccessHub.UPGRADER_ROLE` + 可选 Timelock 约束。

---

## 3. 核心合约详解

### 3.1 AccessHub

| 文件 | `rwa-husd-contracts/contracts/access/AccessHub.sol` |
|------|------------------------------------------------------|
| 模式 | UUPS 代理 + `AccessControlUpgradeable` |
| 职责 | - 声明并持有全部角色（`DEFAULT_ADMIN_ROLE`、`GOVERNANCE_ADMIN_ROLE` 等）<br>- 提供 `checkRole(role, account)` 供其他合约查询<br>- 维护 `emergencyAdmin` 紧急管理员 |

所有其他合约**不独立维护权限**，统一向 AccessHub 查询。

### 3.2 ConfigHub

| 文件 | `rwa-husd-contracts/contracts/config/ConfigHub.sol` |
|------|------------------------------------------------------|
| 模式 | UUPS 代理 |
| 职责 | - 费率配置（mint/redeem/trade/rent/management/liquidation）<br>- `defaultPaymentToken`（USDC/USDT 地址）<br>- 紧急提款限额（单笔 + 日累计）<br>- 全局合规开关 `globalComplianceEnabled` |

**关键约束**：`defaultPaymentToken` 一旦设置后不可随意更换（`PaymentTokenRotationNotAllowed`），需走治理流程。

### 3.3 UserRegistry

| 文件 | `rwa-husd-contracts/contracts/UserRegistry.sol` |
|------|--------------------------------------------------|
| 职责 | - 用户 KYC 状态管理（`LEVEL_0` ～ `LEVEL_3`）<br>- 地区限制白名单<br>- 账户冻结 / 解冻 |

### 3.4 ComplianceRegistry + ClaimRegistry

| 文件 | `rwa-husd-contracts/contracts/compliance/` |
|------|---------------------------------------------|
| 职责 | - ERC-3643 Phase 2 模块化合规<br>- 每个资产（`assetId`）绑定最多 4 条合规规则<br>- `ClaimRegistry`：链上声明（Claim）存证 |

### 3.5 PropertyToken / PropertyTokenFactory

| 文件 | `rwa-husd-contracts/contracts/PropertyToken.sol` & `PropertyTokenFactory.sol` |
|------|---------------------------------------------------------------------------------|
| 模式 | Factory（UUPS） + Clone（最小代理 EIP-1167） |
| 职责 | - 工厂：创建房产代币，注入 KYC 校验 / 合规 / 费率逻辑<br>- PropertyToken：ERC-20，含锁仓（33.7%给房主）、分红、27位房产编码 |

### 3.6 TradeContract

| 文件 | `rwa-husd-trading/contracts/TradeContract.sol` |
|------|------------------------------------------------|
| 职责 | 二级市场限价单撮合，支付币由 ConfigHub.defaultPaymentToken 决定 |

### 3.7 Treasury + RedemptionStrategy

| 文件 | `treasury-contracts/contracts/` |
|------|----------------------------------|
| 职责 | - Treasury：集中保管协议资金，支持紧急提款限额<br>- RedemptionStrategy：赎回路由策略，可切换 |

### 3.8 RedemptionManager

| 文件 | `redemption-contracts/contracts/RedemptionManager.sol` |
|------|-------------------------------------------------------|
| 职责 | 房产代币赎回流程：申请 → 审核 → 执行（调用 Treasury 释放资金）|

### 3.9 RentCustodyContract

| 文件 | `batch-token-transfer/hardhat-contracts/contracts/RentCustodyContract.sol` |
|------|------------------------------------------------------------------------------|
| 职责 | 租金收取 + 按持仓比例批量分发给 PropertyToken 持有人 |

---

## 4. 权限体系

所有角色由 `RoleConstants.sol` 统一定义，AccessHub 统一持有：

| 角色 | 说明 |
|------|------|
| `DEFAULT_ADMIN_ROLE` | 根管理员，可授予/撤销所有角色 |
| `GOVERNANCE_ADMIN_ROLE` | 治理参数管理（费率、系统参数） |
| `SYSTEM_CONFIG_MANAGER_ROLE` | 系统配置（不含治理） |
| `OPERATIONS_MANAGER_ROLE` (= `OPERATOR_ROLE`) | 日常运营操作 |
| `RENT_ADMIN_ROLE` | 租金相关操作（合并自原 `FUNDS_MANAGER_ROLE`） |
| `COMPLIANCE_OFFICER_ROLE` | 合规管理 |
| `UPGRADER_ROLE` | 合约升级授权 |
| `PAUSE_GUARDIAN_ROLE` | 紧急暂停 |
| `EMERGENCY_WITHDRAWER_ROLE` | 紧急提款 |

互斥规则：`GOVERNANCE_ADMIN_ROLE` 与 `OPERATIONS_MANAGER_ROLE` 不允许同一账户持有（初始化阶段临时例外）。

---

## 5. UUPS 升级机制

所有主合约采用 **UUPS（EIP-1822）+ OpenZeppelin ERC1967Proxy**：

```
ERC1967Proxy (永久地址)
     │
     │  delegatecall
     ▼
Implementation vN  ──► upgradeToAndCall(newImpl, data)  ──► Implementation v(N+1)
```

**升级流程**：

1. 编译新实现：`forge build`
2. 运行对应升级脚本（`script/Upgrade*.s.sol`），须持有 `UPGRADER_ROLE`
3. 升级脚本内会调用 `upgradeToAndCall(newImpl, reinitializeData)`
4. 如设置了 `upgradeTimelock`，需先提交提案等待 `minDelay` 过期

**Timelock 保护**（生产环境）：  
ConfigHub / ComplianceRegistry 等关键合约支持 `setUpgradeTimelock`，设置后升级操作需经过 `RwaTimelockController` 的延时队列。

---

## 6. Foundry 部署工作流

### 6.1 forge script 的两个阶段

```
forge script script/Foo.s.sol:Foo          ← Dry-run（模拟）
  --rpc-url $RPC_URL
  --sender $DEPLOYER
  -vvvv

forge script script/Foo.s.sol:Foo          ← 广播（真实上链）
  --rpc-url $RPC_URL
  --broadcast                              ← 加这个才会广播交易
  --private-key $PRIVATE_KEY              ← 或 --account keystore
  -vvvv
```

#### Dry-run（不加 `--broadcast`）

- Foundry 在本地 fork 当前区块状态，完整模拟脚本中所有交易
- **不发送任何真实交易**，不消耗 gas，不改变链上状态
- 产物写入 `broadcast/<Script>.s.sol/<chainId>/dry-run/run-latest.json`
- 用途：验证部署逻辑是否正确，检查打印输出，确认地址预测

#### Broadcast（加 `--broadcast`）

- Foundry 模拟完成后，将所有交易通过 `--rpc-url` 广播到真实网络
- 每笔交易的 receipts、gas 消耗、合约地址记录在：
  ```
  broadcast/<Script>.s.sol/<chainId>/run-latest.json
  ```
- **这是 sync-registry.sh 自动读取的文件**

### 6.2 broadcast 文件结构

```json
{
  "transactions": [
    {
      "hash": "0x...",
      "transactionType": "CREATE",
      "contractName": "AccessHub",
      "contractAddress": "0x...",
      "from": "0xDeployer..."
    },
    {
      "transactionType": "CALL",
      "contractName": "AccessHub",
      "to": "0x..."
    }
  ],
  "receipts": [...],
  "timestamp": 1736000000,
  "chain": 421614
}
```

`sync-registry.sh` 从 `transactions[].transactionType == "CREATE"` 条目提取合约名称和地址，写入 `src/deployments/<env>/<chainId>.json`。

### 6.3 FOUNDRY_PROFILE 的作用

`foundry.toml` 中定义了多个 profile：

| Profile | 用途 |
|---------|------|
| `default` | 本地开发、测试，`optimizer_runs=200` |
| `bsc_testnet_deploy` | BSC 测试网，`optimizer_runs=1`（节省 gas） |
| `bsc_mainnet_test_deploy` | BSC 主网测试环境，剥离 metadata 和 revert 字符串 |
| `op_mainnet_bootstrap_deploy` | OP 主网首次部署，bytecode 体积最小 |

执行部署时通过环境变量指定：
```bash
FOUNDRY_PROFILE=op_mainnet_bootstrap_deploy forge script ...
```

---

## 7. 单链升级 / 重新部署指南

### 场景 A：升级单个合约（已有代理地址不变）

以升级 ConfigHub 为例：

```bash
# 1. 设置环境变量
export PRIVATE_KEY=0x...
export CONFIG_HUB_PROXY=0x245438947B80fD66430735578356015e71062585   # 代理地址（不变）
export RPC_URL=https://mainnet.optimism.io
export ALLOW_MAINNET=true
export FOUNDRY_PROFILE=op_mainnet_bootstrap_deploy

# 2. Dry-run 验证
forge script script/UpgradeConfigHub.s.sol:UpgradeConfigHub \
  --rpc-url $RPC_URL \
  --sender $(cast wallet address --private-key $PRIVATE_KEY) \
  -vvvv

# 3. 广播升级
forge script script/UpgradeConfigHub.s.sol:UpgradeConfigHub \
  --rpc-url $RPC_URL \
  --broadcast \
  --private-key $PRIVATE_KEY \
  -vvvv

# 4. 同步 ABI 和新实现地址到 contracts-registry
cd ../rwax-contracts
./scripts/sync-registry.sh --env=production --chain-id=10
```

其他合约对应的升级脚本：

| 合约 | 升级脚本 |
|------|---------|
| ConfigHub | `script/UpgradeConfigHub.s.sol` |
| AccessHub | `script/UpgradeAccessHub.s.sol` |
| PropertyTokenFactory | `script/UpgradePropertyTokenFactory.s.sol` |
| PropertyToken (单个) | `script/UpgradePropertyTokenPermit.s.sol` |
| PropertyToken (批量) | `script/UpgradeAllContracts.s.sol` |
| RedemptionManager | `script/UpgradeRedemptionManager.s.sol` |
| TradeContract | `script/UpgradeTradeContract.s.sol` |
| RentCustody | `script/UpgradeRentCustody.s.sol` |

### 场景 B：重新部署全套合约到新链

```bash
# 1. 准备 .env 文件（参考 .env.op-mainnet-mockusdt-test.example）
cp .env.op-mainnet-mockusdt-test.example .env.my-new-chain
# 编辑 .env.my-new-chain，填入：
#   PRIVATE_KEY / CHAIN_ID / RPC_URL
#   ADMIN_1_ADDRESS ... ADMIN_4_ADDRESS
#   FEE_RECIPIENT / TIMELOCK_DELAY

# 2. 加载环境变量
set -a && source .env.my-new-chain && set +a

# 3. Dry-run
forge script script/DeployOpMainnetMockUsdtTestSuite.s.sol:DeployOpMainnetMockUsdtTestSuite \
  --rpc-url $RPC_URL \
  --sender $(cast wallet address --private-key $PRIVATE_KEY) \
  -vvvv

# 4. 广播
forge script script/DeployOpMainnetMockUsdtTestSuite.s.sol:DeployOpMainnetMockUsdtTestSuite \
  --rpc-url $RPC_URL \
  --broadcast \
  --private-key $PRIVATE_KEY \
  -vvvv

# 5. broadcast 产物自动生成于：
#    broadcast/DeployOpMainnetMockUsdtTestSuite.s.sol/<chainId>/run-latest.json

# 6. 同步到 contracts-registry（自动检测 broadcast 文件）
./scripts/sync-registry.sh --env=<your-env> --chain-id=<chainId>
```

### 场景 C：重新部署 PropertyTokenFactory（实现合约变更）

```bash
# 工厂代理保持不变，只替换实现
forge script script/RedeployPropertyTokenFactory.s.sol:RedeployPropertyTokenFactory \
  --rpc-url $RPC_URL \
  --broadcast \
  --private-key $PRIVATE_KEY \
  -vvvv
```

### 回滚

每个升级脚本在执行前会打印旧实现地址（`old implementation`），如需回滚：

```bash
# 使用旧实现地址重新 upgradeToAndCall
cast send $PROXY_ADDRESS "upgradeToAndCall(address,bytes)" \
  $OLD_IMPL "0x" \
  --private-key $PRIVATE_KEY \
  --rpc-url $RPC_URL
```

---

## 8. broadcast 文件详解

### 生成时机

| 操作 | 生成路径 |
|------|---------|
| `--broadcast`（真实部署） | `broadcast/<Script>.s.sol/<chainId>/run-latest.json` |
| 无 `--broadcast`（dry-run） | `broadcast/<Script>.s.sol/<chainId>/dry-run/run-latest.json` |
| 历史运行 | `broadcast/<Script>.s.sol/<chainId>/run-<timestamp>.json` |

### 文件内容

```
transactions[]
  ├─ transactionType: "CREATE" | "CALL" | "CREATE2"
  ├─ contractName: "ConfigHub"
  ├─ contractAddress: "0x..."   ← CREATE 类型才有
  ├─ from: "0xDeployer..."
  ├─ hash: "0x..."
  └─ ...

receipts[]
  ├─ transactionHash: "0x..."
  ├─ gasUsed: "..."
  └─ ...

libraries[]   ← 如果脚本部署了库合约
```

### sync-registry.sh 如何使用

1. 自动扫描 `broadcast/**/<chainId>/run-latest.json` 找最新 broadcast
2. 从第一个 `CREATE` 事务的 `from` 字段提取 `deployer` 地址
3. 遍历所有 `CREATE` 事务，写入 `src/deployments/<env>/<chainId>.json`

---

## 9. 多链环境映射

| 环境名（`--env`） | Chain ID | 网络 | 对应 .env 模板 |
|------------------|----------|------|---------------|
| `arbitrum-sepolia` | `421614` | Arbitrum Sepolia 测试网 | `.env.bsc-testnet.example`（参考） |
| `bsc-testnet` | `97` | BSC 测试网 | `.env.bsc-testnet.example` |
| `bsc-mainnet-test` | `56` | BSC 主网（测试套件） | `.env.bsc-mainnet-test.example` |
| `production` | `10` | Optimism Mainnet | `.env.op-mainnet-mockusdt-test.example` |
| `op-sepolia` | `11155420` | Optimism Sepolia | — |
| `dev` | 本地 | Foundry Anvil | — |

`src/deployments/` 下各子目录名与上表的环境名对应。

---

## 10. 与 contracts-registry 的联动

```
rwax-contracts/                         rwax-contracts-registry/
├── out/                                ├── src/abi/
│   └── *.sol/*.json  ──── ABI ──────►  │   └── AccessHub.json ...
│                                       │
├── broadcast/                          ├── src/deployments/
│   └── *.s.sol/<chainId>/             │   └── <env>/<chainId>.json
│       run-latest.json  ─ 地址 ──────► │
│                                       │
└── scripts/sync-registry.sh ──────────► git commit + push
```

**触发时机**：每次成功广播部署或升级后，运行：

```bash
./scripts/sync-registry.sh [--env=<env>] [--chain-id=<id>] [--skip-build]
```

前端（rwax-frontend-*）和 ponder indexer 通过 npm 包引用 `@rwax/contracts-registry`，从 `src/deployments/<env>/<chainId>.json` 读取最新合约地址，从 `src/abi/*.json` 读取 ABI。
