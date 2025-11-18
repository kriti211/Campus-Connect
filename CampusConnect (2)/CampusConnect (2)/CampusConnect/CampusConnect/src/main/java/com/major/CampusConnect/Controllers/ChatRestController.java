package com.major.CampusConnect.Controllers;



import com.major.CampusConnect.model.Message;
import com.major.CampusConnect.repos.MessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/chat")
public class ChatRestController {

    @Autowired
    private MessageRepository messageRepository;

    @GetMapping("/{user1}/{user2}")
    public List<Message> getChatHistory(@PathVariable String user1, @PathVariable String user2) {
        return messageRepository.findBySenderAndReceiverOrReceiverAndSender(user1, user2, user1, user2);
    }
}
