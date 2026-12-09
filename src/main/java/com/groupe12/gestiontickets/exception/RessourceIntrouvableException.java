package com.groupe12.gestiontickets.exception;

/** -> HTTP 404 */
public class RessourceIntrouvableException extends RuntimeException {
    public RessourceIntrouvableException(String message) { super(message); }
}
