import { IconButton, Popover, PopoverArrow, PopoverBody, PopoverContent, PopoverHeader, PopoverTrigger } from "@chakra-ui/react";
import React, { useEffect, useState, useRef } from "react";
import { AiOutlineInfoCircle } from "react-icons/ai";


export default function PopView({ contents, title, placement }) {
  return (
    <>
      <Popover placement={`${placement ? placement : ""}`}>
        <PopoverTrigger>
          <IconButton className="!h-[20px] !mb-[6px] !ml-[-6px]" icon={<AiOutlineInfoCircle />} fontSize={20} colorScheme="blackAlpha"></IconButton>
        </PopoverTrigger>
        <PopoverContent backgroundColor={"black"} borderColor={"white"} color="white">
          <PopoverArrow bg={"black"} />
          <PopoverHeader pt={4} border={'0'} className="uppercase">
            {title}
          </PopoverHeader>
          <PopoverBody>
            {contents}
          </PopoverBody>
        </PopoverContent>
      </Popover>
    </>
  );
}
