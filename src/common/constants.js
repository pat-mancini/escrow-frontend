const PLATFORM = "goerli";
const ETHEREUM_CONTRACT_ADDR = "0x9C831Eb9D230F8b6a25eA0e4b9daF111Ca23A81d";
const GOERLI_CONTRACT_ADDR = "0x4C064E4d700Ff8A3b4C0cad8F0e587DfF93F7CAE";
const GOERLI_CHAIN_ID = 5;
const MAIN_CHAIN_ID = 1;

export const CHAIN_ID = PLATFORM == "ethereum" ? MAIN_CHAIN_ID : GOERLI_CHAIN_ID;
export const CONTRACT_ADDR = PLATFORM == "ethereum" ? ETHEREUM_CONTRACT_ADDR : GOERLI_CONTRACT_ADDR;

export const ESCROW_LINK_PREFIX = process.env.NEXT_PUBLIC_ESCROW_LINK_PREFIX;
export const ESCROW_TRACK_PREFIX = process.env.NEXT_PUBLIC_ESCROW_TRACK_PREFIX;
export const TOKEN_ADDR = "0xB089267CD668b8E2D1e2BDE7Ca1e74BF2EE79400"; //need to update to real usdt address
export const TOKEN_DECIMAL = 18; //need to update to real usdt decimal


export const BACKEND_BASE = process.env.NEXT_PUBLIC_BACKEND_BASE; //need to update to real usdt decimal
export const WEB_SOCKET_BASE = process.env.NEXT_PUBLIC_WEB_SOCKET;
export const TRAKING_STATUS = {
    WALLET_NOT_CONNECTED: 1,
    WALLET_IS_NOT_SIGNER_OR_OWNER: 2,
    WALLET_IS_OWNER: 3,
    WALLET_IS_SIGNER: 4,
    NOT_RECEIVE_ESCROW_DATA: 5
};

export const ESCROW_STATUS = {
    CREATED: 0,
    SIGNED_SELLER: 1,
    SIGNED_BOTH: 2,
    DELIVERED: 3, // owner delivered
    RELEASED: 4,
    REFUNDED: 5,
    DISPUTE: 6,
    SIGNER_DELIVERED: 7 //this status is only available on database side not blockchain side
}

export const ESCROW_TYPE = {
    BUY: "buy_escrow",
    SELL: "sell_escrow",
}

export const ESCROW_FILTER_TYPE = {
    ALL: 'all',
    CREATED: 'created',
    SIGNED: 'signed'
}