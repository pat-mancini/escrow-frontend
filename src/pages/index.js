import React, { useEffect, useState, useRef } from "react";
import MainFrame from "@/layouts/Main";
import {
  VStack,
  Text,
  HStack,
  Button,
  Container,
  IconButton,
  Tooltip,
} from "@chakra-ui/react";
import Logo from "@/assets/images/big_logo.png";
import Image from "next/image";
import { useRouter } from "next/router";
import { useAccount } from "wagmi";
import { numberWithCommas } from "@/common/utils";
import { BsChatRightText } from "react-icons/bs";
import ChatPopView from "@/components/ChatPopView";

export default function Homepage() {
  const { address, isConnected } = useAccount();
  const router = useRouter();
  return (
    <MainFrame showBackground={true}>
      <div className="main-content dash-board overflow-auto">
        <VStack color={"white"} mt={"50px"}>
          <Text
            className="font-heavy"
            fontSize={{ base: "16px" }}
            paddingX={"4"}
            align={"center"}
          >
            TOTAL TRANSACTIONS
          </Text>
          <Text
            className="border border-white py-2 rounded-md font-united-kingdom-regular"
            borderRadius={"10px"}
            fontSize={{ base: "30px", lg: "60px" }}
            px={{ base: "2", lg: "8" }}
            color={"#EB00FF"}
            marginBottom={"32px"}
            backgroundColor={'#0005'}
          >
            <span className="font-heavy">$</span> &nbsp;
            {numberWithCommas(2092829.26)}{" "}
          </Text>
          <HStack spacing={10} display={{ base: "none", lg: "flex" }}>
            <Image src={Logo} alt="Logo" className="w-[100px]" />
            <Text
              className="font-united-kingdom-regular uppercase"
              fontSize="65px"
            >
              Escrow
            </Text>
          </HStack>

          <Button
            className="uppercase font-united-kingdom-regular "
            colorScheme="green"
            borderRadius={"10px"}
            variant={"outline"}
            paddingTop={"8px"}
            width={60}
            height={12}
            backgroundColor={'#0005'}
            onClick={() => router.push("/transaction")}
          >
            New Transaction
          </Button>
          <Button
            className="uppercase mt-2 font-united-kingdom-regular"
            isDisabled={!isConnected}
            colorScheme="green"
            borderRadius={"10px"}
            variant={"outline"}
            mt={"40px"}
            paddingTop={"8px"}
            backgroundColor={'#0005'}
            width={60}
            height={12}
            onClick={() => router.push("/escrows")}
          >
            Track
          </Button>
        </VStack>

        {/* <ChatPopView/>       */}
      </div>
    </MainFrame>
  );
}
