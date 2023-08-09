import React, { useEffect, useState, useRef } from "react";
import MainFrame from "@/layouts/Main";
import { Box, Text, VStack } from "@chakra-ui/react";
import dynamic from 'next/dynamic'
const Collapsible = dynamic(
  import('react-collapsible').then(mod => mod),
  { ssr: false }
)

export default function FAQ() {
  return (
    <MainFrame>
      <div className="main-content overflow-auto text-white pt-[60px] flex justify-center">
        <Box maxW={"700px"} ml={"16px"} mr={"32px"}>
          <Text className="font-bold" color={"white"} fontSize={"6xl"}>FAQ</Text>
          <div className="border-b-2 border-black]">
            <Collapsible trigger={<div>
              <h3 className="text-[26px]">Lorem lpsum</h3>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua?</p>
            </div>} transitionTime={200}>
              <div className="relative pl-[16px]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
              </div>
            </Collapsible>
          </div>
          <div className="border-b-2 border-black]">
            <Collapsible trigger={<div>
              <h3 className="text-[26px]">Lorem lpsum</h3>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua?</p>
            </div>} transitionTime={200}>
              <div className="relative pl-[16px]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
              </div>
            </Collapsible>
          </div>
          <div className="border-b-2 border-black]">
            <Collapsible trigger={<div>
              <h3 className="text-[26px]">Lorem lpsum</h3>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua?</p>
            </div>} transitionTime={200}>
              <div className="relative pl-[16px]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
              </div>
            </Collapsible>
          </div>
        </Box>
      </div>
    </MainFrame>
  );
}
