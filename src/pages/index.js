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

export default function Homepage() {
  const { address, isConnected } = useAccount();
  const router = useRouter();
  return (
    <MainFrame showBackend={true}>
      <div className="main-content overflow-auto">
        <VStack color={"white"}>
          <Text
            className="font-heavy"
            fontSize={{ base: "18px" }}
            paddingX={"4"}
            align={"center"}
          >
            TOTAL TRANSACTIONS
          </Text>
          <Text
            className="border border-white py-2 rounded-md font-united-kingdom-regular"
            borderRadius={"10px"}
            fontSize={{ base: "3xl", lg: "83px" }}
            px={{ base: "2", lg: "8" }}
            color={"#EB00FF"}
            marginBottom={"32px"}
          >
            <span className="font-heavy">$</span> &nbsp;
            {numberWithCommas(2092829.26)}{" "}
          </Text>
          <HStack spacing={10} display={{ base: "none", lg: "flex" }}>
            <Image src={Logo} alt="Logo" className="w-[150px]" />
            <Text
              className="font-united-kingdom-regular uppercase"
              fontSize="87px"
            >
              Escrow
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
        <Tooltip
          hasArrow
          label={<Text textColor={'black'} paddingLeft={'12px'} paddingY={'8px'}>Hey have any questions? our reps are here 24<span className="font-light">/</span>7</Text>}
          placement="left-start"
          className="font-united-kingdom-regular w-[240px]"
          bgColor={'white'}          
        >
          <IconButton
            _hover={{
              boxShadow: "0px 0px 26px 10px rgba(0, 213, 75, 0.8)",
            }}
            className="!bg-[#EB00FF] right-[5%] bottom-[5%] !w-[60px] !h-[60px]"
            position={"absolute"}
            icon={
              <BsChatRightText color="white" size={35} className="mt-[8px]" />
            }
            marginLeft={"2px"}
            fontSize={20}
            borderRadius={"full"}
          />
        </Tooltip>
      </div>
    </MainFrame>
  );
}
