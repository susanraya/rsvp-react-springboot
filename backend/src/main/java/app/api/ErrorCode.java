package app.api;

import org.springframework.http.HttpStatus;

/** Every error an endpoint in this API can return, with its HTTP status and a short message. */
public enum ErrorCode {
  /** POST /auth/signup: the email submitted already has an account. */
  EMAIL_ALREADY_REGISTERED(HttpStatus.CONFLICT, "This email is already registered."),

  /** POST /auth/signup: the email format or the password does not meet requirements. */
  VALIDATION_FAILED(HttpStatus.UNPROCESSABLE_ENTITY, "Please fix the highlighted fields.");

  private final HttpStatus status;
  private final String message;

  ErrorCode(HttpStatus status, String message) {
    this.status = status;
    this.message = message;
  }

  public HttpStatus getStatus() {
    return status;
  }

  public String getMessage() {
    return message;
  }
}
