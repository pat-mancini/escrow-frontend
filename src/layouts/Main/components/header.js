import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import {
  Box,
  Button,
  Container,
  Flex,
  HStack,
  IconButton,
  Popover,
  PopoverArrow,
  PopoverBody,
  PopoverContent,
  PopoverTrigger,
  Spacer,
  Text,
  VStack,
  Wrap,
} from "@chakra-ui/react";
import { FaTwitter, FaTelegram, FaWallet } from "react-icons/fa";
import Twitter from "@/assets/images/twitter.svg";
import Logo from "@/assets/images/logo.png";
import Image from "next/image";
import { useAccount, useConnect, useDisconnect, useWalletClient } from "wagmi";
import { InjectedConnector } from "wagmi/connectors/injected";
import { MetaMaskConnector } from "@wagmi/core/connectors/metaMask";
import { mainnet, goerli, polygonMumbai } from "@wagmi/core/chains";
import { TELEGRAM_LINK, TWITTER_LINK, LITEPAPER_LINK } from "@/common/constants";

const Header = ({ showAnnounceBar, ...props }) => {
  const { address, isConnected } = useAccount();
  const [menuOpen, setMenuOpen] = useState(false);
  const [path, setPath] = useState(false);
  const { isIdle, data, error, isError } = useWalletClient();
  const [activeDisconnect, setActiveDisconnect] = useState(false);
  const { connect } = useConnect({
    connector: new MetaMaskConnector({
      chains: [mainnet, goerli, polygonMumbai],
    }),
    chainId: polygonMumbai.id
  });

  const onMenuClicked = () => {
    setMenuOpen(!menuOpen);
  };
  const { disconnect } = useDisconnect();
  const router = useRouter();

  const openTelegramLink = () => {
    window.open(TELEGRAM_LINK, "_blank");
  };

  const openTwitterLink = () => {
    window.open(TWITTER_LINK, "_blank");
  };

  const openLitePaperLink = () => {
    window.open(TWITTER_LINK, "_blank");
  };

  useEffect(() => {
    setPath(router.route);
  }, []);

  useEffect(() => {
    if (isIdle && activeDisconnect == false) {
      connect();
    }
  }, [isIdle]);

  return (
    <div className="w-full">
      {showAnnounceBar && (
        <Flex
          className="announcement-bar bg-[#EB00FF] font-united-kingdom-regular"
          textColor={"white"}
          justifyContent={"center"}
          alignItems={"center"}
        >
          <Text
            textAlign={"center"}
            fontSize={{ base: "10px", md: "10px", xl: "10px" }}
          >
            ESCROW IS CURRENTLY STILL IN BETA! PLEASE REACHOUT TO OUR{" "}
            <Link href={""} className="text-black">
              TELEGRAM
            </Link>{" "}
            FOR ANY SUPPORT
          </Text>
        </Flex>
      )}
      <Flex
        className="header container mx-auto uppercase relative px-[16px] lg:px-0"
        color="white"
        fontSize="2xl"
      >
        <HStack paddingRight={12} onClick={() => router.push("/")}>
          <Image src={Logo} alt="Logo" className="w-[40px]" />
          <Text className="font-united-kingdom-regular cursor-pointer">
            Escrow
          </Text>
        </HStack>
        <HStack display={{ base: "none", lg: "flex" }}>
          <HStack spacing={12} className="mt-[4px]" fontSize={"20px"}>
            <Link href={"/"}>
              <Text
                className="font-united-kingdom-regular cursor-pointer hover:text-[#EB00FF] hover:underline capitalize"
                fontWeight={600}
              >
                Home
              </Text>
            </Link>
            <Link href={"/faq"}>
              <Text
                className="font-united-kingdom-regular cursor-pointer hover:text-[#EB00FF] hover:underline capitalize"
                fontWeight={600}
              >
                Faq
              </Text>
            </Link>
            <Link href={LITEPAPER_LINK} target="_blank">
              <Text
                className="font-united-kingdom-regular cursor-pointer hover:text-[#EB00FF] hover:underline capitalize"
                fontWeight={600}
              >
                Litepaper
              </Text>
            </Link>
          </HStack>
        </HStack>
        <Spacer />

        <HStack spacing={6} display={{ base: "none", lg: "flex" }}>
          <IconButton
            aria-label="Telegram"
            icon={<FaTelegram />}
            fontSize={30}
            colorScheme="whiteAlpha"
            backgroundColor="transparent"
            onClick={() => openTelegramLink()}
          />
          <IconButton
            aria-label="Twitter"
            icon={
              <Image
                className="w-[26px] h-[26px]"
                src={Twitter}
                alt="twitter"
              />
            }
            fontSize={30}
            colorScheme="whiteAlpha"
            backgroundColor="transparent"
            onClick={() => openTwitterLink()}
          />
          {isConnected == false ? (
            <Button
              className={`uppercase`}
              variant={"outline"}
              borderRadius={"10px"}
              colorScheme="green"
              width={40}
              height={12}
              onClick={() => {
                setActiveDisconnect(false);
                connect();
              }}
            >
              Connect
            </Button>
          ) : (
            <Flex
              as="div"
              className="!border-[#EB00FF]"
              border={"2px"}
              width={40}
              height={12}
              borderRadius={"full"}
              alignItems={"center"}
            >
              <Popover>
                <PopoverTrigger>
                  <IconButton
                    _hover={{
                      boxShadow: "0px 0px 26px 10px rgba(0, 213, 75, 0.8)",
                    }}
                    className="!bg-[#EB00FF]"
                    icon={<FaWallet color="white" />}
                    marginLeft={"2px"}
                    fontSize={20}
                    borderRadius={"full"}
                  ></IconButton>
                </PopoverTrigger>
                <PopoverContent
                  bgColor={"black"}
                  width={"120px"}
                  borderRadius={"16px"}
                >
                  <PopoverArrow bgColor={"black"} />
                  <PopoverBody className="lowercase" padding={0}>
                    <Button
                      width={"full"}
                      borderRadius={"16px"}
                      borderBottomRadius={0}
                      colorScheme="green"
                      variant={"ghost"}
                      onClick={() => {
                        setActiveDisconnect(true);
                        disconnect();
                      }}
                    >
                      Disconnect
                    </Button>
                    <div className="w-full h-[1px] bg-white" />
                    <Button
                      width={"full"}
                      borderRadius={"16px"}
                      borderTopRadius={0}
                      colorScheme="green"
                      variant={"ghost"}
                      onClick={() => router.push("/escrows")}
                    >
                      Escrows
                    </Button>
                  </PopoverBody>
                </PopoverContent>
              </Popover>
              <Text className="font-light pt-[4px] pl-[8px]" fontSize={"18px"}>
                ...{address.slice(-4)}
              </Text>
            </Flex>
          )}
        </HStack>

        <Box
          className={`mobile-button ${menuOpen ? "active" : ""}`}
          display={{ base: "block", lg: "none" }}
          onClick={() => onMenuClicked()}
        >
          <span></span>
        </Box>
      </Flex>

      <div className={`${menuOpen ? "show-menu" : "hide-menu"} relative z-50`}>
        <div
          className={`mobile-button  ${menuOpen ? "active" : ""}`}
          onClick={() => onMenuClicked()}
        >
          <span></span>
        </div>
        <VStack mt={"100px"} color={"white"} gap={"24px"}>
          <Link href={"/"}>
            <Text
              className={`font-united-kingdom-regular cursor-pointer ${
                path == "/" ? "text-black underline" : ""
              }`}
              fontSize={"32px"}
            >
              Home
            </Text>
          </Link>
          <Link href={"/faq"}>
            <Text
              className={`font-united-kingdom-regular cursor-pointer ${
                path == "/faq" ? "text-black underline" : ""
              }`}
              fontSize={"32px"}
            >
              FAQ
            </Text>
          </Link>
          <Link href={LITEPAPER_LINK} target="_blank">
            <Text
              className={`font-united-kingdom-regular cursor-pointer ${
                path == "/support" ? "text-black underline" : ""
              }`}
              fontSize={"32px"}
            >
              Litepaper
            </Text>
          </Link>
        </VStack>
        <HStack justifyContent={"center"} mt={"32px"} gap={"32px"}>
          <IconButton
            aria-label="Telegram"
            icon={<FaTelegram />}
            fontSize={40}
            colorScheme="whiteAlpha"
            backgroundColor="transparent"
            onClick={() => openTelegramLink()}
          />
          <IconButton
            aria-label="Twitter"
            icon={
              <Image
                className="w-[36px] h-[36px]"
                src={Twitter}
                alt="twitter"
              />
            }
            fontSize={40}
            colorScheme="whiteAlpha"
            backgroundColor="transparent"
            onClick={() => openTwitterLink()}
          />
        </HStack>
        <Container position={"absolute"} className="bottom-[24px]">
          <Flex
            alignItems={"center"}
            color={"white"}
            justifyContent={"center"}
            display={{ base: "flex", sm: "none" }}
          >
            <Text
              maxWidth={"700px"}
              paddingX={"4"}
              fontSize={"14px"}
              textAlign={"center"}
            >
              Escrow is a secure and neutral intermediary platform that holds
              and disburses funds on behalf of two parties involved in a
              transaction or service agreement, ensuring a trustworthy and
              transparent process.
            </Text>
          </Flex>
          <HStack
            justifyContent={"center"}
            textColor={"white"}
            display={{ base: "flex", sm: "none" }}
          >
            <Link href={"/terms_of_service"}>
              <Text className="underline" fontSize={"14px"}>
                Terms of service
              </Text>
            </Link>
            <Link href={"/privacy_policy"}>
              <Text className="underline" fontSize={"14px"}>
                Privacy Policy
              </Text>
            </Link>
          </HStack>
        </Container>
      </div>
    </div>
  );
};

export default Header;
