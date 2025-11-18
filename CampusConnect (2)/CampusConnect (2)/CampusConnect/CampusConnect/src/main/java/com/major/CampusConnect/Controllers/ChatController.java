package com.major.CampusConnect.Controllers;



import com.major.CampusConnect.model.Message;
import com.major.CampusConnect.repos.MessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;

@Controller
public class ChatController {

    @Autowired
    private MessageRepository messageRepository;

    // Handles incoming messages from /app/sendMessage
    @MessageMapping("/sendMessage")
    @SendTo("/topic/messages") // broadcast to all subscribers
    public Message sendMessage(Message message) {
        Message saved = new Message(
                message.getSender(),
                message.getReceiver(),
                message.getContent());
        messageRepository.save(saved);
        return saved;
    }
}
