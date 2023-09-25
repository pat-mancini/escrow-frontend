import React, { useEffect, useRef } from "react";
import Avatar from "@/components/Avatar";
import { Box } from "@chakra-ui/react";

function ConversationItem({ right, content, username }) {
    if (right) {
        return (
            <div className='w-full flex justify-end'>
                <div className='flex gap-3 justify-end'>
                    <div className='max-w-[65%] bg-violet-500 p-3 bg-[#3b82f6] text-sm rounded-xl rounded-br-none'>
                        <p className='text-white'>{content}</p>
                    </div>
                    <div className='mt-auto'>
                        <Avatar>{username}</Avatar>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className='flex gap-3 w-full'>
            <div className='mt-auto'>
                <Avatar color='rgb(245 158 11)'>{username}</Avatar>
            </div>
            <div className='max-w-[65%] bg-[#f59e0b] text-white p-3 text-sm rounded-xl rounded-bl-none'>
                <p>{content}</p>
            </div>
        </div>
    )
}

export default function Conversation({ data, auth, users }) {
    const ref = useRef(null);

    useEffect(() => {
        ref.current?.scrollTo(0, ref.current.scrollHeight)
    }, [data]);

    return (
        <Box width={{base:"100%", md:"460px"}} className='min-h-[300px] max-h-[300px] p-4 space-y-4 overflow-auto border-white border-[1px] rounded-lg' ref={ref}>
            {
                data.map((item, index) => {
                    return <ConversationItem
                        right={item.user_id === auth}
                        content={item.content}
                        username={item.user_id}
                        key={index} />
                })
            }
        </Box>
    )
}
