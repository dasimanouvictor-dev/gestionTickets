package com.groupe12.gestiontickets.model;

/** Cycle de vie d'un ticket (voir le diagramme d'états du rapport). */
public enum Statut {
    NOUVEAU, ASSIGNE, EN_COURS, RESOLU, FERME;

    public boolean peutPasserA(Statut cible) {
        return switch (this) {
            case NOUVEAU -> cible == ASSIGNE;
            case ASSIGNE -> cible == ASSIGNE || cible == EN_COURS; // ASSIGNE -> ASSIGNE = réattribution
            case EN_COURS -> cible == RESOLU;
            case RESOLU -> cible == FERME || cible == EN_COURS;    // EN_COURS = solution rejetée
            case FERME -> false;
        };
    }
}
