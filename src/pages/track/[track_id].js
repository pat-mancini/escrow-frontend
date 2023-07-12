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
  ESCROW_LINK_PREFIX,
} from "@/common/constants";
import Escrow from "@/abi/Escrow.json";
import Chat from "@/components/Chat";
import { toast } from "react-toastify";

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
  const [isLoading, setIsLoading] = useState(false);
  const { activeStep, setActiveStep } = useSteps({
    index: 2,
    count: steps.length,
  });

  const onClickConfirmDeliver = async () => {
    try {
      setIsLoading(true);
      const approveConfig = await prepareWriteContract({
        address: CONTRACT_ADDR,
        abi: Escrow,
        functionName: 'confirmSigning',
        args: [track_id]
      });

      const { hash } = await writeContract(approveConfig);
      let res = await waitForTransaction({ hash });

      if (res.status == "success") {
        toast.success("Success to confirm escrow");
        setEscrowInfo((old) => {
          old[4] == ESCROW_STATUS.SIGNED_BOTH
          return old;
        });
      } else {
        toast.error("Failed to confirm escrow");
      }
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
    }
  }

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
          case ESCROW_STATUS.SIGNED_BOTH:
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
          <br />
          <Button className={`uppercase`} variant={"outline"} colorScheme="green" paddingTop={"8px"} width={60} height={14} onClick={() => router.push(ESCROW_LINK_PREFIX + track_id)}>Go To Sign Page</Button>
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
            alignItems={"baseline"}
          >
            <VStack>
              <Text
                className="border-white border-[1px] font-light p-4"
                fontSize={"13px"}
                borderRadius={"10px"}
                width={"160px"}
                color={"white"}
              >
                {steps[0].caution}
              </Text>
            </VStack>
            <VStack>
              <Text
                className="border-white border-[1px] font-light p-4"
                fontSize={"13px"}
                borderRadius={"10px"}
                width={"160px"}
                color={"white"}
              >
                {steps[1].caution}
              </Text>
              {escrowInfo[4] == ESCROW_STATUS.SIGNED_SELLER &&
                trakingStatus == TRAKING_STATUS.WALLET_IS_OWNER && (
                  <Button
                    isLoading={isLoading}
                    className={`uppercase`}
                    variant={"outline"}
                    colorScheme="green"
                    borderRadius={"full"}
                    fontSize={"14px"}
                    paddingTop={"4px"}
                    onClick={() => onClickConfirmDeliver()}
                  >
                    Confirm delivery
                  </Button>
                )}
            </VStack>
            <VStack>
              <Text
                className="border-white border-[1px] font-light p-4"
                fontSize={"13px"}
                borderRadius={"10px"}
                width={"160px"}
                color={"white"}
              >
                {steps[2].caution}
              </Text>
            </VStack>
            <VStack>
              <Text
                className="border-white border-[1px] font-light p-4"
                fontSize={"13px"}
                borderRadius={"10px"}
                width={"160px"}
                color={"white"}
              >
                {steps[3].caution}
              </Text>
            </VStack>
          </HStack>
          <Chat
            roomID={track_id}
            isSupportEnabled={trakingStatus == TRAKING_STATUS.WALLET_IS_OWNER || trakingStatus == TRAKING_STATUS.WALLET_IS_SIGNER ? true : false}
            isChatEnabled={(trakingStatus == TRAKING_STATUS.WALLET_IS_OWNER || trakingStatus == TRAKING_STATUS.WALLET_IS_SIGNER) && (escrowInfo[4] >= ESCROW_STATUS.SIGNED_SELLER) ? true : false}
            wallet={address}
          />
        </>
      );
    }
  };

  return (
    <MainFrame showBackend={false}>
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
