package app.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/**
 * The body of POST /auth/signup.
 *
 * @param email the organiser's email address, must be a valid format
 * @param password the organiser's chosen password, must meet the stated requirements
 */
public record SignupRequest(
    @NotBlank @Email String email, @NotBlank @Size(min = 8, max = 255) String password) {}
