import React, { useEffect, useState, useRef, useCallback } from "react";
import MainFrame from "@/layouts/Main";
import { useRouter } from "next/router";
import { Avatar, Box, Button, Container, Flex, HStack, Input, Progress, Stack, Step, StepIndicator, StepSeparator, StepStatus, StepTitle, Stepper, Text, VStack, useSteps } from "@chakra-ui/react";
import { FaCheckCircle, FaCheck } from "react-icons/fa";

const steps = [
  { caption: "ESCROW CREATED" },
  { caption: "CONTRACT SIGNED" },
  { caption: "SERVICE DELIVERED" },
  { caption: "FUNDS RELEASED" },
];
export default function TrackingPage() {
  const router = useRouter();
  const { track_id } = router.query;
  const { activeStep, setActiveStep } = useSteps({
    index: 2,
    count: steps.length
  });

  return (
    <MainFrame>
      <div className="main-content pt-[40px]">
        <Container maxWidth={"1000px"}>
          <VStack alignItems={"left"}>
            <VStack alignItems={"left"}>
              <HStack>
                <Text className="uppercase" color={"white"}>Transaction &nbsp;&nbsp;#</Text>
                <Text color={"#00D54B"}>AWEFAWE235334</Text>
              </HStack>
            </VStack>
            <HStack width={"full"} className="flex justify-between" marginTop={"40px"}>
              {steps.map((step, index) => (
                <Text key={index} color={`${activeStep <= index ? "white" : "#00D54B"}}`}>{step.caption}</Text>
              ))}
            </HStack>
            <Stack marginLeft={"48px"} marginRight={"48px"}>
              <Stepper className="w-full" gap={'0'} colorScheme="green" index={activeStep}>
                {steps.map((step, index) => (
                  <Step key={index} gap={'0'}>
                    <StepIndicator>
                      <StepStatus
                        complete={<FaCheckCircle />}
                        incomplete={<FaCheck />}
                        active={<FaCheck />}
                      />
                    </StepIndicator>
                    <StepSeparator _horizontal={{ ml: '0' }} className="!bg-[#00D54B]" />
                  </Step>
                ))}
              </Stepper>
            </Stack>

            <VStack marginTop={"32px"}>
              <HStack>
                <VStack alignItems={"left"}>
                  <Button className={`uppercase`} variant={"outline"} colorScheme="green" onClick={() => setActiveStep(activeStep + 1)}>Chat</Button>
                  <Button className={`uppercase`} variant={"outline"} colorScheme="green" onClick={() => setActiveStep(activeStep + 1)}>Support</Button>
                </VStack>
                <Container>
                  <Text color={"white"}>Escrow chat</Text>
                  <Container className="border-white border-[1px]" padding={2} borderRadius={6}>
                    <Flex height={"400px"} overflowY={"scroll"} flexDirection={"column"} className="">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((val, index) => (
                        <>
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
                        </>
                      ))}

                    </Flex>
                  </Container>
                  <HStack marginTop={"10px"}>
                    <Input textAlign={"right"} />
                    <Button className={`uppercase`} variant={"outline"} colorScheme="green" onClick={() => setActiveStep(activeStep + 1)}>Send</Button>
                  </HStack>
                </Container>
              </HStack>
            </VStack>
          </VStack>
        </Container>
      </div>
    </MainFrame>
  )
}