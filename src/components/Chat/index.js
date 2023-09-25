import React, { useEffect, useState, useRef, useCallback } from "react";
import {
  Box,
  Button,
  Container,
  Flex,
  HStack,
  Input,
  Stack,
  Text,
  VStack,
  useSteps,
} from "@chakra-ui/react";
import { WEB_SOCKET_BASE } from "@/common/constants";
import useConversations from "@/custom_hook/useConversation";
import Avatar from "@/components/Avatar";
import Conversation from "../Conversation";

export default function Chat({
  isChatEnabled,
  isSupportEnabled,
  wallet,
  roomID,
}) {
  const [webSocket, setWebSocket] = useState(null);
  const [msg, setMsg] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isLoading, messages, setMessages, fetchConversations] =
    useConversations(roomID);

  useEffect(() => {
    const wsUri = WEB_SOCKET_BASE;
    let socket = new WebSocket(wsUri);
    socket.onopen = () => {
      console.log("Connected");
      setWebSocket(socket);
    };
    socket.onmessage = (ev) => {
      console.log("Received: " + ev.data, "message");
      onMessage(ev.data);
    };

    socket.onclose = () => {
      console.log("Disconnected");
      socket = null;
      setWebSocket(null);
    };
    return () => {
      if (socket) {
        socket.close();
        socket = null;
        setWebSocket(null);
      }
    };
  }, [wallet]);

  const handleTyping = (mode) => {
    if (mode === "IN") {
      setIsTyping(true);
    } else {
      setIsTyping(false);
    }
  };

  const handleMessage = (msg, userId) => {
    setMessages((prev) => {
      const item = { content: msg, user_id: userId };
      return [...prev, item];
    });
  };

  const onMessage = useCallback((data) => {
    try {
      let messageData = JSON.parse(data);
      switch (messageData.chat_type) {
        case "TYPING": {
          if (messageData.room_id == roomID) {
            handleTyping(messageData.value[0]);
          }
          return;
        }
        case "TEXT": {
          if (messageData.room_id == roomID) {
            handleMessage(messageData.value[0], messageData.user_id);
          }
          return;
        }
      }
    } catch (e) {
      console.log(e);
    }
  }, []);

  const submitMessage = (e) => {
    const data = {
      id: 0,
      chat_type: "TEXT",
      value: [msg],
      room_id: roomID,
      user_id: wallet,
    };
    webSocket.send(JSON.stringify(data));
    handleMessage(msg, wallet);
    onFocusChange();
    setMsg("");
  };

  const onFocusChange = () => {
    const data = {
      id: 0,
      chat_type: "TYPING",
      value: ["OUT"],
      room_id: roomID,
      user_id: wallet,
    };
    webSocket.send(JSON.stringify(data));
  };

  const updateFocus = () => {
    if (webSocket != null) {
      const data = {
        id: 0,
        chat_type: "TYPING",
        value: ["IN"],
        room_id: roomID,
        user_id: wallet,
      };
      webSocket.send(JSON.stringify(data));
    }
  };

  return (
    <VStack marginTop={"32px"}>
      <HStack className="flex-wrap">
        <HStack
          className="flex-wrap"
          alignItems={"left"}
          width={{ base: "100%", sm: "20%" }}
        >
          <Button
            width={{ base: "130px", sm: "100%" }}
            isDisabled={!isChatEnabled}
            className={`uppercase`}
            paddingTop={"4px"}
            variant={"outline"}
            colorScheme="green"
            borderRadius={"full"}
            onClick={() => {}}
          >
            Chat
          </Button>
          {/* <Button
            width={{ base: "130px", sm: "100%" }}
            isDisabled={!isSupportEnabled}
            className={`uppercase`}
            paddingTop={"4px"}
            variant={"outline"}
            colorScheme="green"
            borderRadius={"full"}
            onClick={() => {}}
          >
            Support
          </Button> */}
        </HStack>
        <Container width={{ base: "100%", sm: "70%" }} padding={0}>
          <Text color={"white"}>Escrow chat</Text>
          <Conversation data={messages} auth={wallet} users={""} />
          <Text height={"20px"} color={"white"} paddingTop={"4px"}>
            {isTyping == true && "Typing..."}
          </Text>
          <HStack marginTop={"10px"}>
            <Input
              textAlign={"right"}
              color={"white"}
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              onBlur={onFocusChange}
              onFocus={updateFocus}
              onKeyDown={(e) => {
                if(e.key === 'Enter') {
                  submitMessage();
                }
              }}
            />
            <Button
              className={`uppercase pt-[6px]`}
              variant={"outline"}
              colorScheme="green"
              onClick={() => submitMessage()}
            >
              Send
            </Button>
          </HStack>
        </Container>
      </HStack>
    </VStack>
  );
}
