import React, { useEffect, useState, useRef, useCallback } from "react";
import MainFrame from "@/layouts/Main";
import { VStack, Text, HStack, Button, Container, Textarea, Input, InputGroup, InputLeftElement } from "@chakra-ui/react";
import { useAccount } from "wagmi";
import { useRouter } from "next/router";

import { writeContract, waitForTransaction, prepareWriteContract, getPublicClient } from "wagmi/actions";
import { CONTRACT_ADDR, TOKEN_ADDR, TOKEN_DECIMAL, CHAIN_ID } from "@/common/constants";
import Escrow from "@/abi/Escrow.json";
import XToken from "@/abi/XToken.json";
import Web3 from "web3";
import BigNumber from "bignumber.js";
import { toast } from "react-toastify";
import { formatUnits } from "ethers";

export default function EscrowInfoPage() {
  const router = useRouter();
  const { address } = useAccount();
  const { trans_id } = router.query;
  const [roleType, setRoletype] = useState(0);
  const [usdEscrowAmount, setUsdEscrowAmount] = useState(0);
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);



  const onClickSignTransaction = async () => {
    try {
      setIsLoading(true);
      const approveConfig = await prepareWriteContract({
        address: CONTRACT_ADDR,
        abi: Escrow,
        functionName: 'signTransaction',
        args: [trans_id]
      });

      const { hash } = await writeContract(approveConfig);
      let res = await waitForTransaction({ hash });

      if (res.status == "success") {
        toast.success("Success to sign escrow");
      } else {
        toast.error("Failed to sign escrow");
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
        functionName: 'escrowTransactions',
        args: [id]
      });
      console.log(data);
      setUsdEscrowAmount(formatUnits(data[2], TOKEN_DECIMAL));
      setDescription(data[3]);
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
    <MainFrame>
      <div className="main-content pt-[40px]">
        <Container maxWidth={"530px"}>
          <VStack color={"white"} spacing={"24px"} alignItems={"left"}>
            <VStack alignItems={"left"}>
              <Text className="uppercase" fontSize={"2xl"}>Role</Text>
              <HStack justifyContent={"space-between"}>
                <Button className={`uppercase ${roleType == 1 ? "!bg-[#00D54B]" : ""}`} variant={"outline"} colorScheme="green" paddingTop={"8px"} width={60} height={14} onClick={() => setRoletype(1)}>Payee</Button>
                <Button className={`uppercase ${roleType == 2 ? "!bg-[#00D54B]" : ""}`} variant={"outline"} colorScheme="green" paddingTop={"8px"} width={60} height={14} onClick={() => setRoletype(2)}>Provider</Button>
              </HStack>
            </VStack>

            <VStack alignItems={"left"}>
              <Text className="uppercase" fontSize={"2xl"}>Escrow Description</Text>
              <Textarea resize={"none"} size={"lg"} minHeight={40} placeholder="Description..." value={description} onChange={(e) => setDescription(e.target.value)} />
            </VStack>

            <VStack alignItems={"left"}>
              <Text className="uppercase" fontSize={"2xl"}>Amount(USDC ERC20)</Text>
              <InputGroup>
                <InputLeftElement className="rounded-tl-md rounded-bl-md" pointerEvents='none' backgroundColor={"gray.500"} fontSize='1.2em'>$</InputLeftElement>
                <Input backgroundColor={"#00D54B"} borderColor={"#00D54B"} color={"black"} textAlign={"right"} prefix="$" value={usdEscrowAmount} onChange={(e) => setUsdEscrowAmount(e.target.value)} readOnly />
              </InputGroup>
            </VStack>

            <VStack>
              <Button isLoading={isLoading} className={`uppercase`} variant={"outline"} colorScheme="green" paddingTop={"8px"} width={60} height={14} onClick={() => onClickSignTransaction()}>Sign</Button>
            </VStack>
          </VStack>
        </Container>
      </div>
    </MainFrame>
  );
}
