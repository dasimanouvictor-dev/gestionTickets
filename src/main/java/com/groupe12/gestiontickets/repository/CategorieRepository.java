package com.groupe12.gestiontickets.repository;

import com.groupe12.gestiontickets.model.Categorie;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategorieRepository extends JpaRepository<Categorie, Long> {
    boolean existsByNomIgnoreCase(String nom);
}
