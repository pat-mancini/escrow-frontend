import React, { useEffect, useState, useRef } from "react";
import MainFrame from "@/layouts/Main";
import { VStack, Text, HStack, Button, Container } from "@chakra-ui/react";
import Logo from "@/assets/images/big_logo.png";
import Image from "next/image";
import { useRouter } from "next/router";
import { useAccount } from "wagmi";
import { numberWithCommas } from "@/common/utils";

export default function Homepage() {
  const { address, isConnected } = useAccount();
  const router = useRouter();
  return (
    <MainFrame showBackend={true}>
      <div className="main-content overflow-auto">
        <VStack color={"white"}>
          <Text
            className="font-heavy"
            fontSize={{ base: "4xl" }}
            paddingX={"4"}
            align={"center"}
          >
            TOTAL TRANSACTIONS
          </Text>
          <Text
            className="border border-white py-2 rounded-md font-heavy"
            borderRadius={"10px"}
            fontSize={{ base: "3xl", lg: "4xl" }}
            px={{ base: "2", lg: "8" }}
            color={"#00D54B"}
          >
            $ {numberWithCommas(2092829.26)}{" "}
          </Text>
          <HStack spacing={10} display={{ base: "none", lg: "flex" }}>
            <Image src={Logo} alt="Logo" className="mt-[-50px]" />
            <Text
              className="font-heavy uppercase text-fill-stroke"
              fontSize="9xl"
            >
              Middleman
            </Text>
          </HStack>
          <Button
            className="uppercase"
            isDisabled={!isConnected}
            colorScheme="green"
            borderRadius={"10px"}
            variant={"outline"}
            mt={"40px"}
            paddingTop={"8px"}
            width={60}
            height={14}
            onClick={() => router.push("/escrows")}
          >
            Track
          </Button>
          <Button
            className="uppercase mt-2"
            colorScheme="green"
            borderRadius={"10px"}
            variant={"outline"}
            paddingTop={"8px"}
            width={60}
            height={14}
            onClick={() => router.push("/transaction")}
          >
            New Transaction
          </Button>
        </VStack>
      </div>
    </MainFrame>
  );
}
