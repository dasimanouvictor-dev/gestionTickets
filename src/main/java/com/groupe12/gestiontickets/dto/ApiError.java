package com.groupe12.gestiontickets.dto;

import java.time.LocalDateTime;
import java.util.Map;

/** erreurs renvoyées au front. */
public record ApiError(int status, String message, Map<String, String> erreurs, LocalDateTime timestamp) {
}
