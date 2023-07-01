import React, { useEffect, useState, useRef } from "react";
import MainFrame from "@/layouts/Main";
import { VStack, Text, HStack, Button, Container, Textarea, Input, InputGroup, InputLeftElement } from "@chakra-ui/react";
import { FaCopy } from "react-icons/fa";


export default function Transaction() {

  const [roleType, setRoletype] = useState(0);

  return (
    <MainFrame>
      <div className="main-content pt-[40px]">
        <Container maxWidth={"530px"}>
          <VStack color={"white"} spacing={"24px"} alignItems={"left"}>
            <VStack alignItems={"left"}>
              <Text className="uppercase" fontSize={"2xl"}>Role</Text>
              <HStack justifyContent={"space-between"}>
                <Button className={`uppercase ${roleType == 1 ? "!bg-[#00D54B]" : ""}`} variant={"outline"} colorScheme="green" paddingTop={"8px"} width={60} height={14} onClick={() => setRoletype(1)}>Payee</Button>
                <Button className={`uppercase ${roleType == 2 ? "!bg-[#00D54B]" : ""}`} variant={"outline"} colorScheme="green" paddingTop={"8px"} width={60} height={14} onClick={() => setRoletype(2)}>Provider</Button>
              </HStack>
            </VStack>

            <VStack alignItems={"left"}>
              <Text className="uppercase" fontSize={"2xl"}>Escrow Description</Text>
              <Textarea resize={"none"} size={"lg"} minHeight={40} placeholder="Description...">

              </Textarea>
            </VStack>

            <VStack alignItems={"left"}>
              <Text className="uppercase" fontSize={"2xl"}>Amount(USDC ERC20)</Text>
              <InputGroup>
                <InputLeftElement className="rounded-tl-md rounded-bl-md" pointerEvents='none' backgroundColor={"gray.500"} fontSize='1.2em'>$</InputLeftElement>
                <Input backgroundColor={"#00D54B"} borderColor={"#00D54B"} color={"black"} textAlign={"right"} prefix="$" />
              </InputGroup>
            </VStack>


            <VStack alignItems={"left"}>
              <Text className="uppercase" fontSize={"2xl"}>Transaction id</Text>
              
              <InputGroup>
                <InputLeftElement fontSize='1.2em'><FaCopy className="cursor-pointer" color="white"/></InputLeftElement>
                <Input textAlign={"right"} readOnly/>
              </InputGroup>
            </VStack>

            <VStack>
            <Button className={`uppercase`} variant={"outline"} colorScheme="green" paddingTop={"8px"} width={60} height={14} onClick={() => setRoletype(1)}>Generate id</Button>
            </VStack>
          </VStack>
        </Container>
      </div>
    </MainFrame>
  );
}
