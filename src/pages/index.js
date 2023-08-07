import React, { useEffect, useState, useRef } from "react";
import MainFrame from "@/layouts/Main";
import { VStack, Text, HStack, Button, Container } from "@chakra-ui/react";
import Logo from "@/assets/images/big_logo.png"
import Image from "next/image";
import { useRouter } from "next/router";

export default function Homepage() {

  const router = useRouter();
  return (
    <MainFrame showBackend={true}>
      <div className="main-content overflow-auto">
        <VStack color={"white"}>
          <Text fontSize={{ base: "4xl", lg: "3xl" }} paddingX={"4"} align={"center"}>TOTAL TRANSACTIONS</Text>
          <Text fontSize={{ base: "3xl", lg: "6xl" }} px={{ base: "8", lg: "16" }} color={"#00D54B"} className="border border-white py-2 rounded-md">$2092829.26</Text>
          <HStack spacing={10} display={{ base: "none", lg: 'flex' }}>
            <Image src={Logo} alt="Logo" className="mt-[-50px]" />
            <Text className="uppercase text-fill-stroke" fontSize="9xl">Middleman</Text>
          </HStack>
          {/* <Button className="uppercas" colorScheme="green" variant={"outline"} paddingTop={"8px"} width={60} height={14}>Track</Button> */}
          <Button className="uppercase mt-2" colorScheme="green" color={"black"} mt={"40px"} paddingTop={"8px"} width={60} height={14} onClick={() => router.push("/transaction")}>New Transaction</Button>
        </VStack>
      </div>
    </MainFrame>
  );
}
