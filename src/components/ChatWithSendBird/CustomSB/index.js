import React, { useState } from "react";

import SBConversation from "@sendbird/uikit-react/Channel";
import { Box } from "@chakra-ui/react";

export default function CustomSB({ currentChannelUrl }) {
  return (
    <Box className="flex-1 relative w-[100%] h-[100%]">
      <SBConversation channelUrl={currentChannelUrl} renderChannelHeader={()=> <></>}/>
    </Box>
  );
}
