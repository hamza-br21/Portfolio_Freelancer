package com.hamzabr.portfoliobackend.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.springframework.data.annotation.CreatedDate;

import java.time.LocalDateTime;

@Entity
@Data
public class ContactMessage { // N'hérite pas d'Auditable si seule la date de création est importante

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nameClient;

    private String emailClient;

    @Lob
    private String message;

    // Date de réception du message (ne change jamais, pas besoin d'updatedAt)
    @CreatedDate
    private LocalDateTime createdAt;

    private boolean isRead = false; // Par défaut, un nouveau message n'est pas lu
}
