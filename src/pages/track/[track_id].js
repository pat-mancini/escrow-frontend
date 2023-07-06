import React, { useEffect, useState, useRef, useCallback } from "react";
import MainFrame from "@/layouts/Main";
import { useRouter } from "next/router";
import { useAccount } from "wagmi";
import {
  writeContract,
  waitForTransaction,
  prepareWriteContract,
  getPublicClient,
} from "wagmi/actions";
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
import { FaCheckCircle, FaCheck } from "react-icons/fa";
import {
  CONTRACT_ADDR,
  TOKEN_ADDR,
  TOKEN_DECIMAL,
  CHAIN_ID,
  TRAKING_STATUS,
  ESCROW_STATUS,
} from "@/common/constants";
import Escrow from "@/abi/Escrow.json";

const steps = [
  {
    caption: "ESCROW CREATED",
    caution:
      "Do not share your trnasaction ID with anyone but the party you are doing a transaction with.",
  },
  {
    caption: "CONTRACT SIGNED",
    caution:
      "Do not share your trnasaction ID with anyone but the party you are doing a transaction with.",
  },
  {
    caption: "SERVICE DELIVERED",
    caution:
      "Do not share your trnasaction ID with anyone but the party you are doing a transaction with.",
  },
  {
    caption: "FUNDS RELEASED",
    caution:
      "Do not share your trnasaction ID with anyone but the party you are doing a transaction with.",
  },
];
export default function TrackingPage() {
  const router = useRouter();
  const { track_id } = router.query;
  const { address, status } = useAccount();
  const [trakingStatus, setTrakingStatus] = useState(
    TRAKING_STATUS.WALLET_NOT_CONNECTED
  );
  const [escrowInfo, setEscrowInfo] = useState(undefined);

  console.log("status=", status);
  const { activeStep, setActiveStep } = useSteps({
    index: 2,
    count: steps.length,
  });

  const getEscrowInfo = useCallback(async (id) => {
    const { readContract } = getPublicClient({ chainId: CHAIN_ID });
    try {
      const data = await readContract({
        address: CONTRACT_ADDR,
        abi: Escrow,
        functionName: "escrowTransactions",
        args: [id],
      });
      console.log(data);
      setEscrowInfo(data);
    } catch (e) {
      console.log("error:", e);
    } finally {
    }
  }, []);

  useEffect(() => {
    if (track_id != undefined && track_id != null) {
      getEscrowInfo(track_id);
    }
  }, [track_id, getEscrowInfo]);

  useEffect(() => {
    if (status == "connected") {
      if (escrowInfo != undefined) {
        switch (escrowInfo[4]) {
          case ESCROW_STATUS.CREATED:
            setActiveStep(1);
            break;
          case ESCROW_STATUS.SIGNED_SELLER:
            setActiveStep(2);
            break;
          default:
            setActiveStep(0);
        }
        if (address == escrowInfo[0]) {
          setTrakingStatus(TRAKING_STATUS.WALLET_IS_OWNER);
        } else if (address == escrowInfo[1]) {
          setTrakingStatus(TRAKING_STATUS.WALLET_IS_SIGNER);
        } else {
          setTrakingStatus(TRAKING_STATUS.WALLET_IS_NOT_SIGNER_OR_OWNER);
        }
      } else {
        setTrakingStatus(TRAKING_STATUS.NOT_RECEIVE_ESCROW_DATA);
      }
    } else {
      setTrakingStatus(TRAKING_STATUS.WALLET_NOT_CONNECTED);
    }
  }, [status, address, escrowInfo, setActiveStep]);

  const contents = (tStatus) => {
    if (tStatus == TRAKING_STATUS.WALLET_NOT_CONNECTED) {
      return (
        <Container color={"white"} paddingTop={20} fontSize={52}>
          Please connect the wallet
        </Container>
      );
    } else if (tStatus == TRAKING_STATUS.WALLET_IS_NOT_SIGNER_OR_OWNER) {
      return (
        <Container color={"white"} paddingTop={20} fontSize={52}>
          You are neither the signer nor the owner
        </Container>
      );
    } else if (tStatus == TRAKING_STATUS.NOT_RECEIVE_ESCROW_DATA) {
      return (
        <Container color={"white"} paddingTop={20} fontSize={52}>
          Not receive escrow data yet
        </Container>
      );
    } else {
      return (
        <>
          <HStack
            width={"full"}
            className="flex justify-between"
            marginTop={"40px"}
          >
            {steps.map((step, index) => (
              <Text
                key={index}
                color={`${activeStep <= index ? "white" : "#00D54B"}}`}
              >
                {step.caption}
              </Text>
            ))}
          </HStack>
          <Stack marginLeft={"58px"} marginRight={"58px"}>
            <Stepper
              className="w-full"
              gap={"0"}
              colorScheme="green"
              index={activeStep}
            >
              {steps.map((step, index) => (
                <Step key={index} gap={"0"}>
                  <StepIndicator>
                    <StepStatus
                      complete={<FaCheckCircle />}
                      incomplete={<FaCheck />}
                      active={<FaCheck />}
                    />
                  </StepIndicator>
                  <StepSeparator
                    _horizontal={{ ml: "0" }}
                    className="!bg-[#00D54B]"
                  />
                </Step>
              ))}
            </Stepper>
          </Stack>
          <HStack
            width={"full"}
            className="flex justify-between"
            marginTop={"20px"}
          >
            {steps.map((step, index) => (
              <VStack key={index} alignItems={"baseline"}>
                <Text
                  className="border-white border-[1px] font-light p-4"
                  fontSize={"13px"}
                  borderRadius={"10px"}
                  width={"160px"}
                  color={"white"}
                >
                  {step.caution}
                </Text>
                {index == 1 &&
                  escrowInfo[4] == ESCROW_STATUS.SIGNED_SELLER &&
                  trakingStatus == TRAKING_STATUS.WALLET_IS_OWNER && (
                    <Button
                      className={`uppercase`}
                      variant={"outline"}
                      colorScheme="green"
                      borderRadius={"full"}
                      fontSize={"14px"}
                      paddingTop={"4px"}
                    >
                      Confirm delivery
                    </Button>
                  )}
              </VStack>
            ))}
          </HStack>
          <VStack marginTop={"32px"}>
            <HStack>
              <VStack alignItems={"left"}>
                <Button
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
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((val, index) => (
                      <div key={index}>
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
                      </div>
                    ))}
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
        </>
      );
    }
  };

  return (
    <MainFrame>
      <div className="main-content pt-[40px] overflow-auto">
        <Container maxWidth={"1000px"}>
          <VStack alignItems={"left"}>
            <VStack alignItems={"left"}>
              <HStack>
                <Text className="uppercase" color={"white"}>
                  Transaction &nbsp;&nbsp;#
                </Text>
                <Text color={"#00D54B"}>{track_id}</Text>
              </HStack>
            </VStack>
          </VStack>
          {contents(trakingStatus)}
        </Container>
      </div>
    </MainFrame>
  );
}
