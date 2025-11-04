import React, { useEffect, useState } from 'react';
import Stack from '@mui/material/Stack';
import SingleMessage from './SingleMessage';
import Container from '@mui/material/Container';

const SERVER_INTERMEDIATE_WS_URL = 'ws://localhost'
const SERVER_INTERMEDIATE_WS_PORT = 7070

const DisplayChat = ({ maxMessages }) => {

  const [messages, setMessages] = useState(new Array(maxMessages));

  useEffect(() => {
    const socket = new WebSocket(`${SERVER_INTERMEDIATE_WS_URL}:${SERVER_INTERMEDIATE_WS_PORT}`);

    socket.onmessage = (event) => {
      const newMessage = JSON.parse(event.data);

      setMessages((prevMessages) => {
        const updatedMessages = [...prevMessages, newMessage];
        return updatedMessages.slice(-maxMessages);
      });
    };

    return () => {
      socket.close(); 
    };
  }, [maxMessages]);

  return (
    <Container>
      <Stack spacing={1}>
          {messages.filter(Boolean).map((msg, index) => (
            <SingleMessage message={msg} key={index}/>
          ))}
      </Stack>
    </Container>
  )
}

export default DisplayChat