package app.auth;

import app.api.ApiError;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

/**
 * Handlers for the Auth component.
 *
 * <p>Every handler is a stub returning a placeholder. The shape comes from the approved API spec;
 * the behaviour does not exist yet.
 */
@RestController
public class AuthController {

  /** Create an organiser account and send a verification email. */
  @Operation(
      operationId = "post_auth_signup",
      summary = "Create an organiser account and send a verification email.")
  @ApiResponse(
      responseCode = "409",
      description = "Email already registered",
      content = @Content(schema = @Schema(implementation = ApiError.class)))
  @ApiResponse(
      responseCode = "422",
      description = "Validation failed",
      content = @Content(schema = @Schema(implementation = ApiError.class)))
  @PostMapping("/auth/signup")
  public SignupResponse postAuthSignup(@Valid @RequestBody SignupRequest body) {
    throw new ResponseStatusException(HttpStatus.NOT_IMPLEMENTED);
  }
}
