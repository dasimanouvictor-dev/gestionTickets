package com.groupe12.gestiontickets.service;

import com.groupe12.gestiontickets.dto.TicketDto;
import com.groupe12.gestiontickets.exception.AccesRefuseException;
import com.groupe12.gestiontickets.exception.ConflitException;
import com.groupe12.gestiontickets.exception.TransitionInvalideException;
import com.groupe12.gestiontickets.model.Categorie;
import com.groupe12.gestiontickets.model.Priorite;
import com.groupe12.gestiontickets.model.Role;
import com.groupe12.gestiontickets.model.Statut;
import com.groupe12.gestiontickets.model.Ticket;
import com.groupe12.gestiontickets.model.Utilisateur;
import com.groupe12.gestiontickets.repository.CategorieRepository;
import com.groupe12.gestiontickets.repository.TicketRepository;
import com.groupe12.gestiontickets.repository.UtilisateurRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.core.Authentication;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

/** Tests unitaires des règles de gestion (RG-02 à RG-07), sans base de données. */
@ExtendWith(MockitoExtension.class)
class TicketServiceTest {

    @Mock private TicketRepository tickets;
    @Mock private CategorieRepository categories;
    @Mock private UtilisateurRepository utilisateurs;
    @Mock private UtilisateurService utilisateurService;
    @Mock private Authentication auth;

    @InjectMocks private TicketService service;

    private Utilisateur employe;
    private Utilisateur technicien;
    private Utilisateur admin;
    private Categorie categorie;

    @BeforeEach
    void init() {
        employe = utilisateur(1L, Role.EMPLOYE);
        technicien = utilisateur(2L, Role.TECHNICIEN);
        admin = utilisateur(3L, Role.ADMINISTRATEUR);
        categorie = new Categorie("Matériel", "Pannes matérielles");
    }

    private Utilisateur utilisateur(Long id, Role role) {
        Utilisateur u = new Utilisateur("Nom " + id, "u" + id + "@test.com", "hash", role);
        ReflectionTestUtils.setField(u, "id", id);
        return u;
    }

    private Ticket ticketAssigne() {
        Ticket t = new Ticket("Titre", "Description", categorie, employe);
        t.assigner(technicien, admin);
        ReflectionTestUtils.setField(t, "id", 10L);
        return t;
    }

    @Test
    void creerTicket_donneStatutNouveauEtPrioriteVide() {
        when(utilisateurService.courant(auth)).thenReturn(employe);
        when(categories.findById(5L)).thenReturn(Optional.of(categorie));
        when(tickets.saveAndFlush(any(Ticket.class))).thenAnswer(i -> i.getArgument(0));

        TicketDto.Response reponse = service.creer(new TicketDto.Request("Imprimante", "Bloquée", 5L), auth);

        assertThat(reponse.statut()).isEqualTo(Statut.NOUVEAU);
        assertThat(reponse.priorite()).isNull();
    }

    @Test
    void priseEnCharge_refuseeTantQueLaPrioriteNEstPasDefinie() {
        when(utilisateurService.courant(auth)).thenReturn(technicien);
        when(tickets.findById(10L)).thenReturn(Optional.of(ticketAssigne()));

        assertThatThrownBy(() -> service.changerStatut(10L, new TicketDto.StatutRequest(Statut.EN_COURS), auth))
                .isInstanceOf(ConflitException.class)
                .hasMessageContaining("priorité");
    }

    @Test
    void transitionInterdite_nouveauVersResolu() {
        Ticket ticket = new Ticket("Titre", "Description", categorie, employe);
        when(utilisateurService.courant(auth)).thenReturn(technicien);
        when(tickets.findById(10L)).thenReturn(Optional.of(ticket));

        assertThatThrownBy(() -> service.changerStatut(10L, new TicketDto.StatutRequest(Statut.RESOLU), auth))
                .isInstanceOf(TransitionInvalideException.class);
    }

    @Test
    void demandeurConfirmeLaResolution_leTicketEstFerme() {
        Ticket ticket = ticketAssigne();
        ticket.setPriorite(Priorite.HAUTE);
        ticket.changerStatut(Statut.EN_COURS, technicien);
        ticket.changerStatut(Statut.RESOLU, technicien);
        when(utilisateurService.courant(auth)).thenReturn(employe);
        when(tickets.findById(10L)).thenReturn(Optional.of(ticket));
        when(tickets.saveAndFlush(any(Ticket.class))).thenAnswer(i -> i.getArgument(0));

        TicketDto.Response reponse = service.changerStatut(10L, new TicketDto.StatutRequest(Statut.FERME), auth);

        assertThat(reponse.statut()).isEqualTo(Statut.FERME);
        // NOUVEAU, ASSIGNE, EN_COURS, RESOLU, FERME
        assertThat(ticket.getHistorique()).hasSize(5);
    }

    @Test
    void unAutreEmployeNePeutPasConfirmerLaResolution() {
        Ticket ticket = ticketAssigne();
        ticket.setPriorite(Priorite.BASSE);
        ticket.changerStatut(Statut.EN_COURS, technicien);
        ticket.changerStatut(Statut.RESOLU, technicien);
        when(utilisateurService.courant(auth)).thenReturn(utilisateur(4L, Role.EMPLOYE));
        when(tickets.findById(10L)).thenReturn(Optional.of(ticket));

        assertThatThrownBy(() -> service.changerStatut(10L, new TicketDto.StatutRequest(Statut.FERME), auth))
                .isInstanceOf(AccesRefuseException.class);
    }

    @Test
    void attribution_refuseeSiLUtilisateurNEstPasTechnicien() {
        Ticket ticket = new Ticket("Titre", "Description", categorie, employe);
        when(utilisateurService.courant(auth)).thenReturn(admin);
        when(tickets.findById(10L)).thenReturn(Optional.of(ticket));
        when(utilisateurs.findById(1L)).thenReturn(Optional.of(employe));

        assertThatThrownBy(() -> service.assigner(10L, 1L, auth))
                .isInstanceOf(ConflitException.class);
    }
}
