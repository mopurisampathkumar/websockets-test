package com.chatapp.backend;

import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;

@Controller
public class ChatController {

    // This method handles messages sent to /app/chat.sendMessage
    @MessageMapping("/chat.sendMessage")
    // The return value of this method is sent to /topic/publicChatRoom
    @SendTo("/topic/publicChatRoom")
    public ChatMessage sendMessage(@Payload ChatMessage chatMessage) {
        return chatMessage;
    }

    // This method handles messages sent to /app/chat.addUser
    @MessageMapping("/chat.addUser")
    // The return value is sent to /topic/publicChatRoom
    @SendTo("/topic/publicChatRoom")
    public ChatMessage addUser(@Payload ChatMessage chatMessage) {
        chatMessage.setType(ChatMessage.MessageType.JOIN);
        return chatMessage;
    }
}