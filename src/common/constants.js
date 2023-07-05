const PLATFORM = "goerli";
const ETHEREUM_CONTRACT_ADDR = "0x9C831Eb9D230F8b6a25eA0e4b9daF111Ca23A81d";
const GOERLI_CONTRACT_ADDR = "0x9C831Eb9D230F8b6a25eA0e4b9daF111Ca23A81d";
const GOERLI_CHAIN_ID = 5;
const MAIN_CHAIN_ID = 1;

export const CHAIN_ID = PLATFORM == "ethereum" ? MAIN_CHAIN_ID : GOERLI_CHAIN_ID;
export const CONTRACT_ADDR = "ethereum" ? ETHEREUM_CONTRACT_ADDR : GOERLI_CONTRACT_ADDR;

export const ESCROW_LINK_PREFIX = "localhost:3000/transaction/"
export const TOKEN_ADDR = "0xB089267CD668b8E2D1e2BDE7Ca1e74BF2EE79400"; //need to update to real usdt address
export const TOKEN_DECIMAL = 18; //need to update to real usdt decimal


export const BACKEND_BASE = "http://localhost:8080/"; //need to update to real usdt decimal