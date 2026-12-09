package com.groupe12.gestiontickets.dto;

import com.groupe12.gestiontickets.model.Role;
import com.groupe12.gestiontickets.model.Utilisateur;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDateTime;

public final class UtilisateurDto {

    private UtilisateurDto() {
    }

    public record CreateRequest(
            @NotBlank(message = "Le nom est obligatoire") @Size(max = 100) String nom,
            @NotBlank(message = "L'email est obligatoire") @Email(message = "Email invalide") @Size(max = 150) String email,
            @NotBlank(message = "Le mot de passe est obligatoire")
            @Size(min = 8, max = 100, message = "Le mot de passe doit contenir au moins 8 caractères") String motDePasse,
            @NotNull(message = "Le rôle est obligatoire") Role role) {
    }

    /** motDePasse est facultatif : s'il est absent, le mot de passe actuel est conservé. */
    public record UpdateRequest(
            @NotBlank(message = "Le nom est obligatoire") @Size(max = 100) String nom,
            @NotNull(message = "Le rôle est obligatoire") Role role,
            @Size(min = 8, max = 100, message = "Le mot de passe doit contenir au moins 8 caractères") String motDePasse) {
    }

    public record ActivationRequest(@NotNull(message = "Le champ actif est obligatoire") Boolean actif) {
    }

    public record Response(Long id, String nom, String email, Role role, boolean actif, LocalDateTime dateCreation) {
        public static Response from(Utilisateur u) {
            return new Response(u.getId(), u.getNom(), u.getEmail(), u.getRole(), u.isActif(), u.getDateCreation());
        }
    }

    /** Version courte d'un utilisateur, utilisée à l'intérieur des tickets. */
    public record Resume(Long id, String nom) {
        public static Resume from(Utilisateur u) {
            return u == null ? null : new Resume(u.getId(), u.getNom());
        }
    }
}
