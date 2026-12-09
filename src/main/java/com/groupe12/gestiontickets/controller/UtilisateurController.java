package com.groupe12.gestiontickets.controller;

import com.groupe12.gestiontickets.dto.UtilisateurDto;
import com.groupe12.gestiontickets.service.UtilisateurService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/utilisateurs")
@PreAuthorize("hasRole('ADMINISTRATEUR')")
public class UtilisateurController {

    private final UtilisateurService service;

    public UtilisateurController(UtilisateurService service) {
        this.service = service;
    }

    @GetMapping
    public List<UtilisateurDto.Response> lister() {
        return service.lister();
    }

    @GetMapping("/techniciens")
    public List<UtilisateurDto.Response> techniciens() {
        return service.techniciensActifs();
    }

    @PostMapping
    public ResponseEntity<UtilisateurDto.Response> creer(@Valid @RequestBody UtilisateurDto.CreateRequest requete) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.creer(requete));
    }

    @PutMapping("/{id}")
    public UtilisateurDto.Response modifier(@PathVariable Long id,
                                            @Valid @RequestBody UtilisateurDto.UpdateRequest requete) {
        return service.modifier(id, requete);
    }

    @PatchMapping("/{id}/activation")
    public UtilisateurDto.Response activation(@PathVariable Long id,
                                              @Valid @RequestBody UtilisateurDto.ActivationRequest requete,
                                              Authentication authentication) {
        return service.changerActivation(id, requete.actif(), authentication);
    }
}
