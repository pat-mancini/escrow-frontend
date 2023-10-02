import React, { useEffect, useState, useRef, useCallback } from "react";
import MainFrame from "@/layouts/Main";
import { useRouter } from "next/router";
import { useAccount } from "wagmi";
import { FaArrowUp, FaCopy } from "react-icons/fa";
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
  ESCROW_TYPE,
  ESCROW_TRACK_PREFIX,
  ETHERSCAN_PRIFIX,
} from "@/common/constants";
import { FaEthereum } from "react-icons/fa";
import Escrow from "@/abi/Escrow.json";
import Chat from "@/components/Chat";
import { toast } from "react-toastify";
import PopView from "@/components/PopView";
import { escrowById, updateEscrow } from "@/api";
import { storeToClipBoard } from "@/common/utils";
import ChatWithSendBird from "@/components/ChatWithSendBird";

const steps = [
  {
    caption: "ESCROW CREATED",
    caution:
      "Your escrow has been created, please move to the next step and share your transaction link so both parties can sign the contract.",
  },
  {
    caption: "CONTRACT SIGNED",
    caution:
      "One contract has been signed by both parties, all communication must be carried here to avoid loss of funds.",
  },
  {
    caption: "SERVICE DELIVERED",
    caution:
      "Contract has been signed, now it's time to fulfill the agreed-upon service or deliver the goods as per the terms. Keep everyone updated on the progress.",
  },
  {
    caption: "FUNDS RELEASED",
    caution:
      "Congratulations! Your service has been delivered, and the contract conditions have been met. Now, the funds held in escrow can be released to the appropriate parties.",
  },
];
export default function TrackingPage() {
  const router = useRouter();
  const { track_id } = router.query;
  const { address, status } = useAccount();
  const refreshTimer = useRef();
  const isWorking = useRef();
  const [trakingStatus, setTrakingStatus] = useState(
    TRAKING_STATUS.WALLET_NOT_CONNECTED
  );
  const [escrowInfo, setEscrowInfo] = useState(undefined);
  const [etherscanURL, setEtherscanURL] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [walletInfo, setWalletInfo] = useState({ creator: "", signer: "" });
  const { activeStep, setActiveStep } = useSteps({
    index: 2,
    count: steps.length,
  });

  const scrollRef = useRef(null);
  const copyToClipBoard = (info) => {
    storeToClipBoard(info);
    toast.info("Copy to clipboard", {
      position: "bottom-center",
      autoClose: 100,
      hideProgressBar: true,
      draggable: false,
      theme: "dark",
    });
  };

  const onClickSignerConfirmFinalise = async () => {
    try {
      setIsLoading(true);

      let res = await updateEscrow(track_id, {
        status: ESCROW_STATUS.SIGNER_DELIVERED,
      });
      if (res.status == 200) {
        toast.success("Success to confirm escrow");
        setEscrowInfo((old) => {
          old[4] = ESCROW_STATUS.SIGNER_DELIVERED;
          return [...old];
        });
      } else {
        toast.error("Failed to confirm escrow");
      }
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
    }
  };

  const onClickConfirmDeliver = async () => {
    try {
      setIsLoading(true);
      const config = await prepareWriteContract({
        address: CONTRACT_ADDR,
        abi: Escrow,
        functionName: "confirmSigning",
        args: [track_id],
      });

      const { hash } = await writeContract(config);
      let res = await waitForTransaction({ hash });

      if (res.status == "success") {
        toast.success("Success to confirm escrow");
        setEscrowInfo((old) => {
          old[4] = ESCROW_STATUS.SIGNED_BOTH;
          return [...old];
        });
      } else {
        toast.error("Failed to confirm escrow");
      }
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
    }
  };

  const onClickConfirmFinalise = async () => {
    try {
      setIsLoading(true);
      const config = await prepareWriteContract({
        address: CONTRACT_ADDR,
        abi: Escrow,
        functionName: "confirmDelivery",
        args: [track_id],
      });

      const { hash } = await writeContract(config);
      let res = await waitForTransaction({ hash });
      if (res.status == "success") {
        await updateEscrow(track_id, { status: ESCROW_STATUS.DELIVERED });
        toast.success("Success to deliver");
        setEscrowInfo((old) => {
          old[4] = ESCROW_STATUS.DELIVERED;
          return [...old];
        });
      } else {
        toast.error("Failed to confirm escrow");
      }
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
    }
  };

  const onClickReleaseFunds = async () => {
    try {
      setIsLoading(true);
      const config = await prepareWriteContract({
        address: CONTRACT_ADDR,
        abi: Escrow,
        functionName: "releaseFunds",
        args: [track_id],
      });

      const { hash } = await writeContract(config);
      let res = await waitForTransaction({ hash });
      if (res.status == "success") {
        await updateEscrow(track_id, {
          status: ESCROW_STATUS.RELEASED,
          hash: hash,
        });
        toast.success("Success to Release");
        setEscrowInfo((old) => {
          old[4] = ESCROW_STATUS.RELEASED;
          return [...old];
        });
      } else {
        toast.error("Failed to confirm escrow");
      }
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
    }
  };

  const onOpenEtherscan = () => {
    window.open(ETHERSCAN_PRIFIX + etherscanURL, "_blank");
  };
  const getEscrowInfo = useCallback(async (id) => {
    const { readContract } = getPublicClient({ chainId: CHAIN_ID });
    try {
      const data = await readContract({
        address: CONTRACT_ADDR,
        abi: Escrow,
        functionName: "escrowTransactions",
        args: [id],
      });
      console.log(data, "data");
      const dbData = await escrowById(id);
      if (dbData.status == 200) {
        console.log("data", dbData);
        if (dbData.data.status == ESCROW_STATUS.SIGNER_DELIVERED) {
          data[4] = Number(dbData.data.status);
        } else if ((dbData.data.status = ESCROW_STATUS.RELEASED)) {
          console.log("db data", dbData);
          setEtherscanURL(dbData.data.contract_hash);
        }
        setWalletInfo({
          creator: dbData.data.escrow_creator,
          signer: dbData.data.escrow_signer,
        });
      }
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

  // useEffect(() => {
  //   if (refreshTimer.current == undefined) {
  //     refreshTimer.current = setInterval(() => {
  //       if (track_id != undefined && track_id != null) {
  //         console.log('called');
  //         getEscrowInfo(track_id);
  //       }
  //     }, 5000);
  //   }

  //   return () => {
  //     clearInterval(refreshTimer.current);
  //     refreshTimer.current = undefined;
  //   }
  // }, []);

  useEffect(() => {
    if (status == "connected") {
      if (escrowInfo != undefined) {
        switch (escrowInfo[4]) {
          case ESCROW_STATUS.CREATED:
            setActiveStep(1);
            if (scrollRef.current != null) scrollRef.current.scrollLeft = 0;
            break;
          case ESCROW_STATUS.CONNECTOR_SIGNED:
          case ESCROW_STATUS.SIGNED_BOTH:
            setActiveStep(2);
            if (scrollRef.current != null) scrollRef.current.scrollLeft = 340;

            break;
          case ESCROW_STATUS.SIGNER_DELIVERED:
          case ESCROW_STATUS.DELIVERED:
            setActiveStep(3);
            if (scrollRef.current != null) scrollRef.current.scrollLeft = 670;
            break;
          case ESCROW_STATUS.RELEASED:
            setActiveStep(4);
            if (scrollRef.current != null) scrollRef.current.scrollLeft = 1000;
            break;
          default:
            setActiveStep(0);
            scrollRef.current.scrollLeft = 0;
        }

        if (escrowInfo[5] == ESCROW_TYPE.BUY) {
          if (address == escrowInfo[0]) {
            //buyer is onwer
            setTrakingStatus(TRAKING_STATUS.WALLET_IS_OWNER);
          } else if (address == escrowInfo[1]) {
            //seller is owner
            setTrakingStatus(TRAKING_STATUS.WALLET_IS_SIGNER);
          } else {
            setTrakingStatus(TRAKING_STATUS.WALLET_IS_NOT_SIGNER_OR_OWNER);
          }
        } else if (escrowInfo[5] == ESCROW_TYPE.SELL) {
          if (address == escrowInfo[0]) {
            //buyer is signer
            setTrakingStatus(TRAKING_STATUS.WALLET_IS_SIGNER);
          } else if (address == escrowInfo[1]) {
            //seller is owner
            setTrakingStatus(TRAKING_STATUS.WALLET_IS_OWNER);
          } else {
            setTrakingStatus(TRAKING_STATUS.WALLET_IS_NOT_SIGNER_OR_OWNER);
          }
        }
      } else {
        setTrakingStatus(TRAKING_STATUS.NOT_RECEIVE_ESCROW_DATA);
      }
    } else {
      setTrakingStatus(TRAKING_STATUS.WALLET_NOT_CONNECTED);
    }
  }, [status, address, escrowInfo, setActiveStep]);

  const finalizeText = () => {
    //escrowInfo[4] can't get ESCROW_STATUS.SIGNER_DELIVERED from blockchain side, so set information on frontend side by getting data from db
    if (
      (escrowInfo[5] == ESCROW_TYPE.BUY &&
        trakingStatus == TRAKING_STATUS.WALLET_IS_SIGNER &&
        escrowInfo[4] == ESCROW_STATUS.SIGNER_DELIVERED) ||
      (escrowInfo[5] == ESCROW_TYPE.SELL &&
        trakingStatus == TRAKING_STATUS.WALLET_IS_OWNER &&
        escrowInfo[4] == ESCROW_STATUS.SIGNER_DELIVERED)
    ) {
      return "Confirmed on your side";
    } else {
      return "Finalize contract";
    }
  };

  const showReleaseButton = () => {
    if (escrowInfo[4] == ESCROW_STATUS.DELIVERED) {
      if (
        (escrowInfo[5] == ESCROW_TYPE.BUY &&
          trakingStatus == TRAKING_STATUS.WALLET_IS_OWNER) ||
        (escrowInfo[5] == ESCROW_TYPE.SELL &&
          trakingStatus == TRAKING_STATUS.WALLET_IS_SIGNER)
      ) {
        return (
          <>
            <HStack className="relative mt-[12px]">
              <Button
                isLoading={isLoading}
                className={`uppercase`}
                variant={"outline"}
                colorScheme="green"
                borderRadius={"full"}
                fontSize={"12px"}
                paddingTop={"4px"}
                onClick={() => onClickReleaseFunds()}
              >
                Release funds
              </Button>
            </HStack>
          </>
        );
      }
    } else if (escrowInfo[4] == ESCROW_STATUS.RELEASED) {
      return (
        <>
          <HStack className="relative mt-[12px]">
            <Button
              className={`uppercase hover:text-black`}
              variant={"outline"}
              colorScheme="green"
              borderRadius={"full"}
              fontSize={"12px"}
              paddingTop={"4px"}
              onClick={() => onOpenEtherscan()}
              leftIcon={<FaEthereum fontSize={20} />}
              rightIcon={<FaArrowUp className="rotate-45" />}
            >
              Etherscan
            </Button>
          </HStack>
        </>
      );
    }
  };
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
          <Button
            className={`uppercase`}
            variant={"outline"}
            colorScheme="green"
            width={60}
            height={14}
            onClick={() => router.push(ESCROW_LINK_PREFIX + track_id)}
          >
            Go To Sign Page
          </Button>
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
          <Box
            className="w-full overflow-x-auto overflow-y-hidden mb-[24px] hide-scroll-bar"
            ref={scrollRef}
          >
            <Box className="w-max-[1200px] sm:w-max-[968px] min-w-[1200px] sm:min-w-[968px] ml-[80px] mr-[60px] sm:mx-0">
              <HStack
                width={"full"}
                className="flex justify-between"
                marginTop={"40px"}
              >
                {steps.map((step, index) => (
                  <Text
                    className={`font-united-kingdom-regular step-title-${index}`}
                    key={index}
                    color={`${activeStep <= index ? "white" : "#EB00FF"}}`}
                    textAlign={'center'}
                  >
                    {step.caption}
                  </Text>
                ))}
              </HStack>
              <Stack marginLeft={"82px"} marginRight={"82px"}>
                <Stepper
                  className="w-full"
                  gap={"0"}
                  colorScheme="green"
                  index={activeStep}
                >
                  {steps.map((step, index) => (
                    <Step key={index} className={`step-${index}`} gap={"0"}>
                      <StepIndicator className="bg-black">
                        <StepStatus
                          complete={<FaCheckCircle />}
                          incomplete={<FaCheck />}
                          active={<FaCheck />}
                        />
                      </StepIndicator>
                      <StepSeparator
                        _horizontal={{ ml: "0" }}
                        className="!bg-[#EB00FF]"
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
                    className="border-white border-[1px] font-light p-4 text-center"
                    fontSize={"13px"}
                    borderRadius={"10px"}
                    width={"200px"}
                    height={"210px"}
                    color={"white"}
                  >
                    {steps[0].caution}
                  </Text>
                  {escrowInfo[4] == ESCROW_STATUS.CREATED &&
                    trakingStatus == TRAKING_STATUS.WALLET_IS_OWNER && (
                      <Text
                        className="uppercase"
                        color={"#EB00FF"}
                        fontSize={"12px"}
                      >
                        SIGNEES 1/2{" "}
                      </Text>
                    )}
                </VStack>
                <VStack>
                  <Text
                    className="border-white border-[1px] font-light p-4 text-center"
                    fontSize={"13px"}
                    borderRadius={"10px"}
                    width={"200px"}
                    height={"210px"}
                    color={"white"}
                  >
                    {steps[1].caution}
                    <br />
                    <span className="text-[#EB00FF] font-bold">
                      REFRESH PAGE IF STATE HAS NOT UPDATED
                    </span>
                  </Text>
                  {escrowInfo[4] == ESCROW_STATUS.CONNECTOR_SIGNED &&
                    trakingStatus == TRAKING_STATUS.WALLET_IS_OWNER && (
                      <>
                        <HStack className="relative mt-[12px]">
                          <Button
                            isLoading={isLoading}
                            className={`uppercase`}
                            variant={"outline"}
                            colorScheme="green"
                            borderRadius={"full"}
                            fontSize={"12px"}
                            paddingTop={"4px"}
                            onClick={() => onClickConfirmDeliver()}
                          >
                            Confirm delivery
                          </Button>
                          <div className="absolute right-[-32px]">
                            <PopView
                              title={"Confirming delivery"}
                              contents={
                                "In order to confirm delivery both parties must sign the delivery of the terms executed in the agreement"
                              }
                              placement="right"
                            />
                          </div>
                        </HStack>
                        <Text
                          className="uppercase"
                          color={"#EB00FF"}
                          fontSize={"12px"}
                        >
                          SIGNEES 1/2{" "}
                        </Text>
                      </>
                    )}
                </VStack>
                <VStack>
                  <Text
                    className="border-white border-[1px] font-light p-4 text-center"
                    fontSize={"13px"}
                    borderRadius={"10px"}
                    width={"200px"}
                    height={"210px"}
                    color={"white"}
                  >
                    {steps[2].caution}
                  </Text>
                  {(escrowInfo[4] == ESCROW_STATUS.SIGNED_BOTH ||
                    escrowInfo[4] == ESCROW_STATUS.SIGNER_DELIVERED) && (
                    <>
                      <HStack className="relative mt-[12px]">
                        <Button
                          isLoading={isLoading}
                          className={`uppercase`}
                          variant={"outline"}
                          colorScheme="green"
                          borderRadius={"full"}
                          fontSize={"12px"}
                          paddingTop={"4px"}
                          isDisabled={
                            escrowInfo[5] == ESCROW_TYPE.BUY
                              ? escrowInfo[4] ==
                                  ESCROW_STATUS.SIGNER_DELIVERED &&
                                trakingStatus == TRAKING_STATUS.WALLET_IS_SIGNER
                              : escrowInfo[4] ==
                                  ESCROW_STATUS.SIGNER_DELIVERED &&
                                trakingStatus == TRAKING_STATUS.WALLET_IS_OWNER
                          }
                          onClick={() => {
                            if (escrowInfo[5] == ESCROW_TYPE.BUY) {
                              if (
                                trakingStatus == TRAKING_STATUS.WALLET_IS_OWNER
                              ) {
                                onClickConfirmFinalise();
                              } else {
                                onClickSignerConfirmFinalise();
                              }
                            } else {
                              if (
                                trakingStatus == TRAKING_STATUS.WALLET_IS_OWNER
                              ) {
                                onClickSignerConfirmFinalise();
                              } else {
                                onClickConfirmFinalise();
                              }
                            }
                          }}
                        >
                          {finalizeText()}
                        </Button>
                        <div className="absolute right-[-32px]">
                          <PopView
                            title={"Confirming delivery"}
                            contents={
                              "In order to confirm delivery both parties must sign the delivery of the terms executed in the agreement"
                            }
                            placement="right"
                          />
                        </div>
                      </HStack>
                      <Text
                        className="uppercase"
                        color={"#EB00FF"}
                        fontSize={"12px"}
                      >
                        {escrowInfo[4] == ESCROW_STATUS.SIGNER_DELIVERED
                          ? "SIGNEES 1/2"
                          : "SIGNEES 0/2"}{" "}
                      </Text>
                    </>
                  )}
                </VStack>
                <VStack>
                  <Text
                    className="border-white border-[1px] font-light p-4 text-center"
                    fontSize={"13px"}
                    borderRadius={"10px"}
                    width={"200px"}
                    height={"210px"}
                    color={"white"}
                  >
                    {steps[3].caution}
                  </Text>
                  {showReleaseButton()}
                </VStack>
              </HStack>
            </Box>
          </Box>
          {/* <Chat
            roomID={track_id}
            isSupportEnabled={
              trakingStatus == TRAKING_STATUS.WALLET_IS_OWNER ||
              trakingStatus == TRAKING_STATUS.WALLET_IS_SIGNER
                ? true
                : false
            }
            isChatEnabled={
              (trakingStatus == TRAKING_STATUS.WALLET_IS_OWNER ||
                trakingStatus == TRAKING_STATUS.WALLET_IS_SIGNER) &&
              escrowInfo[4] >= ESCROW_STATUS.CONNECTOR_SIGNED
                ? true
                : false
            }
            wallet={address}
          /> */}
          <ChatWithSendBird roomID={track_id} walletInfo={walletInfo} />
        </>
      );
    }
  };

  return (
    <MainFrame showBackground={false}>
      <div className="main-content pt-[40px] overflow-auto">
        <Container maxWidth={"1000px"} marginBottom={"80px"}>
          <VStack alignItems={"left"} className="overflow-hidden">
            <VStack alignItems={"left"}>
              <HStack color={"white"}>
                <Text
                  className="font-united-kingdom-regular min-w-[170px]"
                  width={"170px"}
                  textAlign={"right"}
                >
                  Link &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                </Text>
                <Text
                  className="flex cursor-pointer"
                  onClick={() =>
                    copyToClipBoard(ESCROW_TRACK_PREFIX + track_id)
                  }
                >
                  Copy <FaCopy className="ml-[8px]" />
                </Text>
              </HStack>
              <HStack>
                <Text
                  className="uppercase font-united-kingdom-regular min-w-[170px]"
                  color={"white"}
                  width={"170px"}
                >
                  Transaction &nbsp;&nbsp;#
                </Text>
                <Text
                  className="overflow-hidden text-ellipsis whitespace-nowrap"
                  color={"#EB00FF"}
                >
                  {track_id}
                </Text>
              </HStack>
            </VStack>
          </VStack>
          {contents(trakingStatus)}
        </Container>
      </div>
    </MainFrame>
  );
}
