import { BACKEND_BASE } from "@/common/constants";
import axios from "axios";

export async function storeEscrow(escrowId, walletId, price, description, type) {
    try {
        let result = await axios.post(BACKEND_BASE + "escrows/store", { escrow_id: escrowId, escrow_creator: walletId, price, description, escrow_type: type });
        return result;
    } catch (e) {
        return Promise.reject(e);
    }
}

export async function signEscrow(escrowId, walletId) {
    try {
        let result = await axios.post(BACKEND_BASE + "escrows/sign", { escrow_id: escrowId, escrow_signer: walletId });
        return result;
    } catch (e) {
        return Promise.reject(e);
    }
}

export async function updateEscrow(escrowId, obj) {
    try {
        let result = await axios.post(BACKEND_BASE + `escrows/${escrowId}`, obj);
        return result;
    } catch (e) {
        return Promise.reject(e);
    }
}

export async function escrows(owner, type) {
    console.log("Backend==================", BACKEND_BASE);
    try {
        let result = await axios.get(BACKEND_BASE + `escrows/${owner}`, { params: { type } });
        return result;
    } catch (e) {
        return Promise.reject(e);
    }
}

export async function escrowById(escrowId) {
    try {
        let result = await axios.get(BACKEND_BASE + `escrows/by/${escrowId}`);
        return result;
    } catch (e) {
        return Promise.reject(e);
    }
}