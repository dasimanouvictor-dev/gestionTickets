package com.groupe12.gestiontickets.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public final class AuthDto {

    private AuthDto() {
    }

    public record LoginRequest(
            @NotBlank(message = "L'email est obligatoire") @Email(message = "Email invalide") String email,
            @NotBlank(message = "Le mot de passe est obligatoire") String motDePasse) {
    }

    /** expireDans : durée de validité du jeton en secondes. */
    public record AuthResponse(String token, String type, long expireDans, UtilisateurDto.Response utilisateur) {
    }
}
