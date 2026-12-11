package app.api;

import app.Stubs;
import io.swagger.v3.oas.annotations.Operation;
import java.util.Map;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Handlers for API.
 *
 * <p>Endpoints the approved API spec declares without naming a component that owns them.
 *
 * <p>Every handler is a stub returning a placeholder. The shape comes from the approved API spec;
 * the behaviour does not exist yet.
 */
@RestController
public class ApiController {

  /** Mark the organiser email verified from a valid link token. */
  @Operation(
      operationId = "post_auth_verify_email",
      summary = "Mark the organiser email verified from a valid link token.")
  @PostMapping("/auth/verify-email")
  public Map<String, String> postAuthVerifyEmail() {
    return Stubs.notImplemented("POST /auth/verify-email");
  }

  /** Resend the verification email for an unverified account. */
  @Operation(
      operationId = "post_auth_resend_verification",
      summary = "Resend the verification email for an unverified account.")
  @PostMapping("/auth/resend-verification")
  public Map<String, String> postAuthResendVerification() {
    return Stubs.notImplemented("POST /auth/resend-verification");
  }

  /** Authenticate and return an opaque session token in the body. */
  @Operation(
      operationId = "post_auth_login",
      summary = "Authenticate and return an opaque session token in the body.")
  @PostMapping("/auth/login")
  public Map<String, String> postAuthLogin() {
    return Stubs.notImplemented("POST /auth/login");
  }

  /** Revoke the current session token. */
  @Operation(operationId = "post_auth_logout", summary = "Revoke the current session token.")
  @PostMapping("/auth/logout")
  public Map<String, String> postAuthLogout() {
    return Stubs.notImplemented("POST /auth/logout");
  }

  /** Send a time-limited reset link if the email matches an account. */
  @Operation(
      operationId = "post_auth_password_reset_request",
      summary = "Send a time-limited reset link if the email matches an account.")
  @PostMapping("/auth/password-reset/request")
  public Map<String, String> postAuthPasswordResetRequest() {
    return Stubs.notImplemented("POST /auth/password-reset/request");
  }

  /** Set a new hashed password and revoke all existing sessions. */
  @Operation(
      operationId = "post_auth_password_reset_confirm",
      summary = "Set a new hashed password and revoke all existing sessions.")
  @PostMapping("/auth/password-reset/confirm")
  public Map<String, String> postAuthPasswordResetConfirm() {
    return Stubs.notImplemented("POST /auth/password-reset/confirm");
  }

  /** Create an event owned by the signed-in organiser with its own public link. */
  @Operation(
      operationId = "post_events",
      summary = "Create an event owned by the signed-in organiser with its own public link.")
  @PostMapping("/events")
  public Map<String, String> postEvents() {
    return Stubs.notImplemented("POST /events");
  }

  /** List only the signed-in organiser's events with current count and maximum. */
  @Operation(
      operationId = "get_events",
      summary = "List only the signed-in organiser's events with current count and maximum.")
  @GetMapping("/events")
  public Map<String, String> getEvents() {
    return Stubs.notImplemented("GET /events");
  }

  /** Get one owned event with guest list and count. */
  @Operation(
      operationId = "get_events_by_id",
      summary = "Get one owned event with guest list and count.")
  @GetMapping("/events/{id}")
  public Map<String, String> getEventsById(@PathVariable("id") String id) {
    return Stubs.notImplemented("GET /events/{id}");
  }

  /** Edit event details and email current guests about the change. */
  @Operation(
      operationId = "put_events_by_id",
      summary = "Edit event details and email current guests about the change.")
  @PutMapping("/events/{id}")
  public Map<String, String> putEventsById(@PathVariable("id") String id) {
    return Stubs.notImplemented("PUT /events/{id}");
  }

  /** Cancel/delete an owned event and email guests it is cancelled. */
  @Operation(
      operationId = "delete_events_by_id",
      summary = "Cancel/delete an owned event and email guests it is cancelled.")
  @DeleteMapping("/events/{id}")
  public Map<String, String> deleteEventsById(@PathVariable("id") String id) {
    return Stubs.notImplemented("DELETE /events/{id}");
  }

  /** Public event details and remaining capacity only; never other guests' data. */
  @Operation(
      operationId = "get_public__events_by_token",
      summary = "Public event details and remaining capacity only; never other guests' data.")
  @GetMapping("/public/events/{token}")
  public Map<String, String> getPublicEventsByToken(@PathVariable("token") String token) {
    return Stubs.notImplemented("GET /public/events/{token}");
  }
}
