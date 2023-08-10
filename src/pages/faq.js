import React, { useEffect, useState, useRef } from "react";
import MainFrame from "@/layouts/Main";
import { Box, Text, VStack } from "@chakra-ui/react";
import dynamic from 'next/dynamic'
import { FaAngleUp, FaAngleDown } from "react-icons/fa";
const Collapsible = dynamic(
  import('react-collapsible').then(mod => mod),
  { ssr: false }
)

export default function FAQ() {

  return (
    <MainFrame>
      <div className="main-content overflow-auto text-white pt-[60px] flex justify-center">
        <Box maxW={"700px"} ml={"16px"} mr={"16px"}>
          <Text className="font-heavy" color={"white"} fontSize={{ base: "5xl", md: "6xl" }}>FAQ</Text>
          <div className="border-b-2 border-black] pb-[16px] pt-[16px]">
            <Collapsible trigger={<div>
              <h3 className="font-heavy pb-[6px] relative" fontSize={{ base: "2xl", md: "3xl" }}>
                Lorem lpsum
                <FaAngleUp className="show absolute top-1 right-0" />
                <FaAngleDown className="hide absolute top-1 right-0" />
              </h3>
              <p className="font-sfpro-bold">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua?</p>
            </div>} transitionTime={200}>
              <div className="relative pl-[32px] py-[24px] font-sfpro-regular">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
              </div>
            </Collapsible>
          </div>
          <div className="border-b-2 border-black] pb-[16px] pt-[16px]">
            <Collapsible trigger={<div>
              <h3 className="font-heavy pb-[6px]" fontSize={{ base: "2xl", md: "3xl" }}>Lorem lpsum
                <FaAngleUp className="show absolute top-1 right-0" />
                <FaAngleDown className="hide absolute top-1 right-0" />
              </h3>
              <p className="font-sfpro-bold">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua?</p>
            </div>} transitionTime={200}>
              <div className="relative pl-[32px] py-[24px] font-sfpro-regular">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
              </div>
            </Collapsible>
          </div>
          <div className="border-b-2 border-black] pb-[16px] pt-[16px]">
            <Collapsible trigger={<div>
              <h3 className="font-heavy pb-[6px]" fontSize={{ base: "2xl", md: "3xl" }}>Lorem lpsum
                <FaAngleUp className="show absolute top-1 right-0" />
                <FaAngleDown className="hide absolute top-1 right-0" />
              </h3>
              <p className="font-sfpro-bold">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua?</p>
            </div>} transitionTime={200}>
              <div className="relative pl-[32px] py-[24px] font-sfpro-regular">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
              </div>
            </Collapsible>
          </div>
        </Box>
      </div>
    </MainFrame>
  );
}
