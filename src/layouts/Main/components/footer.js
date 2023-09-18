import { Flex, HStack, Text } from "@chakra-ui/react";
import Link from "next/link";

const Footer = () => {
  return (
    <div className="footer w-full text-white">
      <Flex alignItems={"center"} color={"white"} justifyContent={"center"}>
        <Text
          maxWidth={"700px"}
          paddingX={{ base: "14", lg: "4" }}
          fontSize={{ base: "13px", lg: "14px" }}
          textAlign={"center"}
        >
          Lorem ipsum is placeholder text commonly used in the graphic print and
          publishing industries for previewing layouts and visual mockups
        </Text>
      </Flex>

      <HStack justifyContent={"center"} textColor={'white'}>
        <Link href={"/terms_of_service"}>
          <Text className="underline" fontSize={'14px'}>Terms of service</Text>
        </Link>
        <Link href={"/privacy_policy"}>
          <Text className="underline" fontSize={'14px'}>Privacy Policy</Text>
        </Link>
      </HStack>
    </div>
  );
};

export default Footer;
