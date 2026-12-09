package com.groupe12.gestiontickets.controller;

import com.groupe12.gestiontickets.dto.AuthDto;
import com.groupe12.gestiontickets.dto.UtilisateurDto;
import com.groupe12.gestiontickets.service.AuthService;
import com.groupe12.gestiontickets.service.UtilisateurService;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final UtilisateurService utilisateurService;

    public AuthController(AuthService authService, UtilisateurService utilisateurService) {
        this.authService = authService;
        this.utilisateurService = utilisateurService;
    }

    @PostMapping("/login")
    public AuthDto.AuthResponse login(@Valid @RequestBody AuthDto.LoginRequest requete) {
        return authService.login(requete);
    }

    @GetMapping("/me")
    public UtilisateurDto.Response me(Authentication authentication) {
        return UtilisateurDto.Response.from(utilisateurService.courant(authentication));
    }
}
