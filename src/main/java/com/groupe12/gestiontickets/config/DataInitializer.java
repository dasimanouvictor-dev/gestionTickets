package com.groupe12.gestiontickets.config;

import com.groupe12.gestiontickets.model.Categorie;
import com.groupe12.gestiontickets.model.Role;
import com.groupe12.gestiontickets.model.Utilisateur;
import com.groupe12.gestiontickets.repository.CategorieRepository;
import com.groupe12.gestiontickets.repository.UtilisateurRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/**
 * Données de démonstration créées au premier démarrage (base vide).
 * À DÉSACTIVER en production : app.init.enabled=false, et changer ces mots de passe.
 */
@Component
@ConditionalOnProperty(name = "app.init.enabled", havingValue = "true", matchIfMissing = true)
public class DataInitializer implements CommandLineRunner {

    private final UtilisateurRepository utilisateurs;
    private final CategorieRepository categories;
    private final PasswordEncoder encoder;

    public DataInitializer(UtilisateurRepository utilisateurs, CategorieRepository categories, PasswordEncoder encoder) {
        this.utilisateurs = utilisateurs;
        this.categories = categories;
        this.encoder = encoder;
    }

    @Override
    public void run(String... args) {
        if (utilisateurs.count() == 0) {
            utilisateurs.save(new Utilisateur("Administrateur", "admin@entreprise.com", encoder.encode("Admin123!"), Role.ADMINISTRATEUR));
            utilisateurs.save(new Utilisateur("Technicien Démo", "technicien@entreprise.com", encoder.encode("Technicien123!"), Role.TECHNICIEN));
            utilisateurs.save(new Utilisateur("Employé Démo", "employe@entreprise.com", encoder.encode("Employe123!"), Role.EMPLOYE));
        }
        if (categories.count() == 0) {
            categories.save(new Categorie("Matériel", "Pannes et demandes d'équipement"));
            categories.save(new Categorie("Réseau", "Connexion, VPN, Wi-Fi"));
            categories.save(new Categorie("Comptes", "Accès, mots de passe, droits"));
            categories.save(new Categorie("Logiciels", "Installation et dysfonctionnements"));
        }
    }
}
