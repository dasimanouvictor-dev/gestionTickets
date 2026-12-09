package com.groupe12.gestiontickets.exception;

import com.groupe12.gestiontickets.model.Statut;

/** Transition de statut interdite -> HTTP 409 */
public class TransitionInvalideException extends ConflitException {
    public TransitionInvalideException(Statut de, Statut vers) {
        super("Transition de statut interdite : " + de + " -> " + vers);
    }
}
