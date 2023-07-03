import React, { useEffect, useState, useRef } from "react";
import MainFrame from "@/layouts/Main";
import { VStack, Text, HStack, Button, Container, Textarea, Input, InputGroup, InputLeftElement } from "@chakra-ui/react";
import { FaCopy } from "react-icons/fa";
import { useAccount, useWalletClient } from "wagmi";
import { writeContract, waitForTransaction, prepareWriteContract } from "wagmi/actions";
import { CONTRACT_ADDR, TOKEN_ADDR, TOKEN_DECIMAL } from "@/common/constants";
import Escrow from "@/abi/Escrow.json";
import XToken from "@/abi/XToken.json";
import Web3 from "web3";
import BigNumber from "bignumber.js";

export default function Transaction() {
  const { connector } = useAccount();
  const [roleType, setRoletype] = useState(0);
  const [usdEscrowAmount, setUsdEscrowAmount] = useState(0);
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [escrowLink, setEscrowLink] = useState("");

  const onClickGenerateId = async () => {
    try {
      setIsLoading(true);
      let link = Web3.utils.randomHex(32);
      let usdAmount = new BigNumber(10).pow(TOKEN_DECIMAL).multipliedBy(usdEscrowAmount).toString();
      const config = await prepareWriteContract({
        address: CONTRACT_ADDR,
        abi: Escrow,
        functionName: 'createEscrow',
        args: [usdAmount, description, link]
      });
      const { hash } = await writeContract(config);
      const data = await waitForTransaction({ hash });
      if(data.status == "success") {
        setEscrowLink(link);
      } else {

      }
    } catch (e) {
      console.log("Error on Generate Id", e);
    } finally {
      setIsLoading(false);
    }    
  }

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
                <Input backgroundColor={"#00D54B"} borderColor={"#00D54B"} color={"black"} textAlign={"right"} prefix="$" value={usdEscrowAmount} onChange={(e) => setUsdEscrowAmount(e.target.value)} />
              </InputGroup>
            </VStack>


            <VStack alignItems={"left"}>
              <Text className="uppercase" fontSize={"2xl"}>Transaction id</Text>

              <InputGroup>
                <InputLeftElement fontSize='1.2em'><FaCopy className="cursor-pointer" color="white" /></InputLeftElement>
                <Input textAlign={"right"} readOnly value={escrowLink} />
              </InputGroup>
            </VStack>

            <VStack>
              <Button isLoading={isLoading} className={`uppercase`} variant={"outline"} colorScheme="green" paddingTop={"8px"} width={60} height={14} onClick={() => onClickGenerateId()}>Generate id</Button>
            </VStack>
          </VStack>
        </Container>
      </div>
    </MainFrame>
  );
}
