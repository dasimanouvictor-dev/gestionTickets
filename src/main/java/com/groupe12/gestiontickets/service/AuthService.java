package com.groupe12.gestiontickets.service;

import com.groupe12.gestiontickets.dto.AuthDto;
import com.groupe12.gestiontickets.dto.UtilisateurDto;
import com.groupe12.gestiontickets.model.Utilisateur;
import com.groupe12.gestiontickets.repository.UtilisateurRepository;
import com.groupe12.gestiontickets.security.JwtService;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UtilisateurRepository utilisateurs;
    private final PasswordEncoder encoder;
    private final JwtService jwtService;

    public AuthService(UtilisateurRepository utilisateurs, PasswordEncoder encoder, JwtService jwtService) {
        this.utilisateurs = utilisateurs;
        this.encoder = encoder;
        this.jwtService = jwtService;
    }

    @Transactional(readOnly = true)
    public AuthDto.AuthResponse login(AuthDto.LoginRequest requete) {
        Utilisateur utilisateur = utilisateurs.findByEmailIgnoreCase(requete.email().trim())
                .orElseThrow(() -> new BadCredentialsException("Email ou mot de passe incorrect"));
        if (!encoder.matches(requete.motDePasse(), utilisateur.getMotDePasse())) {
            throw new BadCredentialsException("Email ou mot de passe incorrect");
        }
        if (!utilisateur.isActif()) {
            throw new DisabledException("Compte désactivé : contactez l'administrateur");
        }
        return new AuthDto.AuthResponse(jwtService.genererToken(utilisateur), "Bearer",
                jwtService.getExpirationMs() / 1000, UtilisateurDto.Response.from(utilisateur));
    }
}
