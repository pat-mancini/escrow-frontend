import React, { useEffect, useState, useRef } from "react";
import MainFrame from "@/layouts/Main";
import { VStack, Text, HStack, Button, Container } from "@chakra-ui/react";
import Logo from "@/assets/images/big_logo.png"
import Image from "next/image";
import { useRouter } from "next/router";

export default function Escrows() {

    const router = useRouter();
    return (
        <MainFrame>
            <div className="main-content overflow-auto">
                <VStack color={"white"}>
                    <Text fontSize={"3xl"}>TOTAL TRANSACTIONS</Text>
                    <Text fontSize={"6xl"} color={"#00D54B"} className="border border-white px-20 py-2 rounded-md">$2092829.26</Text>
                    <HStack spacing={10}>
                        <Image src={Logo} alt="Logo" className="mt-[-50px]" />
                        <Text className="uppercase text-fill-stroke" fontSize="9xl">Middleman</Text>
                    </HStack>
                    <Button className="uppercas" colorScheme="green" variant={"outline"} paddingTop={"8px"} width={60} height={14}>Track</Button>
                    <Button className="uppercase mt-2" colorScheme="green" color={"black"} paddingTop={"8px"} width={60} height={14} onClick={() => router.push("/transaction")}>New Transaction</Button>
                </VStack>
            </div>
        </MainFrame>
    );
}
