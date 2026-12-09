package com.groupe12.gestiontickets.model;

import com.groupe12.gestiontickets.exception.TransitionInvalideException;
import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "ticket")
public class Ticket {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 200)
    private String titre;

    @Column(nullable = false, length = 4000)
    private String description;

    /** Vide à la création : c'est le technicien qui la définit à la réception du ticket. */
    @Enumerated(EnumType.STRING)
    @Column(length = 20)
    private Priorite priorite;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Statut statut = Statut.NOUVEAU;

    @CreationTimestamp
    @Column(name = "date_creation", nullable = false, updatable = false)
    private LocalDateTime dateCreation;

    @UpdateTimestamp
    @Column(name = "date_mise_a_jour")
    private LocalDateTime dateMiseAJour;

    @Column(name = "date_resolution")
    private LocalDateTime dateResolution;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "demandeur_id", nullable = false)
    private Utilisateur demandeur;

    /** Nul tant que le ticket n'est pas attribué. */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "technicien_id")
    private Utilisateur technicien;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "categorie_id", nullable = false)
    private Categorie categorie;

    @OneToMany(mappedBy = "ticket", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("dateCreation ASC, id ASC")
    private List<Commentaire> commentaires = new ArrayList<>();

    @OneToMany(mappedBy = "ticket", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("dateChangement ASC, id ASC")
    private List<HistoriqueStatut> historique = new ArrayList<>();

    protected Ticket() {
    }

    /** RG-02 : un nouveau ticket a le statut NOUVEAU, est lié à son demandeur et ouvre l'historique. */
    public Ticket(String titre, String description, Categorie categorie, Utilisateur demandeur) {
        this.titre = titre;
        this.description = description;
        this.categorie = categorie;
        this.demandeur = demandeur;
        this.historique.add(new HistoriqueStatut(this, null, Statut.NOUVEAU, demandeur));
    }

    // ---------- méthodes métier (voir le diagramme de classes) ----------

    /** NOUVEAU -> ASSIGNE, ou réattribution (ASSIGNE -> ASSIGNE). */
    public void assigner(Utilisateur technicien, Utilisateur auteur) {
        changerStatut(Statut.ASSIGNE, auteur);
        this.technicien = technicien;
    }

    /** Applique une transition autorisée et ajoute une ligne à l'historique (RG-07). */
    public void changerStatut(Statut nouveau, Utilisateur auteur) {
        if (!statut.peutPasserA(nouveau)) {
            throw new TransitionInvalideException(statut, nouveau);
        }
        historique.add(new HistoriqueStatut(this, statut, nouveau, auteur));
        this.statut = nouveau;
        if (nouveau == Statut.RESOLU) {
            this.dateResolution = LocalDateTime.now();
        } else if (nouveau == Statut.EN_COURS) {
            this.dateResolution = null; // solution rejetée : le ticket est rouvert
        }
    }

    public Commentaire ajouterCommentaire(Utilisateur auteur, String contenu) {
        Commentaire commentaire = new Commentaire(this, auteur, contenu);
        commentaires.add(commentaire);
        return commentaire;
    }

    public Long getId() { return id; }
    public String getTitre() { return titre; }
    public String getDescription() { return description; }
    public Priorite getPriorite() { return priorite; }
    public void setPriorite(Priorite priorite) { this.priorite = priorite; }
    public Statut getStatut() { return statut; }
    public LocalDateTime getDateCreation() { return dateCreation; }
    public LocalDateTime getDateMiseAJour() { return dateMiseAJour; }
    public LocalDateTime getDateResolution() { return dateResolution; }
    public Utilisateur getDemandeur() { return demandeur; }
    public Utilisateur getTechnicien() { return technicien; }
    public Categorie getCategorie() { return categorie; }
    public List<Commentaire> getCommentaires() { return commentaires; }
    public List<HistoriqueStatut> getHistorique() { return historique; }
}
