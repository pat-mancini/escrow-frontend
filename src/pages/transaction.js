import React, { useEffect, useState, useRef } from "react";
import MainFrame from "@/layouts/Main";
import {
  VStack,
  Text,
  HStack,
  Button,
  Container,
  Textarea,
  Input,
  InputGroup,
  InputLeftElement,
  Popover,
  PopoverTrigger,
  IconButton,
} from "@chakra-ui/react";
import { FaCopy } from "react-icons/fa";
import { useAccount, useWalletClient } from "wagmi";
import {
  writeContract,
  waitForTransaction,
  prepareWriteContract,
  getWalletClient,
} from "wagmi/actions";
import {
  CONTRACT_ADDR,
  ESCROW_LINK_PREFIX,
  ESCROW_TRACK_PREFIX,
  ESCROW_TYPE,
  TOKEN_ADDR,
  TOKEN_DECIMAL,
} from "@/common/constants";
import { AiOutlineInfoCircle } from "react-icons/ai";
import Image from "next/image";
import Escrow from "@/abi/Escrow.json";
import XToken from "@/abi/XToken.json";
import Web3 from "web3";
import BigNumber from "bignumber.js";
import { toast } from "react-toastify";
import { storeEscrow } from "@/api";
import { numberWithCommas, storeToClipBoard } from "@/common/utils";
import PopView from "@/components/PopView";
import { useRouter } from "next/router";
import CopyPng from "@/assets/images/copy.png";

export default function Transaction() {
  const { address, isConnected } = useAccount();
  const [roleType, setRoletype] = useState(0); ////1 Payee, 2 Provider
  const [description, setDescription] = useState("");
  const [descriptionLength, setDescriptionLength] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [escrowLink, setEscrowLink] = useState("");
  const [transID, setTransID] = useState("");

  const [usdEscrowAmount, setUsdEscrowAmount] = useState(0);
  const [feeAmount, setFeeAmount] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);

  const [error, setError] = useState("");

  const router = useRouter();

  const createBuyEscrow = async () => {
    try {
      setIsLoading(true);
      let totalAmountInValue = totalAmount.replace(",", "");
      console.log("usd_amount", totalAmountInValue);
      let escrowId = Web3.utils.randomHex(32);

      let usdAmount = new BigNumber(10)
        .pow(TOKEN_DECIMAL)
        .multipliedBy(totalAmountInValue)
        .toFixed();

      const approveConfig = await prepareWriteContract({
        address: TOKEN_ADDR,
        abi: XToken,
        functionName: "approve",
        args: [CONTRACT_ADDR, usdAmount],
      });

      const { hash: approveHash } = await writeContract(approveConfig);
      let res = await waitForTransaction({ hash: approveHash });
      if (res.status != "success") {
        toast.error("Failed to approve");
        return;
      }

      const config = await prepareWriteContract({
        address: CONTRACT_ADDR,
        abi: Escrow,
        functionName: "createBuyEscrow",
        args: [usdAmount, description, escrowId],
      });
      const { hash } = await writeContract(config);
      res = await waitForTransaction({ hash });

      if (res.status == "success") {
        setEscrowLink(ESCROW_LINK_PREFIX + escrowId);
        setTransID(escrowId);
        await storeEscrow(
          escrowId,
          address,
          totalAmount,
          description,
          ESCROW_TYPE.BUY
        );
        toast.success("Success to create escrow");
      } else {
        toast.error("Failed to create escrow");
      }
    } catch (e) {
      console.log("Error on Generate Id", e);
    } finally {
      setIsLoading(false);
    }
  };

  const createSellEscrow = async () => {
    try {
      setIsLoading(true);
      let totalAmountInValue = totalAmount.replace(",", "");
      console.log("usd_amount", totalAmountInValue);

      let escrowId = Web3.utils.randomHex(32);
      let usdAmount = new BigNumber(10)
        .pow(TOKEN_DECIMAL)
        .multipliedBy(totalAmountInValue)
        .toFixed();

      const config = await prepareWriteContract({
        address: CONTRACT_ADDR,
        abi: Escrow,
        functionName: "createSellEscrow",
        args: [usdAmount, description, escrowId],
      });
      const { hash } = await writeContract(config);
      let res = await waitForTransaction({ hash });

      if (res.status == "success") {
        setEscrowLink(ESCROW_LINK_PREFIX + escrowId);
        setTransID(escrowId);
        await storeEscrow(
          escrowId,
          address,
          totalAmount,
          description,
          ESCROW_TYPE.SELL
        );
        toast.success("Success to create escrow");
      } else {
        toast.error("Failed to create escrow");
      }
    } catch (e) {
      console.log("Error on Generate Id", e);
    } finally {
      setIsLoading(false);
    }
  };

  const onClickGenerateId = async () => {
    if(isConnected == false) {
      toast.error("Please connect Wallet");
      return;
    }

    if (roleType != 1 && roleType != 2) {
      setError("Please select Role Type");
      return;
    }

    if (totalAmount == 0) {
      setError("Please input amount");
      return;
    }

    if (roleType == 1) {
      createBuyEscrow();
    } else if (roleType == 2) {
      createSellEscrow();
    }
  };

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

  const onDescriptionChange = (e) => {
    if (e.target.value.length <= 150) {
      setDescription(e.target.value);
      setDescriptionLength(e.target.value.length);
    }
  };

  const onChangeUsdAmount = (e) => {
    let tValue = e.target.value;
    tValue = tValue.replace("$", "");
    tValue = tValue.replace(" ", "");
    setUsdEscrowAmount("$ " + tValue);
    let fee = new BigNumber(tValue).dividedBy(100).multipliedBy(2.5);
    let total = new BigNumber(tValue).plus(fee);
    setFeeAmount(isNaN(fee.toFixed()) ? "0" : fee.toFixed());
    setTotalAmount(isNaN(total.toFixed()) ? "0" : total.toFixed());
  };
  return (
    <MainFrame showBackground={false}>
      <div className="main-content pt-[40px] overflow-auto">
        <Container maxWidth={"530px"} marginBottom={"80px"}>
          <VStack
            color={"white"}
            spacing={"24px"}
            alignItems={"left"}
            paddingX={"40px"}
          >
            <VStack alignItems={"left"}>
              <HStack>
                
                <Text
                  className="uppercase font-united-kingdom-regular"
                  fontSize={{ base: "xs", md: "xl" }}
                >
                  <span className="font-heavy">*</span>Role
                </Text>
                <PopView
                  title={"Roles"}
                  contents={
                    "Payee is the funding party and the provider is whom"
                  }
                  placement="right"
                />
              </HStack>
              <HStack justifyContent={"space-between"}>
                <Button
                  className={`uppercase hover:text-black ${
                    roleType == 2 ? "!bg-[#EB00FF] !text-black" : ""
                  }`}
                  variant={"outline"}
                  colorScheme="green"
                  paddingTop={"8px"}
                  width={60}
                  height={14}
                  onClick={() => setRoletype(2)}
                >
                  Provider
                </Button>
                <Button
                  className={`uppercase hover:text-black ${
                    roleType == 1 ? "!bg-[#EB00FF] !text-black" : ""
                  }`}
                  variant={"outline"}
                  colorScheme="green"
                  paddingTop={"8px"}
                  width={60}
                  height={14}
                  onClick={() => setRoletype(1)}
                >
                  Payee
                </Button>
              </HStack>
            </VStack>

            <VStack alignItems={"left"}>
              <Text
                className="uppercase font-united-kingdom-regular"
                fontSize={{ base: "xs", md: "xl" }}
              >
                Escrow Description
              </Text>
              <Textarea
                fontSize={{ base: "xs", md: "sm" }}
                resize={"none"}
                size={"lg"}
                minHeight={24}
                placeholder="Description..."
                value={description}
                onChange={(e) => {
                  onDescriptionChange(e);
                }}
              />
              <Text
                mt={"-2px"}
                fontSize={"2xs"}
                className="text-gray-400"
                align={"right"}
              >
                {descriptionLength}/150 characters
              </Text>
            </VStack>

            <VStack alignItems={"left"}>
              <HStack>
                <Text
                  className="uppercase font-united-kingdom-regular"
                  fontSize={{ base: "xs", md: "xl" }}
                >
                  <span className="font-heavy">*</span>Amount &nbsp;(&nbsp;USDC ERC20&nbsp;)
                </Text>
                <PopView
                  title={"Currency"}
                  contents={
                    "Currently our services are limited to accepting USDC ERC20 only. Any other currency will result in loss of funds"
                  }
                  placement="right"
                />
              </HStack>
              <Input
                backgroundColor={"#EB00FF"}
                borderColor={"#EB00FF"}
                color={"black"}
                textAlign={"right"}
                prefix="abcdef"
                value={usdEscrowAmount}
                onChange={(e) => onChangeUsdAmount(e)}
              />
              <HStack justifyContent={"space-between"} mt={"-4px"}>
                <HStack>
                  <Text fontSize={"xs"} className="text-[#EB00FF] font-bold">
                    Escrow Fee 2.5%
                  </Text>
                  <PopView
                    title={"Currency"}
                    fontSize={16}
                    ml="-12px"
                    color="#EB00FF"
                    contents={"Currently our services fee is 2.5%"}
                    placement="right"
                  />
                </HStack>
                <Text
                  fontSize={"xs"}
                  className={`font-bold ${
                    totalAmount > 0 ? "box-shadow-1" : ""
                  }`}
                  color={"#EB00FF"}
                >
                  ${numberWithCommas(feeAmount)}
                </Text>
              </HStack>
              <HStack justifyContent={"space-between"} mt={"-8px"}>
                <Text fontSize={"xs"} className="font-bold">
                  Total:
                </Text>
                <Text
                  fontSize={"xs"}
                  className={`font-bold  ${
                    totalAmount > 0 ? "box-shadow-2" : ""
                  }`}
                  color={"#EB00FF"}
                >
                  ${numberWithCommas(totalAmount)}
                </Text>
              </HStack>
            </VStack>

            <VStack alignItems={"left"}>
              <HStack>
                <Text
                  className="uppercase font-united-kingdom-regular"
                  fontSize={{ base: "xs", md: "xl" }}
                >
                  Transaction Id
                </Text>
                <PopView
                  title={"Transaction id"}
                  contents={
                    "Do not share your transaction ID with anyone but the party you are doing a transaction with."
                  }
                  placement="right"
                />
              </HStack>
              <InputGroup>
                <InputLeftElement fontSize="1.2em">
                  <Image
                    src={CopyPng}
                    alt="copy png"
                    className="cursor-pointer w-[16px] h-[16px]"
                    color="white"
                    onClick={(e) => copyToClipBoard(transID)}
                  />
                </InputLeftElement>
                <Input
                  textAlign={"right"}
                  placeholder="XXXX"
                  readOnly
                  value={transID}
                />
              </InputGroup>
            </VStack>
            {escrowLink != "" && (
              <VStack alignItems={"left"}>
                <Text
                  className="uppercase font-united-kingdom-regular"
                  fontSize={{ base: "xs", md: "xl" }}
                >
                  Escrow Link
                </Text>
                <InputGroup>
                  <InputLeftElement fontSize="1.2em">
                    <Image
                      src={CopyPng}
                      alt="copy png"
                      className="cursor-pointer w-[16px] h-[16px]"
                      color="white"
                      onClick={(e) => copyToClipBoard(escrowLink)}
                    />
                  </InputLeftElement>
                  <Input textAlign={"right"} readOnly value={escrowLink} />
                </InputGroup>
              </VStack>
            )}
            <VStack>
              <Button
                isLoading={isLoading}
                fontSize={"sm"}
                className={`uppercase hover:text-black hover:drop-shadow-[0_4px_4px_rgba(0,213,75,1)] hover:border-[#00D54B]`}
                variant={"outline"}
                colorScheme="green"
                paddingTop={"8px"}
                width={60}
                height={14}
                onClick={() => {
                  if (transID == "") {
                    onClickGenerateId();
                  } else {
                    router.push(ESCROW_TRACK_PREFIX + transID);
                  }
                }}
              >
                {transID == "" ? "Generate Escrow" : "Continue"}
              </Button>
            </VStack>

            {error && <p className="text-red-500">{error}</p>}
          </VStack>
        </Container>
      </div>
    </MainFrame>
  );
}
