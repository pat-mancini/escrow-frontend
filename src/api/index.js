import { BACKEND_BASE } from "@/common/constants";
import axios from "axios";

export async function storeEscrow(escrowId, link, walletId, price, description, type) {
    try {
        let result = await axios.post(BACKEND_BASE + "escrows/store", { escrow_id: escrowId, escrow_creator: walletId, link, price, description, escrow_type: type });
        return result;
    } catch (e) {
        return Promise.reject(e);
    }
}