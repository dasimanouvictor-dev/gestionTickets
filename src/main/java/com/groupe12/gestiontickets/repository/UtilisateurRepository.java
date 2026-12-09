package com.groupe12.gestiontickets.repository;

import com.groupe12.gestiontickets.model.Role;
import com.groupe12.gestiontickets.model.Utilisateur;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> {
    Optional<Utilisateur> findByEmailIgnoreCase(String email);
    boolean existsByEmailIgnoreCase(String email);
    List<Utilisateur> findByRoleAndActifTrueOrderByNomAsc(Role role);
}
