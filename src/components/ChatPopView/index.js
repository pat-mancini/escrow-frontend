import {
  Box,
  IconButton,
  Popover,
  PopoverArrow,
  PopoverBody,
  PopoverContent,
  PopoverHeader,
  PopoverTrigger,
  Text,
  Tooltip,
} from "@chakra-ui/react";
import React, { useEffect, useState, useRef } from "react";
import { BsChatRightText } from "react-icons/bs";

export default function ChatPopView({
  fontSize = 20,
  ml = "-8px",
  color = "",
  ...props
}) {
  const [isTooltipShow, setIsTooltipShow] = useState(false);
  const [isPopoverShow, setIsPopoverShow] = useState(false);

  const onMouseEnter = () => {
    if (isPopoverShow == false) {
      setIsTooltipShow(true);
    }
  }

  const onMouseLeave = () => {
    if (isPopoverShow == false) {
      setIsTooltipShow(false);
    }
  }

  const onOpenPopoverShow = () => {
    setIsPopoverShow(true);
    setIsTooltipShow(false);
  }
  return (
    <>
      <Popover
        placement={`top-start`}
        onOpen={() => onOpenPopoverShow()}
        onClose={() => setIsPopoverShow(false)}
        isOpen={isPopoverShow}
      >
        <Tooltip
          hasArrow
          label={
            <Text textColor={"black"} paddingLeft={"12px"} paddingY={"8px"}>
              Hey have any questions? our reps are here 24
              <span className="font-light">/</span>7
            </Text>
          }
          placement="left-start"
          className="font-united-kingdom-regular w-[240px]"
          bgColor={"white"}
          isOpen={isTooltipShow}
        >
          <Box
            position={"absolute"}
            className="right-[5%] bottom-[5%] w-[60px] h-[60px]"
          >
            <PopoverTrigger>
              <IconButton
                _hover={{
                  boxShadow: "0px 0px 26px 10px rgba(0, 213, 75, 0.8)",
                }}
                className="!bg-[#EB00FF]  !w-[60px] !h-[60px]"
                icon={
                  <BsChatRightText
                    color="white"
                    size={35}
                    className="mt-[8px]"
                  />
                }
                marginLeft={"2px"}
                fontSize={20}
                borderRadius={"full"}
                aria-label="Chat Button"
                onMouseEnter={() => onMouseEnter()}
                onMouseLeave={() => onMouseLeave()}
              />
            </PopoverTrigger>
          </Box>
        </Tooltip>
        <PopoverContent
          width={"150px"}
          height={"200px"}
          borderColor={"white"}
          color="white"
        >
          <PopoverHeader
            pb={"2px"}
            fontSize={"sm"}
            border={"0"}
            className="uppercase"
          >
            title
          </PopoverHeader>
          <PopoverBody fontSize={"xs"} className="text-gray-400" pt={0}>
            contents
          </PopoverBody>
        </PopoverContent>
      </Popover>
    </>
  );
}
