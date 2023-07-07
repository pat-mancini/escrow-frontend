import {
  Avatar,
  Box,
  Button,
  Container,
  Flex,
  HStack,
  Input,
  Progress,
  Stack,
  Step,
  StepIndicator,
  StepSeparator,
  StepStatus,
  StepTitle,
  Stepper,
  Text,
  VStack,
  useSteps,
} from "@chakra-ui/react";


export default function Chat({ isChatEnabled, isSupportEnabled }) {
  return (
    <VStack marginTop={"32px"}>
      <HStack>
        <VStack alignItems={"left"}>
          <Button
            isDisabled={!isChatEnabled}
            className={`uppercase`}
            paddingTop={"4px"}
            variant={"outline"}
            colorScheme="green"
            borderRadius={"full"}
            onClick={() => setActiveStep(activeStep + 1)}
          >
            Chat
          </Button>
          <Button
            isDisabled={!isSupportEnabled}
            className={`uppercase`}
            paddingTop={"4px"}
            variant={"outline"}
            colorScheme="green"
            borderRadius={"full"}
            onClick={() => setActiveStep(activeStep + 1)}
          >
            Support
          </Button>
        </VStack>
        <Container>
          <Text color={"white"}>Escrow chat</Text>
          <Container
            width={"460px"}
            className="border-white border-[1px]"
            padding={2}
            borderRadius={6}
          >
            <Flex
              height={"400px"}
              overflowY={"scroll"}
              flexDirection={"column"}
              className=""
            >
              <Flex w="100%" justify="flex-end">
                <Flex
                  // bg="black"
                  color="white"
                  minW="100px"
                  maxW="350px"
                  my="1"
                  p="3"
                >
                  <Text>ttttttttttttttt</Text>
                </Flex>
              </Flex>

              <Flex w="100%">
                <Avatar
                  name="Computer"
                  src="https://avataaars.io/?avatarStyle=Transparent&topType=LongHairStraight&accessoriesType=Blank&hairColor=BrownDark&facialHairType=Blank&clotheType=BlazerShirt&eyeType=Default&eyebrowType=Default&mouthType=Default&skinColor=Light"
                  bg="blue.300"
                ></Avatar>
                <Flex
                  // bg="gray.100"
                  color="white"
                  minW="100px"
                  maxW="350px"
                  my="1"
                  p="3"
                >
                  <Text>abcdef</Text>
                </Flex>
              </Flex>
            </Flex>
          </Container>
          <HStack marginTop={"10px"}>
            <Input textAlign={"right"} />
            <Button
              className={`uppercase`}
              variant={"outline"}
              colorScheme="green"
              onClick={() => setActiveStep(activeStep + 1)}
            >
              Send
            </Button>
          </HStack>
        </Container>
      </HStack>
    </VStack>
  )
}