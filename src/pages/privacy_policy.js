import React, { useEffect, useState, useRef } from "react";
import MainFrame from "@/layouts/Main";
import { Container, Heading, Text, VStack } from "@chakra-ui/react";

export default function TermsOfService() {
  return (
    <MainFrame>
      {/* <VStack
        className="main-content w-[80%] mx-auto overflow-y-scroll"
        alignItems={"center"}
        textColor={"white"}
        gap={"20px"}
      >
        <Container marginY={"24px"} className="overflow-y-scroll">
          <Container minWidth={{ base: "100%", md: "80%", lg: "70%" }}>
            <Heading fontSize={"40px"}>Privacy policy</Heading>
          </Container>

          <Container minWidth={{ base: "100%", md: "80%", lg: "70%" }}>
            <Text fontSize={"18px"} fontWeight={600}>
              Last Updated: September 18, 2023
            </Text>
            <Text fontSize={"15px"} marginTop={"8px"}>
              At Escrow Protocol ({"\""}Escrow,{"\""} {"\""}we,{"\""} {"\""}us,{"\""} or {"\""}our{"\""}), we value your
              privacy and are committed to protecting your personal information.
              This Privacy Policy explains how we collect, use, disclose, and
              safeguard your personal data when you access or use our services.
              By using Escrow, you consent to the practices described in this
              Privacy Policy.
            </Text>
          </Container>
          <Container minWidth={{ base: "100%", md: "80%", lg: "70%" }}>
            <Text fontSize={"18px"} fontWeight={600}>
              1. Information We Collect
            </Text>
            <Text fontSize={"15px"} marginTop={"8px"}>
              a. Personal Information: When you use Escrow, we may collect
              personal information such as your name, email address, contact
              information, and payment details when necessary to facilitate
              transactions.
              <br /> b. Transaction Data: We collect transaction information,
              including details about the parties involved, transaction amount,
              and date and time of the transaction.
              <br /> c. Usage Information: We may collect information about how
              you interact with Escrow, including your IP address, device
              information, browser type, and pages visited.
              <br /> d. Cookies: We use cookies and similar tracking
              technologies to enhance your user experience and collect
              information about your preferences and activities on our platform.
              We do not collect KYC Information: Please note that we do not
              collect Know Your Customer (KYC) information, as we do not require
              it for the use of our services. We respect your privacy and only
              collect the information necessary to facilitate and secure your
              transactions.
            </Text>
          </Container>
          <Container minWidth={{ base: "100%", md: "80%", lg: "70%" }}>
            <Text fontSize={"18px"} fontWeight={600}>
              2. How We Use Your Information
            </Text>
            <Text fontSize={"15px"} marginTop={"8px"}>
              a. Transaction Facilitation: We use your personal information to
              facilitate and process transactions, including holding and
              disbursing funds on your behalf as a trusted middleman.
              <br /> b. Customer Support: We may use your information to respond
              to your inquiries, provide customer support, and address any
              issues related to your use of Escrow.
              <br /> c. Improvement of Services: We analyze usage patterns and
              feedback to improve our services, enhance user experience, and
              develop new features.
              <br /> d. Legal Compliance: We may use your information to comply
              with legal obligations, enforce our Terms of Service, and protect
              the rights, safety, and security of our users and Escrow.
            </Text>
          </Container>
          <Container minWidth={{ base: "100%", md: "80%", lg: "70%" }}>
            <Text fontSize={"18px"} fontWeight={600}>
              3. Data Security
            </Text>
            <Text fontSize={"15px"} marginTop={"8px"}>
              We implement industry-standard security measures to protect your
              personal information from unauthorized access, disclosure,
              alteration, and destruction. While we strive to safeguard your
              data, please note that no method of transmission over the internet
              or electronic storage is entirely secure. You are responsible for
              keeping your account credentials confidential.
            </Text>
          </Container>
          <Container minWidth={{ base: "100%", md: "80%", lg: "70%" }}>
            <Text fontSize={"18px"} fontWeight={600}>
              4. Data Sharing
            </Text>
            <Text fontSize={"15px"} marginTop={"8px"}>
              a. Service Providers: We may share your information with trusted
              third-party service providers who assist us in delivering and
              maintaining our services. b. Legal Requirements: We may disclose
              your information when required by law, court order, or government
              request, or to protect our legal rights or the safety of our
              users.
            </Text>
          </Container>
          <Container minWidth={{ base: "100%", md: "80%", lg: "70%" }}>
            <Text fontSize={"18px"} fontWeight={600}>
              5. Third-Party Links
            </Text>
            <Text fontSize={"15px"} marginTop={"8px"}>
              Escrow may contain links to third-party websites or services. We
              do not endorse or control these third-party websites, and their
              privacy practices may differ from ours. We encourage you to review
              the privacy policies of these websites before providing any
              personal information.
            </Text>
          </Container>
          <Container minWidth={{ base: "100%", md: "80%", lg: "70%" }}>
            <Text fontSize={"18px"} fontWeight={600}>
              6. Data Retention
            </Text>
            <Text fontSize={"15px"} marginTop={"8px"}>
              We will retain your personal information for as long as necessary
              to fulfill the purposes for which it was collected, unless a
              longer retention period is required by law.
            </Text>
          </Container>
          <Container minWidth={{ base: "100%", md: "80%", lg: "70%" }}>
            <Text fontSize={"18px"} fontWeight={600}>
              7. Children{"'"}s Privacy
            </Text>
            <Text fontSize={"15px"} marginTop={"8px"}>
              Escrow is not intended for children under the age of 18. We do not
              knowingly collect personal information from individuals under 18
              years of age. If you believe that we have inadvertently collected
              personal information from a child, please contact us, and we will
              promptly delete the information.
            </Text>
          </Container>
          <Container minWidth={{ base: "100%", md: "80%", lg: "70%" }}>
            <Text fontSize={"18px"} fontWeight={600}>
              8. Changes to this Privacy Policy
            </Text>
            <Text fontSize={"15px"} marginTop={"8px"}>
              We may update this Privacy Policy from time to time to reflect
              changes in our practices or for legal and regulatory reasons. The
              revised policy will be posted on our website, and the date of the
              latest revision will be indicated.
            </Text>
          </Container>
          <Container minWidth={{ base: "100%", md: "80%", lg: "70%" }}>
            <Text fontSize={"18px"} fontWeight={600}>
              9. Contact Us
            </Text>
            <Text fontSize={"15px"} marginTop={"8px"}>
              If you have any questions, concerns, or requests regarding this
              Privacy Policy or how we handle your personal information, please
              contact us at
            </Text>
          </Container>
          <Container minWidth={{ base: "100%", md: "80%", lg: "70%" }}>
            <Text fontSize={"15px"} marginTop={"8px"}>
              By using Escrow, you acknowledge that you have read, understood,
              and agreed to this Privacy Policy. Your continued use of Escrow
              signifies your acceptance of any changes made to this policy.
            </Text>
          </Container>
        </Container>
      </VStack> */}
    </MainFrame>
  );
}
