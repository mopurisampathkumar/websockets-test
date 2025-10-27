package com.chatapp.backend;

import org.springframework.context.annotation.Configuration;
import org.springframework.messaging.simp.config.MessageBrokerRegistry;
import org.springframework.web.socket.config.annotation.EnableWebSocketMessageBroker;
import org.springframework.web.socket.config.annotation.StompEndpointRegistry;
import org.springframework.web.socket.config.annotation.WebSocketMessageBrokerConfigurer;

@Configuration
@EnableWebSocketMessageBroker // Enables STOMP over WebSocket
public class WebSocketConfig implements WebSocketMessageBrokerConfigurer {

    @Override
    public void configureMessageBroker(MessageBrokerRegistry config) {
        // Enable a simple in-memory broker
        // Messages from the server to clients will go to destinations prefixed with /topic
        config.enableSimpleBroker("/topic");

        // Prefix for client-to-server messages
        // Messages from clients will be routed to @MessageMapping methods in controllers
        // prefixed with /app (e.g., /app/chat.sendMessage)
        config.setApplicationDestinationPrefixes("/app");
    }

    @Override
    public void registerStompEndpoints(StompEndpointRegistry registry) {
        // Registers the WebSocket endpoint clients will use to connect.
        // The URL for the client will be ws://localhost:8080/ws-chat
        // `withSockJS()` provides fallback options for browsers that don't support WebSockets.
        registry.addEndpoint("/ws-chat")
                .setAllowedOriginPatterns("*") // Allow all origins for simplicity in dev
                .withSockJS();
    }
}