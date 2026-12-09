package com.groupe12.gestiontickets.exception;

/** -> HTTP 403 */
public class AccesRefuseException extends RuntimeException {
    public AccesRefuseException(String message) { super(message); }
}
