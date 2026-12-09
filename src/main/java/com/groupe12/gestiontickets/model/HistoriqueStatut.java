package com.groupe12.gestiontickets.model;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

/** Une ligne par changement de statut (RG-07). L'ancien statut est nul à la création du ticket. */
@Entity
@Table(name = "historique_statut")
public class HistoriqueStatut {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    @Column(name = "ancien_statut", length = 20)
    private Statut ancienStatut;

    @Enumerated(EnumType.STRING)
    @Column(name = "nouveau_statut", nullable = false, length = 20)
    private Statut nouveauStatut;

    @CreationTimestamp
    @Column(name = "date_changement", nullable = false, updatable = false)
    private LocalDateTime dateChangement;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "ticket_id", nullable = false)
    private Ticket ticket;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "modifie_par_id", nullable = false)
    private Utilisateur modifiePar;

    protected HistoriqueStatut() {
    }

    HistoriqueStatut(Ticket ticket, Statut ancienStatut, Statut nouveauStatut, Utilisateur modifiePar) {
        this.ticket = ticket;
        this.ancienStatut = ancienStatut;
        this.nouveauStatut = nouveauStatut;
        this.modifiePar = modifiePar;
    }

    public Long getId() { return id; }
    public Statut getAncienStatut() { return ancienStatut; }
    public Statut getNouveauStatut() { return nouveauStatut; }
    public LocalDateTime getDateChangement() { return dateChangement; }
    public Ticket getTicket() { return ticket; }
    public Utilisateur getModifiePar() { return modifiePar; }
}
