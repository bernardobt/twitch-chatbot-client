import React from 'react'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';

const SingleMessage = ({message}) => {

  // message format:
  // {
  //     type: 'chat_message',
  //     content: {
  //         channel: data.payload.event.broadcaster_user_login,
  //         user: data.payload.event.chatter_user_login,
  //         message: data.payload.event.message.text
  //     }
  // }

  return (
    <Card variant="outlined" >
        <CardContent>
            <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }}>
                {message.content.user}
            </Typography>

            <Typography variant="body2">
                {message.content.message}
            </Typography>
        </CardContent>
    </Card>
    
    
  )
}

export default SingleMessage