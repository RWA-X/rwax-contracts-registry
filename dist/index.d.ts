/**
 * Supported environments
 */
type Environment = 'production' | 'staging' | 'dev' | 'bsc-testnet' | 'op-sepolia' | 'arbitrum-sepolia';
/**
 * Supported chain IDs
 */
type ChainId = 1 | 10 | 56 | 97 | 420 | 421614 | 11155420;
/**
 * Well-known contract names in the RWAX ecosystem
 */
type ContractName = 'AccessHub' | 'ConfigHub' | 'UserRegistry' | 'ComplianceRegistry' | 'ClaimRegistry' | 'Treasury' | 'RedemptionManager' | 'RedemptionStrategy' | 'TradeContract' | 'PropertyToken' | 'PropertyTokenFactory' | 'RentCustodyContract' | 'RwaTimelockController' | 'MockUSDC' | 'MockUSDT' | 'PropertyCodeGenerator' | (string & {});
/**
 * Native currency metadata for a chain (from EIP-3085)
 */
interface NativeCurrency {
    symbol: string;
    name: string;
    decimals: number;
}
/**
 * Network-level metadata returned by getNetworkInfo()
 */
interface NetworkInfo {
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
interface ContractEntry {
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
interface DeploymentFile {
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
interface ContractInfo {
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
interface AbiFile {
    contractName: ContractName;
    version: string;
    abi: readonly unknown[];
    /** git commit SHA of the contracts repo when ABI was exported */
    exportedFrom?: string;
    exportedAt?: string;
}

/**
 * Async version – preferred for applications.
 *
 * @example
 * const info = await getContract('bsc-testnet', 97, 'TradeContract');
 * const contract = getContract(info.address, info.abi);
 */
declare function getContract(env: Environment, chainId: ChainId, name: ContractName): Promise<ContractInfo>;
/**
 * Get only the contract address (no ABI loaded) — useful for quick lookups.
 */
declare function getContractAddress(env: Environment, chainId: ChainId, name: ContractName): Promise<string>;
/**
 * List all contract names registered for a given env/chain.
 */
declare function listContracts(env: Environment, chainId: ChainId): Promise<ContractName[]>;
/**
 * Get the full deployment manifest for an env/chain.
 */
declare function getDeployment(env: Environment, chainId: ChainId): Promise<DeploymentFile>;
/**
 * Get the native currency metadata for an env/chain (e.g. ETH, BNB).
 *
 * @example
 * const native = await getNativeCurrency('production', 10);
 * // { symbol: 'ETH', name: 'Ether', decimals: 18 }
 */
declare function getNativeCurrency(env: Environment, chainId: ChainId): Promise<NativeCurrency | undefined>;
/**
 * Get the accepted payment token(s) for an env/chain.
 * Returns a single symbol string, or an array when multiple tokens are supported.
 *
 * @example
 * const tokens = await getPaymentTokens('production', 10);
 * // 'USDT'  or  ['USDT', 'USDC']
 */
declare function getPaymentTokens(env: Environment, chainId: ChainId): Promise<string | string[] | undefined>;
/**
 * Get all network-level metadata for an env/chain in one call.
 * Includes nativeCurrency and paymentTokens.
 *
 * @example
 * const info = await getNetworkInfo('production', 10);
 * info.nativeCurrency  // { symbol: 'ETH', name: 'Ether', decimals: 18 }
 * info.paymentTokens   // 'USDT'
 */
declare function getNetworkInfo(env: Environment, chainId: ChainId): Promise<NetworkInfo>;

var abi$d = [
	{
		inputs: [
		],
		stateMutability: "nonpayable",
		type: "constructor"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
		name: "ERC1967NonPayable",
		type: "error"
	},
	{
		inputs: [
		],
		name: "FailedInnerCall",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
		name: "NotInitializing",
		type: "error"
	},
	{
		inputs: [
		],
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
		],
		name: "ZeroAdmin",
		type: "error"
	},
	{
		inputs: [
		],
		name: "ZeroEmergencyAdmin",
		type: "error"
	}
];
var contractName$d = "AccessHub";
var exportedAt$d = "2026-06-18T11:40:17Z";
var exportedFrom$d = "e1a2937";
var version$d = "0.0.0";
var AccessHub = {
	abi: abi$d,
	contractName: contractName$d,
	exportedAt: exportedAt$d,
	exportedFrom: exportedFrom$d,
	version: version$d
};

var abi$c = [
	{
		inputs: [
		],
		stateMutability: "nonpayable",
		type: "constructor"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		],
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
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		outputs: [
		],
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
		inputs: [
		],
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
		outputs: [
		],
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
		outputs: [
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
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
		outputs: [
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
		name: "InvalidMaxValuation",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidMinValuation",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidOperator",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
		name: "ZeroAccessHub",
		type: "error"
	},
	{
		inputs: [
		],
		name: "ZeroAmount",
		type: "error"
	},
	{
		inputs: [
		],
		name: "ZeroCaller",
		type: "error"
	},
	{
		inputs: [
		],
		name: "ZeroFeeRecipient",
		type: "error"
	},
	{
		inputs: [
		],
		name: "ZeroLimit",
		type: "error"
	},
	{
		inputs: [
		],
		name: "ZeroPaymentToken",
		type: "error"
	},
	{
		inputs: [
		],
		name: "ZeroToken",
		type: "error"
	},
	{
		inputs: [
		],
		name: "ZeroTreasury",
		type: "error"
	}
];
var contractName$c = "ConfigHub";
var exportedAt$c = "2026-06-18T11:40:17Z";
var exportedFrom$c = "e1a2937";
var version$c = "0.0.0";
var ConfigHub = {
	abi: abi$c,
	contractName: contractName$c,
	exportedAt: exportedAt$c,
	exportedFrom: exportedFrom$c,
	version: version$c
};

var abi$b = [
	{
		inputs: [
		],
		stateMutability: "nonpayable",
		type: "constructor"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		],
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
		outputs: [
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		outputs: [
		],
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
		inputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		outputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
		name: "ERC1967NonPayable",
		type: "error"
	},
	{
		inputs: [
		],
		name: "ExpiryOverflow",
		type: "error"
	},
	{
		inputs: [
		],
		name: "FailedInnerCall",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidAddress",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidImplementation",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidInitialization",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
		name: "NotInitializing",
		type: "error"
	},
	{
		inputs: [
		],
		name: "ReentrancyGuardReentrantCall",
		type: "error"
	},
	{
		inputs: [
		],
		name: "TimelockNotSet",
		type: "error"
	},
	{
		inputs: [
		],
		name: "TimelockZeroAddress",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
		name: "UserNotApproved",
		type: "error"
	},
	{
		inputs: [
		],
		name: "UserNotFound",
		type: "error"
	},
	{
		inputs: [
		],
		name: "ZeroAccessHub",
		type: "error"
	}
];
var contractName$b = "UserRegistry";
var exportedAt$b = "2026-06-18T11:40:17Z";
var exportedFrom$b = "e1a2937";
var version$b = "0.0.0";
var UserRegistry = {
	abi: abi$b,
	contractName: contractName$b,
	exportedAt: exportedAt$b,
	exportedFrom: exportedFrom$b,
	version: version$b
};

var abi$a = [
	{
		inputs: [
		],
		stateMutability: "nonpayable",
		type: "constructor"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		],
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
		inputs: [
		],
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
		outputs: [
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
		inputs: [
		],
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
		outputs: [
		],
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
		outputs: [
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		inputs: [
		],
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
		outputs: [
		],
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
		inputs: [
		],
		name: "ERC1967NonPayable",
		type: "error"
	},
	{
		inputs: [
		],
		name: "FailedInnerCall",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidImplementation",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidInitialization",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
		name: "TimelockNotSet",
		type: "error"
	},
	{
		inputs: [
		],
		name: "TimelockZeroAddress",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
		name: "ZeroAccessHub",
		type: "error"
	},
	{
		inputs: [
		],
		name: "ZeroAddress",
		type: "error"
	}
];
var contractName$a = "ComplianceRegistry";
var exportedAt$a = "2026-06-18T11:40:17Z";
var exportedFrom$a = "e1a2937";
var version$a = "0.0.0";
var ComplianceRegistry = {
	abi: abi$a,
	contractName: contractName$a,
	exportedAt: exportedAt$a,
	exportedFrom: exportedFrom$a,
	version: version$a
};

var abi$9 = [
	{
		inputs: [
		],
		stateMutability: "nonpayable",
		type: "constructor"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		],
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
		outputs: [
		],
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		inputs: [
		],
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
		outputs: [
		],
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
		inputs: [
		],
		name: "ERC1967NonPayable",
		type: "error"
	},
	{
		inputs: [
		],
		name: "FailedInnerCall",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidExpiry",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidImplementation",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
		name: "NotClaimIssuer",
		type: "error"
	},
	{
		inputs: [
		],
		name: "NotInitializing",
		type: "error"
	},
	{
		inputs: [
		],
		name: "NotTrustedIssuer",
		type: "error"
	},
	{
		inputs: [
		],
		name: "TimelockNotSet",
		type: "error"
	},
	{
		inputs: [
		],
		name: "TimelockZeroAddress",
		type: "error"
	},
	{
		inputs: [
		],
		name: "TimestampOverflow",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
		name: "ZeroAccessHub",
		type: "error"
	},
	{
		inputs: [
		],
		name: "ZeroAdmin",
		type: "error"
	}
];
var contractName$9 = "ClaimRegistry";
var exportedAt$9 = "2026-06-18T11:40:17Z";
var exportedFrom$9 = "e1a2937";
var version$9 = "0.0.0";
var ClaimRegistry = {
	abi: abi$9,
	contractName: contractName$9,
	exportedAt: exportedAt$9,
	exportedFrom: exportedFrom$9,
	version: version$9
};

var abi$8 = [
	{
		inputs: [
		],
		stateMutability: "nonpayable",
		type: "constructor"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		],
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
		name: "checkAndLogSystemConfig",
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		outputs: [
		],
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
		outputs: [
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		outputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
		name: "pause",
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
		name: "renounceOwnership",
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
		name: "unpause",
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		outputs: [
		],
		stateMutability: "payable",
		type: "function"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
		name: "ConfigHubUnavailable",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
		name: "ERC1967NonPayable",
		type: "error"
	},
	{
		inputs: [
		],
		name: "EnforcedPause",
		type: "error"
	},
	{
		inputs: [
		],
		name: "ExpectedPause",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
		name: "InvalidAccessHubAddress",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidAmount",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidConfigHub",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidConfigHubAddress",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidIndex",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
		name: "TimelockNotSet",
		type: "error"
	},
	{
		inputs: [
		],
		name: "TimelockZeroAddress",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
		name: "ZeroAddress",
		type: "error"
	}
];
var contractName$8 = "Treasury";
var exportedAt$8 = "2026-06-18T11:40:17Z";
var exportedFrom$8 = "e1a2937";
var version$8 = "0.0.0";
var Treasury = {
	abi: abi$8,
	contractName: contractName$8,
	exportedAt: exportedAt$8,
	exportedFrom: exportedFrom$8,
	version: version$8
};

var abi$7 = [
	{
		inputs: [
		],
		stateMutability: "nonpayable",
		type: "constructor"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		outputs: [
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
		name: "finalizeGlobalAccountingMigration",
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
		name: "finalizeLegacyImport",
		outputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
		name: "pause",
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		],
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
		inputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
		name: "syncTreasuryFromConfigHub",
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
		name: "unpause",
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		outputs: [
		],
		stateMutability: "payable",
		type: "function"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
		name: "ConfigHubNotSet",
		type: "error"
	},
	{
		inputs: [
		],
		name: "ConfigHubUnavailable",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
		name: "EnforcedPause",
		type: "error"
	},
	{
		inputs: [
		],
		name: "ExpectedPause",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
		name: "GlobalAccountingMigrationAlreadyCompleted",
		type: "error"
	},
	{
		inputs: [
		],
		name: "GlobalAccountingMigrationAlreadySealed",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
		name: "GlobalAccountingMigrationManifestNotPrepared",
		type: "error"
	},
	{
		inputs: [
		],
		name: "GlobalAccountingMigrationNotCompleted",
		type: "error"
	},
	{
		inputs: [
		],
		name: "GlobalAccountingMigrationNotSealed",
		type: "error"
	},
	{
		inputs: [
		],
		name: "GlobalAccountingMigrationNotStarted",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
		name: "InvalidAddress",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
		name: "LegacyImportAlreadyCompleted",
		type: "error"
	},
	{
		inputs: [
		],
		name: "LegacyImportAlreadySealed",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
		name: "LegacyImportInProgress",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
		name: "LegacyImportManifestNotPrepared",
		type: "error"
	},
	{
		inputs: [
		],
		name: "LegacyImportNotCompleted",
		type: "error"
	},
	{
		inputs: [
		],
		name: "LegacyImportNotSealed",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
		name: "LegacyImportResetNotInProgress",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
		name: "NotAdmin",
		type: "error"
	},
	{
		inputs: [
		],
		name: "NotEmergencyAdmin",
		type: "error"
	},
	{
		inputs: [
		],
		name: "NotInitializing",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
		name: "TimelockNotSet",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
];
var contractName$7 = "RedemptionManager";
var exportedAt$7 = "2026-06-18T11:40:17Z";
var exportedFrom$7 = "e1a2937";
var version$7 = "0.0.0";
var RedemptionManager = {
	abi: abi$7,
	contractName: contractName$7,
	exportedAt: exportedAt$7,
	exportedFrom: exportedFrom$7,
	version: version$7
};

var abi$6 = [
	{
		inputs: [
		],
		stateMutability: "nonpayable",
		type: "constructor"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		],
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
		outputs: [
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		],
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
		inputs: [
		],
		name: "renounceOwnership",
		outputs: [
		],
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
		outputs: [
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		outputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
		name: "AllowanceNotConsumed",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
		name: "ERC1967NonPayable",
		type: "error"
	},
	{
		inputs: [
		],
		name: "FailedInnerCall",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidAccessHubAddress",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
		name: "InvalidInitialization",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidPropertyTokenAddress",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidRedemptionContractAddress",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidTokenAddress",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidTreasuryAddress",
		type: "error"
	},
	{
		inputs: [
		],
		name: "NotInitializing",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
		name: "TimelockNotSet",
		type: "error"
	},
	{
		inputs: [
		],
		name: "TimelockZeroAddress",
		type: "error"
	},
	{
		inputs: [
		],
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
		],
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
		inputs: [
		],
		name: "ZeroAmount",
		type: "error"
	}
];
var contractName$6 = "RedemptionStrategy";
var exportedAt$6 = "2026-06-18T11:40:17Z";
var exportedFrom$6 = "e1a2937";
var version$6 = "0.0.0";
var RedemptionStrategy = {
	abi: abi$6,
	contractName: contractName$6,
	exportedAt: exportedAt$6,
	exportedFrom: exportedFrom$6,
	version: version$6
};

var abi$5 = [
	{
		inputs: [
		],
		stateMutability: "nonpayable",
		type: "constructor"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		],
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
		outputs: [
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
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
		outputs: [
		],
		stateMutability: "pure",
		type: "function"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		],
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
		name: "finalizeEscrowMigration",
		outputs: [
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
		stateMutability: "pure",
		type: "function"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
		name: "pause",
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		],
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
		inputs: [
		],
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
		],
		name: "refreshTreasuryCache",
		outputs: [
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
			},
			{
				internalType: "uint256",
				name: "",
				type: "uint256"
			}
		],
		name: "reopenEscrowMigration",
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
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
			},
			{
				internalType: "bool",
				name: "status",
				type: "bool"
			}
		],
		name: "setBlacklist",
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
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
			},
			{
				internalType: "uint256",
				name: "",
				type: "uint256"
			}
		],
		name: "startEscrowMigration",
		outputs: [
		],
		stateMutability: "pure",
		type: "function"
	},
	{
		inputs: [
		],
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
		],
		name: "unpause",
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		outputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
		name: "ConfigHubUnavailable",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
		name: "EscrowMigrationAlreadyCompleted",
		type: "error"
	},
	{
		inputs: [
		],
		name: "EscrowMigrationAlreadySealed",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
		name: "EscrowMigrationManifestNotPrepared",
		type: "error"
	},
	{
		inputs: [
		],
		name: "EscrowMigrationNotCompleted",
		type: "error"
	},
	{
		inputs: [
		],
		name: "EscrowMigrationNotSealed",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
		name: "ExpectedPause",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
		name: "InvalidAddress",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidConfigHub",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
		name: "PaymentTokenUnset",
		type: "error"
	},
	{
		inputs: [
		],
		name: "PropertyTokenFactoryUnset",
		type: "error"
	},
	{
		inputs: [
		],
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
		],
		name: "TimelockNotSet",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
		name: "TreasuryUnchanged",
		type: "error"
	},
	{
		inputs: [
		],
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
];
var contractName$5 = "TradeContract";
var exportedAt$5 = "2026-06-18T11:40:17Z";
var exportedFrom$5 = "e1a2937";
var version$5 = "0.0.0";
var TradeContract = {
	abi: abi$5,
	contractName: contractName$5,
	exportedAt: exportedAt$5,
	exportedFrom: exportedFrom$5,
	version: version$5
};

var abi$4 = [
	{
		inputs: [
		],
		stateMutability: "nonpayable",
		type: "constructor"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		],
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
		inputs: [
		],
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
		outputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		],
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
		inputs: [
		],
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
		],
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
		],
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		outputs: [
		],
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
		],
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
		outputs: [
		],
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		],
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		],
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
		outputs: [
		],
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		],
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
		inputs: [
		],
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		outputs: [
		],
		stateMutability: "payable",
		type: "function"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		],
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
		inputs: [
		],
		name: "AmountMustBeGreaterThanZero",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
		name: "EmptyName",
		type: "error"
	},
	{
		inputs: [
		],
		name: "EmptyPropertyCode",
		type: "error"
	},
	{
		inputs: [
		],
		name: "EmptyServerId",
		type: "error"
	},
	{
		inputs: [
		],
		name: "EmptySymbol",
		type: "error"
	},
	{
		inputs: [
		],
		name: "EnforcedPause",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
		name: "InsufficientPaymentTokenAllowance",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InsufficientPaymentTokenBalance",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
		name: "InvalidImplementation",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidInitialization",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
		name: "InvalidTreasuryAddress",
		type: "error"
	},
	{
		inputs: [
		],
		name: "KYCNotApproved",
		type: "error"
	},
	{
		inputs: [
		],
		name: "MathOverflowedMulDiv",
		type: "error"
	},
	{
		inputs: [
		],
		name: "NotComplianceAdmin",
		type: "error"
	},
	{
		inputs: [
		],
		name: "NotInitializing",
		type: "error"
	},
	{
		inputs: [
		],
		name: "OnlyFactoryCanCall",
		type: "error"
	},
	{
		inputs: [
		],
		name: "OnlyRedemptionContractCanCall",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
		name: "PurchaseNotEnabled",
		type: "error"
	},
	{
		inputs: [
		],
		name: "ReentrancyGuardReentrantCall",
		type: "error"
	},
	{
		inputs: [
		],
		name: "ReleaseCounterMigrationAlreadyCompleted",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
		name: "TimelockNotSet",
		type: "error"
	},
	{
		inputs: [
		],
		name: "TimelockZeroAddress",
		type: "error"
	},
	{
		inputs: [
		],
		name: "TreasuryDepositFailed",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
		name: "ZeroAccessHub",
		type: "error"
	},
	{
		inputs: [
		],
		name: "ZeroConfigHub",
		type: "error"
	},
	{
		inputs: [
		],
		name: "ZeroDefaultPaymentToken",
		type: "error"
	},
	{
		inputs: [
		],
		name: "ZeroFactory",
		type: "error"
	},
	{
		inputs: [
		],
		name: "ZeroIssuePrice",
		type: "error"
	},
	{
		inputs: [
		],
		name: "ZeroPropertyOwner",
		type: "error"
	},
	{
		inputs: [
		],
		name: "ZeroTokenSupply",
		type: "error"
	},
	{
		inputs: [
		],
		name: "ZeroTreasuryAddress",
		type: "error"
	},
	{
		inputs: [
		],
		name: "ZeroUserRegistry",
		type: "error"
	}
];
var contractName$4 = "PropertyToken";
var exportedAt$4 = "2026-06-18T11:40:17Z";
var exportedFrom$4 = "e1a2937";
var version$4 = "0.0.0";
var PropertyToken = {
	abi: abi$4,
	contractName: contractName$4,
	exportedAt: exportedAt$4,
	exportedFrom: exportedFrom$4,
	version: version$4
};

var abi$3 = [
	{
		inputs: [
		],
		stateMutability: "nonpayable",
		type: "constructor"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		],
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
		outputs: [
		],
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
				name: "_userRegistry",
				type: "address"
			},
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
				name: "_redemptionContract",
				type: "address"
			},
			{
				internalType: "address",
				name: "_propertyTokenImplementation",
				type: "address"
			}
		],
		name: "initialize",
		outputs: [
		],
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
		name: "markServerIdBackfillCompleted",
		outputs: [
		],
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
		outputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		],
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
		inputs: [
		],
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
		inputs: [
		],
		name: "refreshTreasuryCache",
		outputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
				name: "_rwaExchange",
				type: "address"
			}
		],
		name: "setRWAExchange",
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		outputs: [
		],
		stateMutability: "payable",
		type: "function"
	},
	{
		inputs: [
			{
				internalType: "string",
				name: "propertyCode",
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
		inputs: [
		],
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
		inputs: [
		],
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
		outputs: [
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
		inputs: [
		],
		name: "ConfigHubUnavailable",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
		name: "ERC1967NonPayable",
		type: "error"
	},
	{
		inputs: [
			{
				internalType: "string",
				name: "field",
				type: "string"
			}
		],
		name: "EmptyInput",
		type: "error"
	},
	{
		inputs: [
		],
		name: "FailedInnerCall",
		type: "error"
	},
	{
		inputs: [
			{
				internalType: "string",
				name: "field",
				type: "string"
			},
			{
				internalType: "uint256",
				name: "maxLength",
				type: "uint256"
			}
		],
		name: "InputTooLong",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidAmount",
		type: "error"
	},
	{
		inputs: [
			{
				internalType: "string",
				name: "code",
				type: "string"
			}
		],
		name: "InvalidCityCode",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidConfigHub",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidCountryCode",
		type: "error"
	},
	{
		inputs: [
			{
				internalType: "string",
				name: "code",
				type: "string"
			}
		],
		name: "InvalidCountryCode",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidInitialization",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidName",
		type: "error"
	},
	{
		inputs: [
			{
				internalType: "string",
				name: "code",
				type: "string"
			}
		],
		name: "InvalidPropertyType",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidRecipientAddress",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
		name: "InvalidSymbol",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidTokenAddress",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidTreasuryAddress",
		type: "error"
	},
	{
		inputs: [
		],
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
		],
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
		inputs: [
		],
		name: "PropertyTokenImplementationUnchanged",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
		name: "ServerIdBackfillAlreadyCompleted",
		type: "error"
	},
	{
		inputs: [
		],
		name: "ServerIdMustBe10Characters",
		type: "error"
	},
	{
		inputs: [
		],
		name: "TimelockNotSet",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
		name: "TokenSupplyZero",
		type: "error"
	},
	{
		inputs: [
		],
		name: "TreasuryUnchanged",
		type: "error"
	},
	{
		inputs: [
		],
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
		],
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
		inputs: [
		],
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
		inputs: [
		],
		name: "ZeroAccessHub",
		type: "error"
	},
	{
		inputs: [
		],
		name: "ZeroConfigHub",
		type: "error"
	},
	{
		inputs: [
		],
		name: "ZeroRWAExchange",
		type: "error"
	},
	{
		inputs: [
		],
		name: "ZeroUserRegistry",
		type: "error"
	}
];
var contractName$3 = "PropertyTokenFactory";
var exportedAt$3 = "2026-06-18T11:23:00Z";
var exportedFrom$3 = "e1a2937";
var version$3 = "0.0.0";
var PropertyTokenFactory = {
	abi: abi$3,
	contractName: contractName$3,
	exportedAt: exportedAt$3,
	exportedFrom: exportedFrom$3,
	version: version$3
};

var abi$2 = [
	{
		inputs: [
		],
		stateMutability: "nonpayable",
		type: "constructor"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		],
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
		],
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
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		outputs: [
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
		outputs: [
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
		inputs: [
		],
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
		name: "pause",
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		],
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
		],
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
		outputs: [
		],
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		],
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
		inputs: [
		],
		name: "unpause",
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		outputs: [
		],
		stateMutability: "payable",
		type: "function"
	},
	{
		inputs: [
		],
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
		],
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
		inputs: [
		],
		name: "ArraysLengthMismatch",
		type: "error"
	},
	{
		inputs: [
		],
		name: "ConfigHubUnavailable",
		type: "error"
	},
	{
		inputs: [
		],
		name: "ConfigHubUnchanged",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
		name: "EmptyArray",
		type: "error"
	},
	{
		inputs: [
		],
		name: "EnforcedPause",
		type: "error"
	},
	{
		inputs: [
		],
		name: "ExceedsMaxAmount",
		type: "error"
	},
	{
		inputs: [
		],
		name: "ExpectedPause",
		type: "error"
	},
	{
		inputs: [
		],
		name: "FailedInnerCall",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InsufficientBalance",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidAmount",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidBatchSize",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidConfigHub",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidHouseId",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidInitialization",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidInput",
		type: "error"
	},
	{
		inputs: [
		],
		name: "InvalidSequenceId",
		type: "error"
	},
	{
		inputs: [
		],
		name: "NotEmergencyAdmin",
		type: "error"
	},
	{
		inputs: [
		],
		name: "NotInitializing",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		],
		name: "TimelockNotSet",
		type: "error"
	},
	{
		inputs: [
		],
		name: "TimelockZeroAddress",
		type: "error"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
		name: "ZeroAddress",
		type: "error"
	}
];
var contractName$2 = "RentCustodyContract";
var exportedAt$2 = "2026-06-18T11:40:17Z";
var exportedFrom$2 = "e1a2937";
var version$2 = "0.0.0";
var RentCustodyContract = {
	abi: abi$2,
	contractName: contractName$2,
	exportedAt: exportedAt$2,
	exportedFrom: exportedFrom$2,
	version: version$2
};

var abi$1 = [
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
		inputs: [
		],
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
		inputs: [
		],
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
];
var contractName$1 = "MockUSDC";
var exportedAt$1 = "2026-06-18T11:23:00Z";
var exportedFrom$1 = "e1a2937";
var version$1 = "0.0.0";
var MockUSDC = {
	abi: abi$1,
	contractName: contractName$1,
	exportedAt: exportedAt$1,
	exportedFrom: exportedFrom$1,
	version: version$1
};

var abi = [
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		],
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
		inputs: [
		],
		name: "renounceOwnership",
		outputs: [
		],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
		],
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
		inputs: [
		],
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
		outputs: [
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
];
var contractName = "MockUSDT";
var exportedAt = "2026-06-18T11:40:17Z";
var exportedFrom = "e1a2937";
var version = "0.0.0";
var MockUSDT = {
	abi: abi,
	contractName: contractName,
	exportedAt: exportedAt,
	exportedFrom: exportedFrom,
	version: version
};

export { type AbiFile, AccessHub as AccessHubAbi, type ChainId, ClaimRegistry as ClaimRegistryAbi, ComplianceRegistry as ComplianceRegistryAbi, ConfigHub as ConfigHubAbi, type ContractEntry, type ContractInfo, type ContractName, type DeploymentFile, type Environment, MockUSDC as MockUSDCAbi, MockUSDT as MockUSDTAbi, type NativeCurrency, type NetworkInfo, PropertyToken as PropertyTokenAbi, PropertyTokenFactory as PropertyTokenFactoryAbi, RedemptionManager as RedemptionManagerAbi, RedemptionStrategy as RedemptionStrategyAbi, RentCustodyContract as RentCustodyContractAbi, TradeContract as TradeContractAbi, Treasury as TreasuryAbi, UserRegistry as UserRegistryAbi, getContract, getContractAddress, getDeployment, getNativeCurrency, getNetworkInfo, getPaymentTokens, listContracts };
