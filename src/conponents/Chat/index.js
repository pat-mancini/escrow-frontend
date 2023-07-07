import React, { useEffect, useState, useRef } from "react";
import {
  Avatar,
  Box,
  Button,
  Container,
  Flex,
  HStack,
  Input,
  Progress,
  Stack,
  Step,
  StepIndicator,
  StepSeparator,
  StepStatus,
  StepTitle,
  Stepper,
  Text,
  VStack,
  useSteps,
} from "@chakra-ui/react";
import { WEB_SOCKET_BASE } from "@/common/constants";


export default function Chat({ isChatEnabled, isSupportEnabled, wallet }) {
  const [webSocket, setWebSocket] = useState(null);
  const [msg, setMsg] = useState("");
  useEffect(() => {
    const wsUri = WEB_SOCKET_BASE;
    let socket = new WebSocket(wsUri);
    socket.onopen = () => {
      console.log("Connected");
      setWebSocket(socket);
    }
    socket.onmessage = (ev) => {
      console.log("Received: " + ev.data, "message");
    }

    socket.onclose = () => {
      console.log("Disconnected");
      socket = null;
      setWebSocket(null);
    }
    return () => {
      if (socket) {
        socket.close();
        socket = null;
        setWebSocket(null);
      }
    }
  }, [wallet]);

  const submitMessage = (e) => {
    const data = {
      id: 0,
      chat_type: "TEXT",
      value: [msg],
      room_id: "main",
      user_id: wallet
    }
    webSocket.send(JSON.stringify(data));
  }
  return (
    <VStack marginTop={"32px"}>
      <HStack>
        <VStack alignItems={"left"}>
          <Button
            isDisabled={!isChatEnabled}
            className={`uppercase`}
            paddingTop={"4px"}
            variant={"outline"}
            colorScheme="green"
            borderRadius={"full"}
            onClick={() => setActiveStep(activeStep + 1)}
          >
            Chat
          </Button>
          <Button
            isDisabled={!isSupportEnabled}
            className={`uppercase`}
            paddingTop={"4px"}
            variant={"outline"}
            colorScheme="green"
            borderRadius={"full"}
            onClick={() => setActiveStep(activeStep + 1)}
          >
            Support
          </Button>
        </VStack>
        <Container>
          <Text color={"white"}>Escrow chat</Text>
          <Container
            width={"460px"}
            className="border-white border-[1px]"
            padding={2}
            borderRadius={6}
          >
            <Flex
              height={"400px"}
              overflowY={"scroll"}
              flexDirection={"column"}
              className=""
            >
              <Flex w="100%" justify="flex-end">
                <Flex
                  // bg="black"
                  color="white"
                  minW="100px"
                  maxW="350px"
                  my="1"
                  p="3"
                >
                  <Text>ttttttttttttttt</Text>
                </Flex>
              </Flex>

              <Flex w="100%">
                <Avatar
                  name="Computer"
                  src="https://avataaars.io/?avatarStyle=Transparent&topType=LongHairStraight&accessoriesType=Blank&hairColor=BrownDark&facialHairType=Blank&clotheType=BlazerShirt&eyeType=Default&eyebrowType=Default&mouthType=Default&skinColor=Light"
                  bg="blue.300"
                ></Avatar>
                <Flex
                  // bg="gray.100"
                  color="white"
                  minW="100px"
                  maxW="350px"
                  my="1"
                  p="3"
                >
                  <Text>abcdef</Text>
                </Flex>
              </Flex>
            </Flex>
          </Container>
          <HStack marginTop={"10px"}>
            <Input textAlign={"right"} value={msg} onChange={(e) => setMsg(e.target.value)} />
            <Button
              className={`uppercase`}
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
  )
}