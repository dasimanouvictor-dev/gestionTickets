package com.groupe12.gestiontickets.service;

import com.groupe12.gestiontickets.dto.UtilisateurDto;
import com.groupe12.gestiontickets.exception.AccesRefuseException;
import com.groupe12.gestiontickets.exception.ConflitException;
import com.groupe12.gestiontickets.exception.RessourceIntrouvableException;
import com.groupe12.gestiontickets.model.Role;
import com.groupe12.gestiontickets.model.Utilisateur;
import com.groupe12.gestiontickets.repository.UtilisateurRepository;
import org.springframework.data.domain.Sort;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class UtilisateurService {

    private final UtilisateurRepository utilisateurs;
    private final PasswordEncoder encoder;

    public UtilisateurService(UtilisateurRepository utilisateurs, PasswordEncoder encoder) {
        this.utilisateurs = utilisateurs;
        this.encoder = encoder;
    }

    @Transactional(readOnly = true)
    public List<UtilisateurDto.Response> lister() {
        return utilisateurs.findAll(Sort.by("nom")).stream().map(UtilisateurDto.Response::from).toList();
    }

    @Transactional(readOnly = true)
    public List<UtilisateurDto.Response> techniciensActifs() {
        return utilisateurs.findByRoleAndActifTrueOrderByNomAsc(Role.TECHNICIEN).stream()
                .map(UtilisateurDto.Response::from).toList();
    }

    public UtilisateurDto.Response creer(UtilisateurDto.CreateRequest requete) {
        String email = requete.email().trim().toLowerCase();
        if (utilisateurs.existsByEmailIgnoreCase(email)) {
            throw new ConflitException("Cet email est déjà utilisé : " + email);
        }
        Utilisateur utilisateur = new Utilisateur(requete.nom().trim(), email,
                encoder.encode(requete.motDePasse()), requete.role());
        return UtilisateurDto.Response.from(utilisateurs.save(utilisateur));
    }

    public UtilisateurDto.Response modifier(Long id, UtilisateurDto.UpdateRequest requete) {
        Utilisateur utilisateur = trouver(id);
        utilisateur.setNom(requete.nom().trim());
        utilisateur.setRole(requete.role());
        if (requete.motDePasse() != null && !requete.motDePasse().isBlank()) {
            utilisateur.setMotDePasse(encoder.encode(requete.motDePasse()));
        }
        return UtilisateurDto.Response.from(utilisateurs.save(utilisateur));
    }

    public UtilisateurDto.Response changerActivation(Long id, boolean actif, Authentication auth) {
        Utilisateur utilisateur = trouver(id);
        Utilisateur courant = courant(auth);
        if (!actif && courant.getId().equals(utilisateur.getId())) {
            throw new ConflitException("Vous ne pouvez pas désactiver votre propre compte");
        }
        utilisateur.setActif(actif);
        return UtilisateurDto.Response.from(utilisateurs.save(utilisateur));
    }

    @Transactional(readOnly = true)
    public Utilisateur courant(Authentication auth) {
        return utilisateurs.findByEmailIgnoreCase(auth.getName())
                .filter(Utilisateur::isActif)
                .orElseThrow(() -> new AccesRefuseException("Compte introuvable ou désactivé"));
    }

    private Utilisateur trouver(Long id) {
        return utilisateurs.findById(id)
                .orElseThrow(() -> new RessourceIntrouvableException("Utilisateur introuvable : " + id));
    }
}
