const PLATFORM = "testnet";
const ETHEREUM_CONTRACT_ADDR = "0x2a412Df7e18B847e953c2Bc6ae90581dEe8571e3";
const GOERLI_CONTRACT_ADDR = "0x1EA1F3487487C7a4dfed30de0e5A83Ad227B3851";
const MUMBAI_CONTRACT_ADDR = "0x260b921d1Ab3b91565D6433080b0449dEd2301AC";
const SEPOLIA_CONTRACT_ADDR = "0xb778C27af2749510B4896341C039683D09248314";
const GOERLI_CHAIN_ID = 5;
const MUMBAI_CHAIN_ID = 80001;
const SEPOLIA_CHAIN_ID = 11155111;
const MAIN_CHAIN_ID = 1;

export const CHAIN_ID = PLATFORM == "ethereum" ? MAIN_CHAIN_ID : SEPOLIA_CHAIN_ID;
export const CONTRACT_ADDR = PLATFORM == "ethereum" ? ETHEREUM_CONTRACT_ADDR : SEPOLIA_CONTRACT_ADDR;
export const ETHERSCAN_PRIFIX = PLATFORM == "ethereum" ? "https://etherscan.io/tx/" : "https://sepolia.etherscan.io/tx/"

export const ESCROW_LINK_PREFIX = process.env.NEXT_PUBLIC_ESCROW_LINK_PREFIX;
export const ESCROW_TRACK_PREFIX = process.env.NEXT_PUBLIC_ESCROW_TRACK_PREFIX;
export const TOKEN_ADDR = "0xB089267CD668b8E2D1e2BDE7Ca1e74BF2EE79400"; //need to update to real usdt address
export const TOKEN_DECIMAL = 18; //need to update to real usdt decimal


export const BACKEND_BASE = process.env.NEXT_PUBLIC_BACKEND_BASE; //need to update to real usdt decimal
export const WEB_SOCKET_BASE = process.env.NEXT_PUBLIC_WEB_SOCKET;

export const TELEGRAM_LINK = "https://t.me/ESCROWERC";
export const TWITTER_LINK = "https://x.com/escrowerc?s=21";
export const LITEPAPER_LINK = "https://escrow-1.gitbook.io/daily-planning/";
export const SENDBIRD_APP_ID="ECAFDC74-81CB-4F26-8F52-F1F2E30734D4";


console.log("=== chain id=====", CHAIN_ID);

export const TRAKING_STATUS = {
    WALLET_NOT_CONNECTED: 1,
    WALLET_IS_NOT_SIGNER_OR_OWNER: 2,
    WALLET_IS_OWNER: 3,
    WALLET_IS_SIGNER: 4,
    NOT_RECEIVE_ESCROW_DATA: 5
};

export const ESCROW_STATUS = {
    CREATED: 0,
    CONNECTOR_SIGNED: 1,
    SIGNED_BOTH: 2,
    DELIVERED: 3, // owner delivered
    RELEASED: 4,
    REFUNDED: 5,
    DISPUTE: 6,
    SIGNER_DELIVERED: 7 //this status is only available on database side not blockchain side
}

export const ESCROW_TYPE = {
    BUY: 0,
    SELL: 1,
}

export const ESCROW_FILTER_TYPE = {
    ALL: 'all',
    CREATED: 'created',
    SIGNED: 'signed'
}