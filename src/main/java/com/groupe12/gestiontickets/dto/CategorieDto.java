package com.groupe12.gestiontickets.dto;

import com.groupe12.gestiontickets.model.Categorie;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public final class CategorieDto {

    private CategorieDto() {
    }

    public record Request(
            @NotBlank(message = "Le nom est obligatoire") @Size(max = 100) String nom,
            @Size(max = 500) String description) {
    }

    public record Response(Long id, String nom, String description) {
        public static Response from(Categorie c) {
            return new Response(c.getId(), c.getNom(), c.getDescription());
        }
    }
}
