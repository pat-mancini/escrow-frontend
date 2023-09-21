import React, { useEffect, useState, useRef } from "react";
import MainFrame from "@/layouts/Main";
import { Box, Text, VStack } from "@chakra-ui/react";
import dynamic from "next/dynamic";
import { FaAngleUp, FaAngleDown } from "react-icons/fa";
const Collapsible = dynamic(
  import("react-collapsible").then((mod) => mod),
  { ssr: false }
);

export default function FAQ() {
  return (
    <MainFrame>
      <div className="main-content overflow-auto text-white pt-[60px] flex justify-center font-united-kingdom-regular">
        <Box maxW={"700px"} ml={"16px"} mr={"16px"}>
          <Text
            className="mb-[16px]"
            color={"white"}
            fontSize={{ base: "5xl", md: "6xl" }}
          >
            FAQ
          </Text>
          <Text color={"white"} fontSize={{ base: "xl", md: "xl" }}>
            Frequently asked
          </Text>
          <div className="border-b-2 border-black] pb-[16px] pt-[16px]">
            <Collapsible
              trigger={
                <div>
                  <h3 className="font-sfpro-bold text-[18px]">
                    1. What is the Escrow Protocol?
                    <FaAngleUp className="show absolute top-1 right-0" />
                    <FaAngleDown className="hide absolute top-1 right-0" />
                  </h3>
                </div>
              }
              transitionTime={200}
            >
              <div className="relative pl-[32px] py-[24px] font-sfpro-regular">
                The Escrow Protocol is a secure and trusted platform that acts
                as a neutral intermediary for facilitating transactions and
                services between two parties. It holds and disburses funds on
                behalf of the parties involved, ensuring a safe and transparent
                process.
              </div>
            </Collapsible>
          </div>
          <div className="border-b-2 border-black] pb-[16px] pt-[16px]">
            <Collapsible
              trigger={
                <div>
                  <h3 className="font-sfpro-bold text-[18px]">
                    2. How does Escrow work?
                    <FaAngleUp className="show absolute top-1 right-0" />
                    <FaAngleDown className="hide absolute top-1 right-0" />
                  </h3>
                </div>
              }
              transitionTime={200}
            >
              <div className="relative pl-[32px] py-[24px] font-sfpro-regular">
                Escrow works by holding funds from one party while a transaction
                or service is being completed. Once both parties fulfill their
                obligations as per the agreement, the funds are released
                accordingly. This helps prevent fraud and ensures that both
                parties meet their commitments.
              </div>
            </Collapsible>
          </div>
          <div className="border-b-2 border-black] pb-[16px] pt-[16px]">
            <Collapsible
              trigger={
                <div>
                  <h3 className="font-sfpro-bold text-[18px]">
                    3. Is Know Your Customer (KYC) information required to use
                    Escrow?
                    <FaAngleUp className="show absolute top-1 right-0" />
                    <FaAngleDown className="hide absolute top-1 right-0" />
                  </h3>
                </div>
              }
              transitionTime={200}
            >
              <div className="relative pl-[32px] py-[24px] font-sfpro-regular">
                No, Escrow does not require KYC information. We respect your
                privacy and only collect the information necessary to facilitate
                and secure your transactions. We do not collect KYC information
                as a part of our service.
              </div>
            </Collapsible>
          </div>
          <div className="border-b-2 border-black] pb-[16px] pt-[16px]">
            <Collapsible
              trigger={
                <div>
                  <h3 className="font-sfpro-bold text-[18px]">
                    4. What types of transactions can I use Escrow for?
                    <FaAngleUp className="show absolute top-1 right-0" />
                    <FaAngleDown className="hide absolute top-1 right-0" />
                  </h3>
                </div>
              }
              transitionTime={200}
            >
              <div className="relative pl-[32px] py-[24px] font-sfpro-regular">
                You can use Escrow for various types of transactions, including
                buying and selling goods, services, or digital assets online,
                freelancing contracts, and more. Escrow is a versatile solution
                for any situation where trust and security are paramount.
              </div>
            </Collapsible>
          </div>
          <div className="border-b-2 border-black] pb-[16px] pt-[16px]">
            <Collapsible
              trigger={
                <div>
                  <h3 className="font-sfpro-bold text-[18px]">
                    5. How are disputes resolved on the Escrow Protocol?
                    <FaAngleUp className="show absolute top-1 right-0" />
                    <FaAngleDown className="hide absolute top-1 right-0" />
                  </h3>
                </div>
              }
              transitionTime={200}
            >
              <div className="relative pl-[32px] py-[24px] font-sfpro-regular">
                In the event of a dispute between the parties involved, Escrow
                will make reasonable efforts to facilitate resolution. However,
                Escrow is not responsible for resolving disputes and does not
                provide legal advice. Disputes may be resolved through
                negotiation between the parties or, if necessary, through legal
                means.
              </div>
            </Collapsible>
          </div>
          <div className="border-b-2 border-black] pb-[16px] pt-[16px]">
            <Collapsible
              trigger={
                <div>
                  <h3 className="font-sfpro-bold text-[18px]">
                    6. Are there fees associated with using Escrow?
                    <FaAngleUp className="show absolute top-1 right-0" />
                    <FaAngleDown className="hide absolute top-1 right-0" />
                  </h3>
                </div>
              }
              transitionTime={200}
            >
              <div className="relative pl-[32px] py-[24px] font-sfpro-regular">
                Yes, Escrow may charge fees for its services, which will be
                clearly disclosed to users before initiating a transaction or
                service. The fees cover the cost of providing a secure and
                reliable platform for your transactions.
              </div>
            </Collapsible>
          </div>
        </Box>
      </div>
    </MainFrame>
  );
}
