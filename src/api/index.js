import { BACKEND_BASE } from "@/common/constants";
import axios from "axios";

export async function storeEscrow(escrowId, link, walletId) {
    try {
        let result = await axios.post(BACKEND_BASE + "escrows/store", { escrow_id: escrowId, wallet_id: walletId, link });
        return result;
    } catch (e) {
        return Promise.reject(e);
    }
}