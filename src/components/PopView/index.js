import { IconButton, Popover, PopoverArrow, PopoverBody, PopoverContent, PopoverHeader, PopoverTrigger } from "@chakra-ui/react";
import React, { useEffect, useState, useRef } from "react";
import { AiOutlineInfoCircle } from "react-icons/ai";


export default function PopView({ contents, title, placement, fontSize = 20, ml = "-8px", color = "" }) {
  return (
    <>
      <Popover placement={`${placement ? placement : ""}`}>        
        <PopoverTrigger>
          <IconButton style={{}} height={"20px"} mb={"4px"} ml={ml} icon={<AiOutlineInfoCircle color={color} />} fontSize={fontSize} colorScheme="blackAlpha"></IconButton>
        </PopoverTrigger>
        <PopoverContent width={"150px"} backgroundColor={"black"} borderColor={"white"} color="white">
          <PopoverArrow bg={"black"} />
          <PopoverHeader pb={"2px"} fontSize={"sm"} border={'0'} className="uppercase font-united-kingdom-regular">
            {title}
          </PopoverHeader>
          <PopoverBody fontSize={"xs"} className="text-gray-400" pt={0}>
            {contents}
          </PopoverBody>
        </PopoverContent>
      </Popover>
    </>
  );
}
