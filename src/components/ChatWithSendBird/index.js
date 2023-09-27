import { Box, Button, HStack, Input } from "@chakra-ui/react";
import React, { useEffect, useState, useRef, useCallback } from "react";
import SendbirdChat from "@sendbird/chat";
import { SENDBIRD_APP_ID } from "@/common/constants";
import {
  GroupChannelFilter,
  GroupChannelModule,
  MessageCollectionInitPolicy,
  MessageFilter,
} from "@sendbird/chat/groupChannel";
import { useAccount } from "wagmi";

export default function ChatWithSendBird({
  roomID = "",
  walletInfo,
  ...props
}) {
  const [channel, setChannel] = useState(null);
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

    const messageFilter = new MessageFilter();

    const collection = ch.createMessageCollection({
      filter: messageFilter,
      startingPoint: Date.now(),
      limit: 100,
    });

    collection.setMessageCollectionHandler(messageHandlers);
    collection
      .initialize(MessageCollectionInitPolicy.CACHE_AND_REPLACE_BY_API)
      .onCacheResult(onCacheResult)
      .onApiResult(onApiResult);

    setChannel(ch);
    
  };
  useEffect(() => {
    createChannel();
  }, [sendBird, walletInfo]);

  const onCacheResult = (err, messages) => {};
  const onApiResult = (err, messages) => {};

  const messageHandlers = {
    onMessagesAdded: (context, channel, messages) => {
      console.log("message added");
    },
    onMessagesUpdated: (context, channel, messages) => {
      console.log("message updated");
    },
    onMessagesDeleted: (context, channel, messageIds, messages) => {
      console.log("messages deleted");
    },
    onHugeGapDetected: () => {
      console.log("messages deleted");
    },
    onChannelUpdated: (context, channel) => {
      console.log("channel updated");
    },
    onChannelDeleted: (context, channelUrl) => {
      console.log("channel deleted");
    },
    onHugeGapDetected: () => {
      console.log("huge gap detected");
    },
  };

  const onChatHandle = () => {
    setupChannel();
  };
  const submitMessage = () => {
    const msgParam = {
      message: msg,
    };
    channel
      .sendUserMessage(msgParam)
      .onSucceeded((message) => {
        console.log(message);
        console.log("success");
      })
      .onFailed((err) => {
        console.log(err);
        console.log("failed");
      });
  };
  return (
    <Box>
      <Button onClick={() => onChatHandle()}>Chat</Button>
      <HStack marginTop={"10px"}>
        <Input
          textAlign={"right"}
          color={"white"}
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              submitMessage();
            }
          }}
        />
        <Button
          className={`uppercase pt-[6px]`}
          variant={"outline"}
          colorScheme="green"
          onClick={() => submitMessage()}
        >
          Send
        </Button>
      </HStack>
    </Box>
  );
}
