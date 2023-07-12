import { BACKEND_BASE } from "@/common/constants";
import axios from "axios";
import { useEffect, useState } from "react";

const fetchRoomData = async (room_id) => {
    if (!room_id) return;
    try {
        let result = await axios.get(BACKEND_BASE + `conversations/${room_id}`);
        if (result.status == 200)
            return result.data;
        else
            return [];
    } catch (e) {
        console.log(e);
    }
}

export default function useConversations(room_id) {
    const [isLoading, setIsLoading] = useState(true);
    const [messages, setMessages] = useState([]);

    const updateMessages = (resp = []) => {
        setIsLoading(false);
        setMessages(resp)
    }

    const fetchConversations = (id) => {
        setIsLoading(true)
        fetchRoomData(id).then(updateMessages)
    }

    useEffect(() => fetchConversations(room_id), []);

    return [isLoading, messages, setMessages, fetchConversations];
}
