package com.groupe12.gestiontickets.exception;

/** Règle de gestion violée -> HTTP 409 */
public class ConflitException extends RuntimeException {
    public ConflitException(String message) { super(message); }
}
