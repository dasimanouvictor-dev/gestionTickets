package com.groupe12.gestiontickets.service;

import com.groupe12.gestiontickets.dto.PageResponse;
import com.groupe12.gestiontickets.dto.TicketDto;
import com.groupe12.gestiontickets.exception.AccesRefuseException;
import com.groupe12.gestiontickets.exception.ConflitException;
import com.groupe12.gestiontickets.exception.RessourceIntrouvableException;
import com.groupe12.gestiontickets.exception.TransitionInvalideException;
import com.groupe12.gestiontickets.model.Categorie;
import com.groupe12.gestiontickets.model.Commentaire;
import com.groupe12.gestiontickets.model.Priorite;
import com.groupe12.gestiontickets.model.Role;
import com.groupe12.gestiontickets.model.Statut;
import com.groupe12.gestiontickets.model.Ticket;
import com.groupe12.gestiontickets.model.Utilisateur;
import com.groupe12.gestiontickets.repository.CategorieRepository;
import com.groupe12.gestiontickets.repository.TicketRepository;
import com.groupe12.gestiontickets.repository.UtilisateurRepository;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class TicketService {

    private final TicketRepository tickets;
    private final CategorieRepository categories;
    private final UtilisateurRepository utilisateurs;
    private final UtilisateurService utilisateurService;

    public TicketService(TicketRepository tickets, CategorieRepository categories,
                         UtilisateurRepository utilisateurs, UtilisateurService utilisateurService) {
        this.tickets = tickets;
        this.categories = categories;
        this.utilisateurs = utilisateurs;
        this.utilisateurService = utilisateurService;
    }


    public TicketDto.Response creer(TicketDto.Request requete, Authentication auth) {
        Utilisateur demandeur = utilisateurService.courant(auth);
        exiger(demandeur, Role.EMPLOYE);
        Categorie categorie = categories.findById(requete.categorieId())
                .orElseThrow(() -> new RessourceIntrouvableException("Catégorie introuvable : " + requete.categorieId()));
        Ticket ticket = new Ticket(requete.titre().trim(), requete.description().trim(), categorie, demandeur);
        return TicketDto.Response.from(tickets.saveAndFlush(ticket));
    }

    @Transactional(readOnly = true)
    public List<TicketDto.Response> mesTickets(Authentication auth) {
        Utilisateur utilisateur = utilisateurService.courant(auth);
        return tickets.findByDemandeurIdOrderByDateCreationDesc(utilisateur.getId()).stream()
                .map(TicketDto.Response::from).toList();
    }

    @Transactional(readOnly = true)
    public List<TicketDto.Response> ticketsAssignes(Authentication auth) {
        Utilisateur utilisateur = utilisateurService.courant(auth);
        return tickets.findByTechnicienIdOrderByDateCreationDesc(utilisateur.getId()).stream()
                .map(TicketDto.Response::from).toList();
    }

    @Transactional(readOnly = true)
    public PageResponse<TicketDto.Response> rechercher(Statut statut, Priorite priorite, Long categorieId,
                                                       boolean sansPriorite, boolean sansTechnicien,
                                                       Pageable pageable) {
        Specification<Ticket> spec = (root, query, cb) -> cb.conjunction();
        if (statut != null) {
            spec = spec.and((root, query, cb) -> cb.equal(root.get("statut"), statut));
        }
        if (priorite != null) {
            spec = spec.and((root, query, cb) -> cb.equal(root.get("priorite"), priorite));
        }
        if (categorieId != null) {
            spec = spec.and((root, query, cb) -> cb.equal(root.get("categorie").get("id"), categorieId));
        }
        if (sansPriorite) {
            spec = spec.and((root, query, cb) -> cb.isNull(root.get("priorite")));
        }
        if (sansTechnicien) {
            spec = spec.and((root, query, cb) -> cb.isNull(root.get("technicien")));
        }
        return PageResponse.from(tickets.findAll(spec, pageable).map(TicketDto.Response::from));
    }

    @Transactional(readOnly = true)
    public TicketDto.DetailResponse detail(Long id, Authentication auth) {
        Utilisateur utilisateur = utilisateurService.courant(auth);
        Ticket ticket = trouver(id);
        verifierAcces(ticket, utilisateur);
        return TicketDto.DetailResponse.from(ticket);
    }


    public TicketDto.Response assigner(Long id, Long technicienId, Authentication auth) {
        Utilisateur admin = utilisateurService.courant(auth);
        exiger(admin, Role.ADMINISTRATEUR);
        Ticket ticket = trouver(id);
        Utilisateur technicien = utilisateurs.findById(technicienId)
                .orElseThrow(() -> new RessourceIntrouvableException("Utilisateur introuvable : " + technicienId));
        if (technicien.getRole() != Role.TECHNICIEN || !technicien.isActif()) {
            throw new ConflitException("L'utilisateur choisi n'est pas un technicien actif");
        }
        ticket.assigner(technicien, admin); // lève TransitionInvalideException si le statut ne le permet pas
        return TicketDto.Response.from(tickets.saveAndFlush(ticket));
    }

    public TicketDto.Response definirPriorite(Long id, Priorite priorite, Authentication auth) {
        Utilisateur technicien = utilisateurService.courant(auth);
        exiger(technicien, Role.TECHNICIEN);
        Ticket ticket = trouver(id);
        verifierTechnicienAssigne(ticket, technicien);
        if (ticket.getStatut() != Statut.ASSIGNE && ticket.getStatut() != Statut.EN_COURS) {
            throw new ConflitException("La priorité ne peut être définie que sur un ticket ASSIGNE ou EN_COURS");
        }
        ticket.setPriorite(priorite);
        return TicketDto.Response.from(tickets.saveAndFlush(ticket));
    }

    public TicketDto.Response changerStatut(Long id, TicketDto.StatutRequest requete, Authentication auth) {
        Utilisateur utilisateur = utilisateurService.courant(auth);
        Ticket ticket = trouver(id);
        Statut actuel = ticket.getStatut();
        Statut cible = requete.statut();

        if (cible == Statut.ASSIGNE) {
            throw new ConflitException("Utilisez l'attribution du ticket pour passer au statut ASSIGNE");
        }
        if (!actuel.peutPasserA(cible)) {
            throw new TransitionInvalideException(actuel, cible);
        }

        boolean actionTechnicien = (actuel == Statut.ASSIGNE && cible == Statut.EN_COURS)
                || (actuel == Statut.EN_COURS && cible == Statut.RESOLU);
        if (actionTechnicien) {
            exiger(utilisateur, Role.TECHNICIEN);
            verifierTechnicienAssigne(ticket, utilisateur);
            if (cible == Statut.EN_COURS && ticket.getPriorite() == null) {
                throw new ConflitException("Définissez la priorité avant de prendre le ticket en charge");
            }
        } else if (!ticket.getDemandeur().getId().equals(utilisateur.getId())) {
            throw new AccesRefuseException("Seul le demandeur peut confirmer ou rejeter la résolution");
        }

        ticket.changerStatut(cible, utilisateur);
        return TicketDto.Response.from(tickets.saveAndFlush(ticket));
    }

    public TicketDto.CommentaireResponse ajouterCommentaire(Long id, TicketDto.CommentaireRequest requete,
                                                            Authentication auth) {
        Utilisateur auteur = utilisateurService.courant(auth);
        if (auteur.getRole() == Role.ADMINISTRATEUR) {
            throw new AccesRefuseException("Seuls le demandeur et le technicien assigné peuvent commenter");
        }
        Ticket ticket = trouver(id);
        verifierAcces(ticket, auteur);
        if (ticket.getStatut() == Statut.FERME) {
            throw new ConflitException("Ticket fermé : il n'est plus possible de commenter");
        }
        Commentaire commentaire = ticket.ajouterCommentaire(auteur, requete.contenu().trim());
        tickets.saveAndFlush(ticket);
        return TicketDto.CommentaireResponse.from(commentaire);
    }


    private Ticket trouver(Long id) {
        return tickets.findById(id)
                .orElseThrow(() -> new RessourceIntrouvableException("Ticket introuvable : " + id));
    }

    private void exiger(Utilisateur utilisateur, Role role) {
        if (utilisateur.getRole() != role) {
            throw new AccesRefuseException("Action réservée au rôle " + role);
        }
    }

    private void verifierTechnicienAssigne(Ticket ticket, Utilisateur technicien) {
        if (ticket.getTechnicien() == null || !ticket.getTechnicien().getId().equals(technicien.getId())) {
            throw new AccesRefuseException("Ce ticket ne vous est pas attribué");
        }
    }

    private void verifierAcces(Ticket ticket, Utilisateur utilisateur) {
        switch (utilisateur.getRole()) {
            case ADMINISTRATEUR -> { }
            case EMPLOYE -> {
                if (!ticket.getDemandeur().getId().equals(utilisateur.getId())) {
                    throw new AccesRefuseException("Ce ticket ne vous appartient pas");
                }
            }
            case TECHNICIEN -> verifierTechnicienAssigne(ticket, utilisateur);
        }
    }
}
