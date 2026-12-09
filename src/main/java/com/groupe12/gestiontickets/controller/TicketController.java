package com.groupe12.gestiontickets.controller;

import com.groupe12.gestiontickets.dto.PageResponse;
import com.groupe12.gestiontickets.dto.TicketDto;
import com.groupe12.gestiontickets.model.Priorite;
import com.groupe12.gestiontickets.model.Statut;
import com.groupe12.gestiontickets.service.TicketService;
import jakarta.validation.Valid;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tickets")
public class TicketController {

    private final TicketService service;

    public TicketController(TicketService service) {
        this.service = service;
    }

    @PostMapping
    @PreAuthorize("hasRole('EMPLOYE')")
    public ResponseEntity<TicketDto.Response> creer(@Valid @RequestBody TicketDto.Request requete,
                                                    Authentication authentication) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.creer(requete, authentication));
    }

    @GetMapping("/mes-tickets")
    @PreAuthorize("hasRole('EMPLOYE')")
    public List<TicketDto.Response> mesTickets(Authentication authentication) {
        return service.mesTickets(authentication);
    }

    @GetMapping("/assignes")
    @PreAuthorize("hasRole('TECHNICIEN')")
    public List<TicketDto.Response> assignes(Authentication authentication) {
        return service.ticketsAssignes(authentication);
    }

    /** Filtres : statut, priorite, categorieId, sansPriorite=true, sansTechnicien=true ; pagination : page, taille. */
    @GetMapping
    @PreAuthorize("hasRole('ADMINISTRATEUR')")
    public PageResponse<TicketDto.Response> tous(
            @RequestParam(required = false) Statut statut,
            @RequestParam(required = false) Priorite priorite,
            @RequestParam(required = false) Long categorieId,
            @RequestParam(defaultValue = "false") boolean sansPriorite,
            @RequestParam(defaultValue = "false") boolean sansTechnicien,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int taille) {
        int taillePage = Math.min(Math.max(taille, 1), 100);
        PageRequest pageable = PageRequest.of(Math.max(page, 0), taillePage, Sort.by(Sort.Direction.DESC, "dateCreation"));
        return service.rechercher(statut, priorite, categorieId, sansPriorite, sansTechnicien, pageable);
    }

    @GetMapping("/{id}")
    public TicketDto.DetailResponse detail(@PathVariable Long id, Authentication authentication) {
        return service.detail(id, authentication);
    }

    @PatchMapping("/{id}/assignation")
    @PreAuthorize("hasRole('ADMINISTRATEUR')")
    public TicketDto.Response assigner(@PathVariable Long id,
                                       @Valid @RequestBody TicketDto.AssignationRequest requete,
                                       Authentication authentication) {
        return service.assigner(id, requete.technicienId(), authentication);
    }

    @PatchMapping("/{id}/priorite")
    @PreAuthorize("hasRole('TECHNICIEN')")
    public TicketDto.Response priorite(@PathVariable Long id,
                                       @Valid @RequestBody TicketDto.PrioriteRequest requete,
                                       Authentication authentication) {
        return service.definirPriorite(id, requete.priorite(), authentication);
    }

    @PatchMapping("/{id}/statut")
    @PreAuthorize("hasAnyRole('TECHNICIEN', 'EMPLOYE')")
    public TicketDto.Response statut(@PathVariable Long id,
                                     @Valid @RequestBody TicketDto.StatutRequest requete,
                                     Authentication authentication) {
        return service.changerStatut(id, requete, authentication);
    }

    @PostMapping("/{id}/commentaires")
    @PreAuthorize("hasAnyRole('TECHNICIEN', 'EMPLOYE')")
    public ResponseEntity<TicketDto.CommentaireResponse> commenter(@PathVariable Long id,
                                                                   @Valid @RequestBody TicketDto.CommentaireRequest requete,
                                                                   Authentication authentication) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.ajouterCommentaire(id, requete, authentication));
    }
}
