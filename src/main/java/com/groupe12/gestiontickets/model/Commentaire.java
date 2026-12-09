package com.groupe12.gestiontickets.model;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "commentaire")
public class Commentaire {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 2000)
    private String contenu;

    @CreationTimestamp
    @Column(name = "date_creation", nullable = false, updatable = false)
    private LocalDateTime dateCreation;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "ticket_id", nullable = false)
    private Ticket ticket;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "auteur_id", nullable = false)
    private Utilisateur auteur;

    protected Commentaire() {
    }

    Commentaire(Ticket ticket, Utilisateur auteur, String contenu) {
        this.ticket = ticket;
        this.auteur = auteur;
        this.contenu = contenu;
    }

    public Long getId() { return id; }
    public String getContenu() { return contenu; }
    public LocalDateTime getDateCreation() { return dateCreation; }
    public Ticket getTicket() { return ticket; }
    public Utilisateur getAuteur() { return auteur; }
}
