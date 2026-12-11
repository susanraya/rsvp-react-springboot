package app.api;

/**
 * The error body every endpoint returns on failure, shaped once and reused everywhere.
 *
 * @param code the matching {@link ErrorCode} constant name
 * @param message a short, human-readable explanation
 */
public record ApiError(String code, String message) {}
