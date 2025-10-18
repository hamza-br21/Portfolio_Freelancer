package com.hamzabr.portfoliobackend.service;

import com.hamzabr.portfoliobackend.entity.ContactMessage;
import com.hamzabr.portfoliobackend.repository.ContactMessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ContactService {

    private final ContactMessageRepository messageRepository;

    @Autowired
    public ContactService(ContactMessageRepository messageRepository) {
        this.messageRepository = messageRepository;
    }

    // A - MÉTHODE PUBLIQUE (POST /api/contact)
    public ContactMessage saveMessage(ContactMessage message) {
        // Logique métier : validation de l'email, nettoyage du message...

        // Optionnel : Déclencher un service d'envoi d'e-mail ici
        // emailService.sendNotificationToAdmin(message);

        return messageRepository.save(message);
    }

    // B - MÉTHODE SÉCURISÉE (GET /api/messages)
    public List<ContactMessage> getAllMessages() {
        return messageRepository.findAll();
    }

    // Optionnel : Marquer un message comme lu (Admin)
    public ContactMessage markAsRead(Long id) {
        ContactMessage message = messageRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Message non trouvé"));
        message.setRead(true);
        return messageRepository.save(message);
    }
}