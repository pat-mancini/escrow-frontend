import { Box, Button, HStack, Input } from "@chakra-ui/react";
import React, { useEffect, useState, useRef, useCallback } from "react";
import SendbirdChat from "@sendbird/chat";
import { SENDBIRD_APP_ID } from "@/common/constants";
import {
  GroupChannelModule,
} from "@sendbird/chat/groupChannel";
import { useAccount } from "wagmi";
import SBProvider from '@sendbird/uikit-react/SendbirdProvider'
import CustomSB from "./CustomSB";

export default function ChatWithSendBird({
  roomID = "",
  walletInfo,
  ...props
}) {
  const [channel, setChannel] = useState("");
  const [msg, setMsg] = useState("");
  const { address, status } = useAccount();
  const [sendBird, setSendBird] = useState(null);

  useEffect(() => {
    async function initializeSendBirdChat() {
      try {
        const sendbirdChat = await SendbirdChat.init({
          appId: SENDBIRD_APP_ID,
          localCacheEnabled: true,
          modules: [new GroupChannelModule()],
        });

        setSendBird(sendbirdChat);
        console.log("successfully initialized");
      } catch (e) {
        console.log("error initializing Sendbird", e);
      }
    }

    initializeSendBirdChat();
  }, []);

  const createChannel = async () => {
    if (roomID == "" || sendBird == null || walletInfo.creator == "" || walletInfo.signer == "") {
      return;
    }
    let ch = null;
    try {
      console.log("walletid, roomid, sendBird", roomID, sendBird);

      await sendBird.connect(address);

      ch = await sendBird.groupChannel.getChannel(roomID);
      console.log("channel", ch);
    } catch (e) {
      console.log("create Channel", e);
    }
    if (ch == null) { //groupChannel.getChannel function failed if roomID channel is not created in this case create the channel
      const params = {
        name: roomID,
        channelUrl: roomID,
        invitedUserIds: [walletInfo.creator, walletInfo.signer],
        operatorUserIds: [walletInfo.creator, walletInfo.signer],
        isDistinct: false
      };

      ch = await sendBird.groupChannel.createChannel(params);
    }
    console.log("channel", ch);
    setChannel(ch);
    
  };
  useEffect(() => {
    createChannel();
  }, [sendBird, walletInfo]);

  return (
    <Box>
      <Button onClick={() => onChatHandle()}>Chat</Button>
      {/* <HStack marginTop={"10px"}> */}
          <SBProvider appId={SENDBIRD_APP_ID} theme="dark" userId={address} nickname={address}>
              <CustomSB currentChannelUrl={channel.url}/>
          </SBProvider>
      {/* </HStack> */}
    </Box>
  );
}
