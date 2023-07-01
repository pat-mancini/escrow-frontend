import React, { useCallback, useEffect, useState } from "react";
import { Button, Flex, HStack, IconButton, Spacer, Text } from "@chakra-ui/react";
import { FaTwitter, FaTelegram } from "react-icons/fa";
import Logo from "@/assets/images/logo.png"
import Image from "next/image";

const Header = () => {
  return (
    <div className="header w-full">
      <Flex className="container mx-auto uppercase" color="white" paddingY={10} fontSize="2xl">
        <HStack paddingRight={12}>
          <Image src={Logo} alt="Logo" className="mt-[-10px]" />
          <Text className="cursor-pointer" >Middleman</Text>
        </HStack>
        <HStack spacing={12}>
          <Text className="cursor-pointer hover:text-[#00D54B] hover:underline">Home</Text>
          <Text className="cursor-pointer hover:text-[#00D54B] hover:underline">FAQ</Text>
          <Text className="cursor-pointer hover:text-[#00D54B] hover:underline">Support</Text>
        </HStack>
        <Spacer />

        <HStack spacing={6}>
          <IconButton aria-label="Telegram" icon={<FaTelegram />} fontSize={30} colorScheme="whiteAlpha" backgroundColor="transparent" />
          <IconButton aria-label="Twitter" icon={<FaTwitter />} fontSize={30} colorScheme="whiteAlpha" backgroundColor="transparent" />
          <Button className={`uppercase`} variant={"outline"} colorScheme="green" paddingTop={"8px"} width={60} height={12}>Connect</Button>
        </HStack>
      </Flex>
    </div>
  );
};

export default Header;
