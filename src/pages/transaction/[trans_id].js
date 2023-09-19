import React, { useEffect, useState, useRef, useCallback } from "react";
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
} from "@chakra-ui/react";
import { useAccount } from "wagmi";
import { useRouter } from "next/router";

import {
  writeContract,
  waitForTransaction,
  prepareWriteContract,
  getPublicClient,
} from "wagmi/actions";
import {
  CONTRACT_ADDR,
  TOKEN_ADDR,
  TOKEN_DECIMAL,
  CHAIN_ID,
  ESCROW_STATUS,
  ESCROW_TRACK_PREFIX,
} from "@/common/constants";
import Escrow from "@/abi/Escrow.json";
import XToken from "@/abi/XToken.json";
import Web3 from "web3";
import BigNumber from "bignumber.js";
import { toast } from "react-toastify";
import { formatUnits } from "ethers";
import { FaCheckCircle } from "react-icons/fa";
import { signEscrow } from "@/api";

export default function EscrowInfoPage() {
  const router = useRouter();
  const { address } = useAccount();
  const { trans_id } = router.query;
  const [roleType, setRoletype] = useState(0); //1 Payee, 2 Provider
  const [usdEscrowAmount, setUsdEscrowAmount] = useState(0);
  const [description, setDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const signToBuyEscrow = async () => {
    try {
      setIsLoading(true);
      const config = await prepareWriteContract({
        address: CONTRACT_ADDR,
        abi: Escrow,
        functionName: "signToBuyEscrow",
        args: [trans_id],
      });

      const { hash } = await writeContract(config);
      let res = await waitForTransaction({ hash });

      if (res.status == "success") {
        await signEscrow(trans_id, address);
        router.push(ESCROW_TRACK_PREFIX + trans_id);
      } else {
        toast.error("Failed to sign escrow");
      }
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
    }
  };

  const signToSellEscrow = async () => {
    try {
      setIsLoading(true);
      let usdAmount = new BigNumber(10)
        .pow(TOKEN_DECIMAL)
        .multipliedBy(usdEscrowAmount)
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
        functionName: "signToSellEscrow",
        args: [trans_id],
      });

      const { hash } = await writeContract(config);
      res = await waitForTransaction({ hash });

      if (res.status == "success") {
        res = await signEscrow(trans_id, address);
        router.push(ESCROW_TRACK_PREFIX + trans_id);
      } else {
        toast.error("Failed to sign escrow");
      }
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
    }
  };

  const onClickSignTransaction = async () => {
    if (roleType == 1) {
      signToBuyEscrow();
    } else if (roleType == 2) {
      signToSellEscrow();
    }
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
      console.log(data);
      setUsdEscrowAmount(formatUnits(data[2], TOKEN_DECIMAL));
      setDescription(data[3]);
      setRoletype(data[5] + 1); //on contract side the type starts from 0 so plus one
    } catch (e) {
      console.log("error:", e);
    } finally {
    }
  }, []);

  useEffect(() => {
    if (trans_id != undefined && trans_id != null) {
      getEscrowInfo(trans_id);
    }
  }, [trans_id, getEscrowInfo]);

  return (
    <MainFrame showBackend={false}>      
      <div className="main-content pt-[40px] overflow-auto">
        <Container maxWidth={"530px"}>
          <VStack color={"white"} spacing={"24px"} alignItems={"left"}>
            <VStack alignItems={"left"}>
              <Text className="uppercase" fontSize={"2xl"}>
                Role
              </Text>
              <HStack
                justifyContent={"space-between"}
                className="h-[80px]"
                alignItems={"baseline"}
              >
                <VStack className="relative w-[48%]" alignItems={"end"}>
                  <Text
                    className="uppercase border-[1px] rounded-lg w-full text-center pt-[10px] pb-[6px]"
                    fontSize={"20px"}
                  >
                    Payee
                  </Text>
                  {roleType == 1 && (
                    <>
                      <FaCheckCircle
                        className="absolute right-[10px] top-[-16px]"
                        color="#EB00FF"
                        size={20}
                      />
                      <Text
                        className="uppercase pr-[8px]"
                        fontSize={"14px"}
                        color="#EB00FF"
                      >
                        payee has signed
                      </Text>
                    </>
                  )}
                </VStack>
                <VStack className="relative w-[48%]" alignItems={"end"}>
                  <Text
                    className="uppercase border-[1px] rounded-lg w-full text-center pt-[10px] pb-[6px]"
                    fontSize={"20px"}
                  >
                    Provider
                  </Text>
                  {roleType == 2 && (
                    <>
                      <FaCheckCircle
                        className="absolute right-[10px] top-[-16px]"
                        color="#EB00FF"
                        size={20}
                      />
                      <Text
                        className="uppercase pr-[8px]"
                        fontSize={"14px"}
                        color="#EB00FF"
                      >
                        provider has signed
                      </Text>
                    </>
                  )}
                </VStack>
                {/* <Button className={`uppercase ${roleType == 1 ? "!bg-[#EB00FF]" : ""}`} variant={"outline"} colorScheme="green" paddingTop={"8px"} width={60} height={14}>Payee</Button>
                <Button className={`uppercase ${roleType == 2 ? "!bg-[#EB00FF]" : ""}`} variant={"outline"} colorScheme="green" paddingTop={"8px"} width={60} height={14}>Provider</Button> */}
              </HStack>
            </VStack>

            <VStack alignItems={"left"}>
              <Text className="uppercase" fontSize={"2xl"}>
                Escrow Description
              </Text>
              <Textarea
                resize={"none"}
                size={"lg"}
                minHeight={40}
                placeholder="Description..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </VStack>

            <VStack alignItems={"left"}>
              <Text className="uppercase" fontSize={"2xl"}>
                Amount(USDC ERC20)
              </Text>
              <InputGroup>
                <InputLeftElement
                  className="rounded-tl-md rounded-bl-md"
                  pointerEvents="none"
                  backgroundColor={"gray.500"}
                  fontSize="1.2em"
                >
                  $
                </InputLeftElement>
                <Input
                  backgroundColor={"#EB00FF"}
                  borderColor={"#EB00FF"}
                  color={"black"}
                  textAlign={"right"}
                  prefix="$"
                  value={usdEscrowAmount}
                  onChange={(e) => setUsdEscrowAmount(e.target.value)}
                  readOnly
                />
              </InputGroup>
            </VStack>

            <VStack>
              <Button
                isLoading={isLoading}
                className={`uppercase`}
                variant={"outline"}
                colorScheme="green"
                paddingTop={"8px"}
                width={60}
                height={14}
                onClick={() => onClickSignTransaction()}
              >
                Sign
              </Button>
            </VStack>
          </VStack>
        </Container>
      </div>
    </MainFrame>
  );
}
