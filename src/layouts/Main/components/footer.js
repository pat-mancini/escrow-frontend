import { Flex, HStack, Text } from "@chakra-ui/react";
import Link from "next/link";

const Footer = () => {
  return (
    <div className="footer w-full text-white bg-transparent hidden lg:flex items-center justify-center flex-col" >
      <Flex alignItems={"center"} color={"white"} justifyContent={"center"} >
        <Text
          maxWidth={"900px"}
          paddingX={'4'}
          fontSize={'8px'}
          textAlign={"center"}
        >
          Escrow is a secure and neutral intermediary platform that holds and
          disburses funds on behalf of two parties involved in a transaction or
          service agreement, ensuring a trustworthy and transparent process.
        </Text>
      </Flex>

      <HStack justifyContent={"center"} textColor={"white"}>
        <Link href={"/terms_of_service"}>
          <Text className="underline" fontSize={"8px"}>
            Terms of service
          </Text>
        </Link>
        <Link href={"/privacy_policy"}>
          <Text className="underline" fontSize={"8px"}>
            Privacy Policy
          </Text>
        </Link>
      </HStack>
    </div>
  );
};

export default Footer;
