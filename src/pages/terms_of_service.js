import React, { useEffect, useState, useRef } from "react";
import MainFrame from "@/layouts/Main";
import {
  Box,
  Container,
  Heading,
  Spacer,
  Text,
  VStack,
} from "@chakra-ui/react";

export default function TermsOfService() {
  return (
    <MainFrame>
      {/* <VStack
        className="main-content w-[80%] mx-auto "
        alignItems={"center"}
        textColor={"white"}
        gap={"20px"}
      >
        <Container marginY={"24px"} className="overflow-y-scroll">
          <Container minWidth={{ base: "100%", md: "80%", lg: "70%" }}>
            <Heading fontSize={"40px"}>Terms of service</Heading>
          </Container>

          <Container minWidth={{ base: "100%", md: "80%", lg: "70%" }}>
            <Text fontSize={"18px"} fontWeight={600}>
              Last Updated: September 18, 2023
            </Text>
            <Text fontSize={"15px"} marginTop={"8px"}>
              Welcome to the Escrow Protocol ({"\""}Escrow{"\""})! Escrow serves as a
              trusted middleman for facilitating transactions and services where
              it holds funds on behalf of two parties. These Terms of Service
              ({"\""}Terms{"\""}) outline the rules and regulations governing the use of
              Escrow. By accessing or using Escrow, you agree to abide by these
              Terms, which constitute a legally binding agreement between you
              and Escrow{"'"}s operators. If you do not agree with any part of these
              Terms, please refrain from using Escrow.
            </Text>
          </Container>
          <Container minWidth={{ base: "100%", md: "80%", lg: "70%" }}>
            <Text fontSize={"18px"} fontWeight={600}>
              1. Limitations of Use
            </Text>
            <Text fontSize={"15px"} marginTop={"8px"}>
              By using Escrow, you warrant that you will not:
              <br /> a. Modify, copy, prepare derivative works of, decompile, or
              reverse engineer any materials and software associated with
              Escrow.
              <br />
              b. Remove any copyright or other proprietary notations from any
              materials and software on Escrow.
              <br />
              c. Transfer the materials to another person or {"\""}mirror{"\""} the
              materials on any other server.
              <br /> d. Knowingly or negligently use Escrow in a way that abuses
              or disrupts our networks or any other service Escrow provides.
              <br /> e. Use Escrow to transmit or engage in any harassing,
              indecent, obscene, fraudulent, or unlawful activities.
              <br /> f. Use Escrow in violation of any applicable laws or
              regulations.
              <br /> g. Use Escrow in conjunction with sending unauthorized
              advertising or spam.
              <br /> h. Harvest, collect, or gather user data without the user{"'"}s
              consent.
              <br /> i. Use Escrow in a manner that may infringe the privacy,
              intellectual property rights, or other rights of third parties.
            </Text>
          </Container>
          <Container minWidth={{ base: "100%", md: "80%", lg: "70%" }}>
            <Text fontSize={"18px"} fontWeight={600}>
              2. Intellectual Property
            </Text>
            <Text fontSize={"15px"} marginTop={"8px"}>
              The intellectual property in the materials contained in Escrow is
              owned by or licensed to Escrow and is protected by applicable
              copyright and trademark law. We grant our users permission to
              download one copy of the materials for personal, non-commercial
              transitory use. This constitutes the grant of a license, not a
              transfer of title. This license shall automatically terminate if
              you violate any of these restrictions or the Terms of Service, and
              may be terminated by Escrow at any time.
            </Text>
          </Container>
          <Container minWidth={{ base: "100%", md: "80%", lg: "70%" }}>
            <Text fontSize={"18px"} fontWeight={600}>
              3. Liability
            </Text>
            <Text fontSize={"15px"} marginTop={"8px"}>
              a. Escrow and its operators make no warranties, expressed or
              implied, regarding the accuracy, reliability, or fitness for a
              particular purpose of the materials and services provided by
              Escrow.
              <br />
              b. In no event shall Escrow or its operators be liable for any
              consequential loss suffered or incurred by you or any third party
              arising from the use or inability to use Escrow, even if Escrow or
              an authorized representative has been notified, orally or in
              writing, of the possibility of such damage.
            </Text>
          </Container>
          <Container minWidth={{ base: "100%", md: "80%", lg: "70%" }}>
            <Text fontSize={"18px"} fontWeight={600}>
              4. Accuracy of Materials
            </Text>
            <Text fontSize={"15px"} marginTop={"8px"}>
              The materials appearing on Escrow are not comprehensive and are
              for general information purposes only. Escrow does not warrant or
              make any representations concerning the accuracy, likely results,
              or reliability of the use of the materials on this website, or
              otherwise relating to such materials or on any resources linked to
              this website.
            </Text>
          </Container>
          <Container minWidth={{ base: "100%", md: "80%", lg: "70%" }}>
            <Text fontSize={"18px"} fontWeight={600}>
              5. Links
            </Text>
            <Text fontSize={"15px"} marginTop={"8px"}>
              Escrow may provide links to external websites for reference
              purposes. Escrow is not responsible for the contents of any such
              linked site. The inclusion of any link does not imply endorsement,
              approval, or control by Escrow of the site. Use of any such linked
              site is at your own risk, and we strongly advise you to make your
              own investigations with respect to the suitability of those sites.
            </Text>
          </Container>
          <Container minWidth={{ base: "100%", md: "80%", lg: "70%" }}>
            <Text fontSize={"18px"} fontWeight={600}>
              6. Right to Terminate
            </Text>
            <Text fontSize={"15px"} marginTop={"8px"}>
              Escrow reserves the right to suspend or terminate your right to
              use its services and terminate these Terms of Service immediately
              upon written notice to you for any breach of these Terms of
              Service.
            </Text>
          </Container>
          <Container minWidth={{ base: "100%", md: "80%", lg: "70%" }}>
            <Text fontSize={"18px"} fontWeight={600}>
              7. Severance
            </Text>
            <Text fontSize={"15px"} marginTop={"8px"}>
              Any term of these Terms of Service which is wholly or partially
              void or unenforceable is severed to the extent that it is void or
              unenforceable. The validity of the remainder of these Terms of
              Service is not affected.
            </Text>
          </Container>
          <Container minWidth={{ base: "100%", md: "80%", lg: "70%" }}>
            <Text fontSize={"18px"} fontWeight={600}>
              8. Governing Law
            </Text>
            <Text fontSize={"15px"} marginTop={"8px"}>
              These Terms of Service are governed by and construed in accordance
              with the laws of [Jurisdiction in which Escrow operates]. You
              irrevocably submit to the exclusive jurisdiction of the courts in
              that State or location.
            </Text>
          </Container>
          <Container minWidth={{ base: "100%", md: "80%", lg: "70%" }}>
            <Text fontSize={"18px"} fontWeight={600}>
              9. Disclaimer of Liability for Scams and Illegal Activity
            </Text>
            <Text fontSize={"15px"} marginTop={"8px"}>
              a. No Liability for Scams: Escrow is not responsible for verifying
              the legitimacy of transactions or services facilitated through its
              platform. Users are solely responsible for conducting their own
              due diligence and assessing the trustworthiness of the parties
              involved. Escrow shall not be liable for any losses, damages, or
              harm resulting from scams, fraudulent transactions, or
              misrepresentation by any user or third party.
              <br /> b. No Liability for Illegal Activity: Escrow strictly
              prohibits the use of its services for any illegal activities.
              Users engaging in illegal activities while using Escrow will be
              subject to legal action, and Escrow will cooperate fully with law
              enforcement agencies. Escrow disclaims all liability for any legal
              consequences arising from illegal activities conducted through its
              platform. By using Escrow, you acknowledge and agree that Escrow
              is not liable for scams, fraudulent activities, or illegal actions
              carried out by users or third parties, and you assume all risks
              associated with such activities. By using Escrow, you acknowledge
              that you have read, understood, and agreed to these Terms. These
              Terms are a legally binding agreement between you and Escrow, so
              please read them carefully.
            </Text>
          </Container>
        </Container>
      </VStack> */}
    </MainFrame>
  );
}
