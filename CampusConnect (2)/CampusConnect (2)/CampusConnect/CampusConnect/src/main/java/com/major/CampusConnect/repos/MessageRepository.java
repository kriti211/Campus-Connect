package com.major.CampusConnect.repos;



import com.major.CampusConnect.model.Message;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MessageRepository extends JpaRepository<Message, Long> {
    List<Message> findBySenderAndReceiverOrReceiverAndSender(
        String sender, String receiver, String receiver2, String sender2);
}
