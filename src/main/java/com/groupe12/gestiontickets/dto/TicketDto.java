package com.groupe12.gestiontickets.dto;

import com.groupe12.gestiontickets.model.Commentaire;
import com.groupe12.gestiontickets.model.HistoriqueStatut;
import com.groupe12.gestiontickets.model.Priorite;
import com.groupe12.gestiontickets.model.Statut;
import com.groupe12.gestiontickets.model.Ticket;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDateTime;
import java.util.List;

public final class TicketDto {

    private TicketDto() {
    }

    // ---------- requêtes ----------

    /** Pas de priorité ici : elle est définie plus tard par le technicien. */
    public record Request(
            @NotBlank(message = "Le titre est obligatoire") @Size(max = 200) String titre,
            @NotBlank(message = "La description est obligatoire") @Size(max = 4000) String description,
            @NotNull(message = "La catégorie est obligatoire") Long categorieId) {
    }

    public record AssignationRequest(@NotNull(message = "Le technicien est obligatoire") Long technicienId) {
    }

    public record PrioriteRequest(@NotNull(message = "La priorité est obligatoire") Priorite priorite) {
    }

    public record StatutRequest(@NotNull(message = "Le statut est obligatoire") Statut statut) {
    }

    public record CommentaireRequest(
            @NotBlank(message = "Le commentaire est obligatoire") @Size(max = 2000) String contenu) {
    }

    // ---------- réponses ----------

    public record CommentaireResponse(Long id, String contenu, UtilisateurDto.Resume auteur, LocalDateTime dateCreation) {
        public static CommentaireResponse from(Commentaire c) {
            return new CommentaireResponse(c.getId(), c.getContenu(), UtilisateurDto.Resume.from(c.getAuteur()), c.getDateCreation());
        }
    }

    public record HistoriqueResponse(Long id, Statut ancienStatut, Statut nouveauStatut,
                                     UtilisateurDto.Resume modifiePar, LocalDateTime dateChangement) {
        public static HistoriqueResponse from(HistoriqueStatut h) {
            return new HistoriqueResponse(h.getId(), h.getAncienStatut(), h.getNouveauStatut(),
                    UtilisateurDto.Resume.from(h.getModifiePar()), h.getDateChangement());
        }
    }

    /** Ticket pour les listes. priorite est null tant que le technicien ne l'a pas définie. */
    public record Response(Long id, String titre, String description, Priorite priorite, Statut statut,
                           CategorieDto.Response categorie, UtilisateurDto.Resume demandeur,
                           UtilisateurDto.Resume technicien, LocalDateTime dateCreation,
                           LocalDateTime dateMiseAJour, LocalDateTime dateResolution) {
        public static Response from(Ticket t) {
            return new Response(t.getId(), t.getTitre(), t.getDescription(), t.getPriorite(), t.getStatut(),
                    CategorieDto.Response.from(t.getCategorie()), UtilisateurDto.Resume.from(t.getDemandeur()),
                    UtilisateurDto.Resume.from(t.getTechnicien()), t.getDateCreation(),
                    t.getDateMiseAJour(), t.getDateResolution());
        }
    }

    /** Ticket complet : mêmes champs que Response, plus les commentaires et l'historique. */
    public record DetailResponse(Long id, String titre, String description, Priorite priorite, Statut statut,
                                 CategorieDto.Response categorie, UtilisateurDto.Resume demandeur,
                                 UtilisateurDto.Resume technicien, LocalDateTime dateCreation,
                                 LocalDateTime dateMiseAJour, LocalDateTime dateResolution,
                                 List<CommentaireResponse> commentaires, List<HistoriqueResponse> historique) {
        public static DetailResponse from(Ticket t) {
            return new DetailResponse(t.getId(), t.getTitre(), t.getDescription(), t.getPriorite(), t.getStatut(),
                    CategorieDto.Response.from(t.getCategorie()), UtilisateurDto.Resume.from(t.getDemandeur()),
                    UtilisateurDto.Resume.from(t.getTechnicien()), t.getDateCreation(),
                    t.getDateMiseAJour(), t.getDateResolution(),
                    t.getCommentaires().stream().map(CommentaireResponse::from).toList(),
                    t.getHistorique().stream().map(HistoriqueResponse::from).toList());
        }
    }
}
