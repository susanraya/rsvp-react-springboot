package app.auth;

/**
 * The body POST /auth/signup returns once the account is created. Never carries the password, in
 * any form.
 *
 * @param organiserId the new account's identifier
 * @param email the email address the account was created with
 * @param emailVerified whether the email is verified yet; always false right after signup
 */
public record SignupResponse(String organiserId, String email, Boolean emailVerified) {}
