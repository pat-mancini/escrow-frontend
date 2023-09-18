import { Flex, Text } from "@chakra-ui/react";

const Footer = () => {
  return (
    <div className="footer w-full text-white">
      <Flex alignItems={"center"} color={"white"} justifyContent={"center"}>
        <Text maxWidth={"700px"} paddingX={{ base: "14", lg: "4" }} fontSize={{ base: "10", lg: "lg" }} textAlign={"center"}>Lorem ipsum is placeholder text commonly used in the graphic print and publishing industries for previewing layouts and visual mockups</Text>
      </Flex>
    </div>
  );
};

export default Footer;
