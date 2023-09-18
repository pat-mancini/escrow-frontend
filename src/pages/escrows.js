import React, { useEffect, useState, useRef, useCallback } from "react";
import MainFrame from "@/layouts/Main";
import { VStack, Text, HStack, Button, Container } from "@chakra-ui/react";
import { useRouter } from "next/router";
import {
  ESCROW_FILTER_TYPE,
  ESCROW_LINK_PREFIX,
  ESCROW_TRACK_PREFIX,
} from "@/common/constants";
import { escrows } from "@/api";
import { useAccount } from "wagmi";

export default function Escrows() {
  const [type, setType] = useState(ESCROW_FILTER_TYPE.ALL);
  const [escrowList, setEscrowList] = useState([]);
  const { address, isConnected } = useAccount();

  const router = useRouter();

  const getEscrows = useCallback(async () => {
    try {
      if (isConnected == true) {
        let ret = await escrows(address, type);
        if (ret.status === 200) {
          setEscrowList(ret.data);
        }
      }
    } catch (e) {
      console.log(e);
    } finally {
    }
  }, [type, address, isConnected]);

  useEffect(() => {
    getEscrows();
  }, [getEscrows]);

  return (
    <MainFrame>
      <div className="main-content overflow-auto">
        <Container className="w-[850px]" marginTop={"100px"}>
          <VStack color={"white"} alignItems={"left"} ml={{ base: "60px", lg: 0 }}>
            <HStack gap={"18px"}>
              <Button
                className={`uppercase ${type == ESCROW_FILTER_TYPE.CREATED ? "!bg-[#EB00FF]" : ""
                  }`}
                colorScheme="green"
                variant={"outline"}
                paddingTop={"8px"}
                width={"100px"}
                height={"35px"}
                rounded={"full"}
                onClick={() => setType(ESCROW_FILTER_TYPE.CREATED)}
              >
                Created
              </Button>
              <Button
                className={`uppercase ${type == ESCROW_FILTER_TYPE.SIGNED ? "!bg-[#EB00FF]" : ""
                  }`}
                colorScheme="green"
                variant={"outline"}
                paddingTop={"8px"}
                width={"100px"}
                height={"35px"}
                rounded={"full"}
                onClick={() => setType(ESCROW_FILTER_TYPE.SIGNED)}
              >
                Signed
              </Button>
              <Button
                className={`uppercase ${type == ESCROW_FILTER_TYPE.ALL ? "!bg-[#EB00FF]" : ""
                  }`}
                colorScheme="green"
                variant={"outline"}
                paddingTop={"8px"}
                width={"80px"}
                height={"35px"}
                rounded={"full"}
                onClick={() => setType(ESCROW_FILTER_TYPE.ALL)}
              >
                All
              </Button>
            </HStack>

            <Container padding={0} mt={"20px"}>
              <ul className="escrow-list text-white">
                <li>Escrows</li>
                <li>Amount</li>
                <li>Track</li>
              </ul>
              {escrowList.map((item, index) => (
                <ul
                  key={index}
                  className="escrow-list text-white items-center border-t-[1px] border-white"
                >
                  <li className="flex h-[50px] items-center">
                    <span className="ml-[-50px]">ID</span>
                    <span className="ml-[34px] overflow-hidden text-ellipsis whitespace-nowrap">
                      {item.escrow_id}
                    </span>
                  </li>
                  <li>{item.price}</li>
                  <li>
                    <Button
                      className={`uppercase`}
                      colorScheme="green"
                      variant={"outline"}
                      paddingTop={"8px"}
                      width={"80px"}
                      height={"35px"}
                      rounded={"lg"}
                      onClick={() => {
                        router.push(ESCROW_TRACK_PREFIX + item.escrow_id);
                      }}
                    >
                      Track
                    </Button>
                  </li>
                </ul>
              ))}
            </Container>
          </VStack>
        </Container>
      </div>
    </MainFrame>
  );
}
