// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Input, Label, Checkbox, Tabs } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Check, X, Bell, Clock, ArrowLeft, AlertCircle, CheckCircle } = Icons;

const CB = "cubic-bezier(0.2, 0.7, 0.2, 1)";
const fg = (p) => `color-mix(in srgb, ${brand.primaryColor} ${p}%, transparent)`;
const ac = (p) => `color-mix(in srgb, ${brand.accentColor} ${p}%, transparent)`;

const KNOWN_ORGANISERS = [
  "susan.raya@quorq.ai",
  "maya.okonkwo@northquay.studio",
  "tomas.lindqvist@hamnfest.se",
];
const TAKEN_EMAILS = [
  "susan.raya@quorq.ai",
  "dalia.haddad@ambercollective.org",
  "jonas.pereira@portoclub.pt",
];

const RUNNING_ORDER = [
  { time: "Mon 14:02", title: "Event created", note: "Name, date, place and a cap on guests." },
  { time: "Mon 14:06", title: "Link shared", note: "One unguessable link. Guests never sign up." },
  { time: "Thu 21:40", title: "Cap reached", note: "The 60th RSVP closes the door by itself." },
  { time: "Fri 18:30", title: "Doors", note: "Guest list and count, live while you work it." },
];

const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v).trim());
const passwordProblem = (v) => {
  if (v.length < 10) return "Use at least 10 characters.";
  if (!/[a-zA-Z]/.test(v) || /^[^0-9]*$/.test(v)) return "Include at least one letter and one number.";
  return null;
};

function Field({ id, label, hint, error, ...rest }) {
  const described = [hint ? id + "-hint" : null, error ? id + "-error" : null].filter(Boolean).join(" ");
  return (
    <div>
      <Label htmlFor={id} className="block text-[13px] font-semibold" style={{ color: fg(90) }}>
        {label}
      </Label>
      {hint ? (
        <p id={id + "-hint"} className="mt-[6px] text-[12px] leading-[1.5]" style={{ color: fg(58) }}>
          {hint}
        </p>
      ) : null}
      <Input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={described || undefined}
        className="q-field q-focus mt-[6px] w-full rounded-full border px-[22px] py-[11px] text-[15px]"
        style={{
          minHeight: 48,
          borderColor: error ? brand.accentColor : fg(20),
          backgroundColor: fg(5),
          color: brand.primaryColor,
        }}
        {...rest}
      />
      {error ? (
        <p id={id + "-error"} className="mt-[6px] flex items-start gap-[6px] text-[13px]" style={{ color: fg(94) }}>
          <AlertCircle className="mt-[2px] h-4 w-4 shrink-0" aria-hidden="true" style={{ color: brand.accentColor }} />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}

export default function Screen() {
  const navigate = useNavigate();
  const [mode, setMode] = React.useState("signin");
  const [email, setEmail] = React.useState("susan.raya@quorq.ai");
  const [password, setPassword] = React.useState("");
  const [newPassword, setNewPassword] = React.useState("");
  const [confirm, setConfirm] = React.useState("");
  const [resetEmail, setResetEmail] = React.useState("");
  const [keep, setKeep] = React.useState(true);
  const [errors, setErrors] = React.useState({});
  const [formError, setFormError] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [notice, setNotice] = React.useState(true);
  const timer = React.useRef(null);

  React.useEffect(() => () => clearTimeout(timer.current), []);

  const run = (done) => {
    setBusy(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setBusy(false);
      done();
    }, 700);
  };

  const go = (next) => {
    setMode(next);
    setErrors({});
    setFormError("");
  };

  const submitSignIn = (e) => {
    e.preventDefault();
    const next = {};
    if (!isEmail(email)) next.email = "Enter an email like name@venue.co.uk.";
    if (!password) next.password = "Enter your password.";
    setErrors(next);
    setFormError("");
    if (Object.keys(next).length) return;
    run(() => {
      if (KNOWN_ORGANISERS.includes(email.trim().toLowerCase())) {
        setNotice(false);
        navigate("dashboard");
      } else {
        setFormError("We couldn't sign you in. Check the email and password, then try again.");
      }
    });
  };

  const submitRegister = (e) => {
    e.preventDefault();
    const next = {};
    if (!isEmail(email)) next.email = "Enter an email like name@venue.co.uk.";
    else if (TAKEN_EMAILS.includes(email.trim().toLowerCase())) next.email = "That email already has an account.";
    const pp = passwordProblem(password);
    if (pp) next.password = pp;
    setErrors(next);
    setFormError("");
    if (Object.keys(next).length) return;
    run(() => setMode("registered"));
  };

  const submitReset = (e) => {
    e.preventDefault();
    if (!isEmail(resetEmail)) {
      setErrors({ resetEmail: "Enter an email like name@venue.co.uk." });
      return;
    }
    setErrors({});
    run(() => setMode("reset-sent"));
  };

  const submitNewPassword = (e) => {
    e.preventDefault();
    const next = {};
    const pp = passwordProblem(newPassword);
    if (pp) next.newPassword = pp;
    if (confirm !== newPassword) next.confirm = "Both passwords must match.";
    setErrors(next);
    if (Object.keys(next).length) return;
    run(() => setMode("updated"));
  };

  const css = `
    .q-focus:focus-visible { outline: 2px solid ${brand.primaryColor}; outline-offset: 2px; }
    .q-field::placeholder { color: ${fg(36)}; }
    .q-field:hover { border-color: ${fg(34)}; }
    .q-field { transition: border-color 450ms ${CB}, background-color 450ms ${CB}; }
    .q-btn { transition: transform 450ms ${CB}, background-color 450ms ${CB}, border-color 450ms ${CB}; }
    .q-btn:hover:not(:disabled) { transform: translateY(-1px); }
    .q-btn:active:not(:disabled) { transform: translateY(0); }
    .q-btn:disabled { opacity: .55; cursor: not-allowed; }
    .q-panel { animation: q-rise 450ms ${CB} both; }
    .q-row { transition: background-color 700ms ${CB}; }
    .q-row:hover { background-color: ${fg(4)}; }
    @keyframes q-rise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
    @media (prefers-reduced-motion: reduce) {
      .q-panel { animation: none; }
      .q-btn:hover:not(:disabled) { transform: none; }
      * { transition-duration: 1ms !important; }
    }
  `;

  const primaryBtn = "q-btn q-focus w-full rounded-full border px-[22px] text-[15px] font-semibold";
  const primaryStyle = {
    minHeight: 48,
    backgroundColor: brand.accentColor,
    borderColor: brand.accentColor,
    color: brand.primaryColor,
  };
  const quietBtn = "q-btn q-focus rounded-full px-[11px] py-[11px] text-[13px] font-medium underline underline-offset-4";

  const tabbed = mode === "signin" || mode === "register";

  return (
    <div className="min-h-screen" style={{ backgroundColor: brand.backgroundColor, color: brand.primaryColor, fontFamily: brand.fontBody }}>
      <style>{css}</style>

      <header className="flex flex-wrap items-center justify-between gap-[14px] border-b px-[22px] py-[14px]" style={{ borderColor: fg(14) }}>
        <p className="flex items-center gap-[11px] text-[15px] font-semibold tracking-tight">
          <span>QUORQ</span>
          <span className="rounded-full px-[12px] py-[2px] text-[12px] font-semibold uppercase tracking-[0.12em]" style={{ backgroundColor: brand.accentColor }}>
            rsvp
          </span>
        </p>
        <nav className="flex items-center gap-[6px]" aria-label="Guest links">
          <button type="button" className={quietBtn} style={{ color: fg(72) }} onClick={() => navigate("public-event")}>
            Open a public invite
          </button>
          <button type="button" className={quietBtn} style={{ color: fg(72) }} onClick={() => navigate("rsvp-withdraw")}>
            Withdraw an RSVP
          </button>
        </nav>
      </header>

      <main className="mx-auto grid max-w-[1180px] grid-cols-1 gap-[58px] px-[22px] py-[58px] lg:grid-cols-12 lg:gap-[22px]">
        <section className="lg:col-span-7">
          <h1 className="max-w-[18ch] text-[28px] font-semibold leading-[1.15]">Sign in to run the door.</h1>
          <p className="mt-[14px] max-w-[52ch] text-[15px] leading-[1.6]" style={{ color: fg(64) }}>
            Your events, your guest lists, your caps. Nobody else's organiser account can see them.
          </p>

          <h2 className="mt-[58px] text-[13px] font-semibold uppercase tracking-[0.14em]" style={{ color: fg(52) }}>
            Running order of a night
          </h2>
          <ol className="mt-[14px]" style={{ fontVariantNumeric: "tabular-nums" }}>
            {RUNNING_ORDER.map((item) => (
              <li
                key={item.time}
                className="q-row grid grid-cols-[88px_1fr] items-baseline gap-x-[22px] gap-y-[6px] border-t px-[11px] py-[22px] sm:grid-cols-[104px_1fr]"
                style={{ borderColor: fg(14) }}
              >
                <span className="text-[13px] font-semibold" style={{ color: brand.accentColor }}>{item.time}</span>
                <span>
                  <span className="block text-[15px] font-semibold">{item.title}</span>
                  <span className="mt-[6px] block text-[13px] leading-[1.6]" style={{ color: fg(60) }}>{item.note}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="border-t px-[11px] pt-[22px] text-[13px]" style={{ borderColor: fg(14), color: fg(52) }}>
            No guest accounts. No waitlist. The cap is the cap.
          </p>
        </section>

        <section className="lg:col-span-5">
          <div className="ml-auto w-full max-w-[378px] rounded-[50px] border p-[22px]" style={{ borderColor: fg(16), backgroundColor: fg(4) }}>
            {notice ? (
              <div className="mb-[22px] flex items-start gap-[11px] rounded-[22px] border px-[14px] py-[12px]" style={{ borderColor: fg(16) }}>
                <Clock className="mt-[2px] h-4 w-4 shrink-0" aria-hidden="true" style={{ color: fg(64) }} />
                <p className="flex-1 text-[13px] leading-[1.5]" style={{ color: fg(72) }}>
                  Signed out. Your session ended after 30 minutes idle.
                </p>
                <button type="button" aria-label="Dismiss the signed-out message" className="q-focus rounded-full p-[6px]" onClick={() => setNotice(false)}>
                  <X className="h-4 w-4" aria-hidden="true" style={{ color: fg(64) }} />
                </button>
              </div>
            ) : null}

            {tabbed ? (
              <Tabs
                className="mb-[22px]"
                tabs={[{ key: "signin", label: "Sign in" }, { key: "register", label: "Create account" }]}
                active={mode}
                onChange={(k) => go(k)}
              />
            ) : null}

            {mode === "signin" ? (
              <form className="q-panel" onSubmit={submitSignIn} noValidate>
                <h2 className="text-[21px] font-semibold">Sign in</h2>
                <p className="mt-[6px] text-[13px] leading-[1.6]" style={{ color: fg(62) }}>
                  Pick up the events you own, exactly where you left them.
                </p>

                {formError ? (
                  <p role="alert" className="mt-[14px] flex items-start gap-[11px] rounded-[22px] border px-[14px] py-[12px] text-[13px] leading-[1.5]" style={{ borderColor: brand.accentColor, backgroundColor: ac(16) }}>
                    <AlertCircle className="mt-[1px] h-4 w-4 shrink-0" aria-hidden="true" style={{ color: brand.primaryColor }} />
                    <span>{formError}</span>
                  </p>
                ) : null}

                <div className="mt-[22px] space-y-[14px]">
                  <Field id="signin-email" label="Email" type="email" autoComplete="email" value={email} error={errors.email} onChange={(e) => setEmail(e.target.value)} />
                  <Field id="signin-password" label="Password" type="password" autoComplete="current-password" placeholder="&lt;your-password&gt;" value={password} error={errors.password} onChange={(e) => setPassword(e.target.value)} />
                  <div className="flex items-center gap-[11px] py-[6px]">
                    <Checkbox id="keep-signed-in" checked={keep} onChange={(e) => setKeep(e && e.target ? e.target.checked : !keep)} />
                    <Label htmlFor="keep-signed-in" className="text-[13px]" style={{ color: fg(74) }}>Keep me signed in for 30 days</Label>
                  </div>
                  <Button type="submit" disabled={busy} className={primaryBtn} style={primaryStyle}>
                    {busy ? "Signing you in…" : "Sign in"}
                  </Button>
                  <div className="text-center">
                    <button type="button" className={quietBtn} style={{ color: fg(70) }} onClick={() => { setResetEmail(email); go("reset"); }}>
                      Forgot your password?
                    </button>
                  </div>
                </div>
              </form>
            ) : null}

            {mode === "register" ? (
              <form className="q-panel" onSubmit={submitRegister} noValidate>
                <h2 className="text-[21px] font-semibold">Create account</h2>
                <p className="mt-[6px] text-[13px] leading-[1.6]" style={{ color: fg(62) }}>
                  You'll verify your email before your first event opens for RSVPs.
                </p>
                <div className="mt-[22px] space-y-[14px]">
                  <Field id="new-email" label="Email" type="email" autoComplete="email" value={email} error={errors.email} onChange={(e) => setEmail(e.target.value)} />
                  {errors.email === "That email already has an account." ? (
                    <button type="button" className={quietBtn} style={{ color: brand.primaryColor }} onClick={() => go("signin")}>
                      Sign in with this email instead
                    </button>
                  ) : null}
                  <Field
                    id="new-password"
                    label="Password"
                    type="password"
                    autoComplete="new-password"
                    placeholder="&lt;set-a-password&gt;"
                    hint="At least 10 characters, with a letter and a number."
                    value={password}
                    error={errors.password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <Button type="submit" disabled={busy} className={primaryBtn} style={primaryStyle}>
                    {busy ? "Creating your account…" : "Create account"}
                  </Button>
                </div>
              </form>
            ) : null}

            {mode === "registered" ? (
              <div className="q-panel" role="status">
                <CheckCircle className="h-6 w-6" aria-hidden="true" style={{ color: brand.accentColor }} />
                <h2 className="mt-[14px] text-[21px] font-semibold">Check your inbox</h2>
                <p className="mt-[11px] text-[15px] leading-[1.6]" style={{ color: fg(72) }}>
                  We sent a verification link to {email.trim()}. Open it and your dashboard unlocks.
                </p>
                <div className="mt-[22px] space-y-[14px]">
                  <Button type="button" className={primaryBtn} style={primaryStyle} onClick={() => navigate("verify-email")}>
                    Go to email verification
                  </Button>
                  <div className="text-center">
                    <button type="button" className={quietBtn} style={{ color: fg(70) }} onClick={() => { setPassword(""); go("register"); }}>
                      Use a different email
                    </button>
                  </div>
                </div>
              </div>
            ) : null}

            {mode === "reset" ? (
              <form className="q-panel" onSubmit={submitReset} noValidate>
                <button type="button" className="q-btn q-focus mb-[14px] flex items-center gap-[6px] rounded-full py-[6px] text-[13px]" style={{ color: fg(68) }} onClick={() => go("signin")}>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Back to sign in
                </button>
                <h2 className="text-[21px] font-semibold">Reset your password</h2>
                <p className="mt-[6px] text-[13px] leading-[1.6]" style={{ color: fg(62) }}>
                  Enter the email you organise with. If it matches an account, a link arrives within a minute.
                </p>
                <div className="mt-[22px] space-y-[14px]">
                  <Field id="reset-email" label="Email" type="email" autoComplete="email" value={resetEmail} error={errors.resetEmail} onChange={(e) => setResetEmail(e.target.value)} />
                  <Button type="submit" disabled={busy} className={primaryBtn} style={primaryStyle}>
                    {busy ? "Sending the link…" : "Email me a reset link"}
                  </Button>
                </div>
              </form>
            ) : null}

            {mode === "reset-sent" ? (
              <div className="q-panel" role="status">
                <Bell className="h-6 w-6" aria-hidden="true" style={{ color: brand.accentColor }} />
                <h2 className="mt-[14px] text-[21px] font-semibold">The link is on its way</h2>
                <p className="mt-[11px] text-[15px] leading-[1.6]" style={{ color: fg(72) }}>
                  If {resetEmail.trim()} has an account, a reset link is in that inbox. It works once and expires 30 minutes after it was sent.
                </p>
                <div className="mt-[22px] space-y-[14px]">
                  <Button type="button" className={primaryBtn} style={primaryStyle} onClick={() => go("newpassword")}>
                    I've opened the link
                  </Button>
                  <div className="text-center">
                    <button type="button" className={quietBtn} style={{ color: fg(70) }} onClick={() => go("signin")}>Back to sign in</button>
                  </div>
                </div>
              </div>
            ) : null}

            {mode === "newpassword" ? (
              <form className="q-panel" onSubmit={submitNewPassword} noValidate>
                <h2 className="text-[21px] font-semibold">Set a new password</h2>
                <p className="mt-[6px] text-[13px] leading-[1.6]" style={{ color: fg(62) }}>
                  Saving this ends every other session, on every device.
                </p>
                <div className="mt-[22px] space-y-[14px]">
                  <Field
                    id="reset-new-password"
                    label="New password"
                    type="password"
                    autoComplete="new-password"
                    placeholder="&lt;set-a-password&gt;"
                    hint="At least 10 characters, with a letter and a number."
                    value={newPassword}
                    error={errors.newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                  />
                  <Field id="reset-confirm" label="Repeat new password" type="password" autoComplete="new-password" placeholder="&lt;repeat-password&gt;" value={confirm} error={errors.confirm} onChange={(e) => setConfirm(e.target.value)} />
                  <Button type="submit" disabled={busy} className={primaryBtn} style={primaryStyle}>
                    {busy ? "Saving your password…" : "Save new password"}
                  </Button>
                  <div className="text-center">
                    <button type="button" className={quietBtn} style={{ color: fg(70) }} onClick={() => go("expired")}>
                      My link has expired
                    </button>
                  </div>
                </div>
              </form>
            ) : null}

            {mode === "updated" ? (
              <div className="q-panel" role="status">
                <CheckCircle className="h-6 w-6" aria-hidden="true" style={{ color: brand.accentColor }} />
                <h2 className="mt-[14px] text-[21px] font-semibold">Password updated</h2>
                <p className="mt-[11px] text-[15px] leading-[1.6]" style={{ color: fg(72) }}>
                  Other sessions were signed out. Use the new password from here on.
                </p>
                <Button type="button" className={primaryBtn + " mt-[22px]"} style={primaryStyle} onClick={() => { setPassword(""); setNewPassword(""); setConfirm(""); setNotice(false); go("signin"); }}>
                  Sign in
                </Button>
              </div>
            ) : null}

            {mode === "expired" ? (
              <div className="q-panel" role="alert">
                <AlertCircle className="h-6 w-6" aria-hidden="true" style={{ color: brand.accentColor }} />
                <h2 className="mt-[14px] text-[21px] font-semibold">This reset link has expired</h2>
                <p className="mt-[11px] text-[15px] leading-[1.6]" style={{ color: fg(72) }}>
                  A reset link lasts 30 minutes and can be used once. Ask for a fresh one and we'll send it now.
                </p>
                <div className="mt-[22px] space-y-[14px]">
                  <Button type="button" className={primaryBtn} style={primaryStyle} onClick={() => go("reset")}>
                    Send a new link
                  </Button>
                  <div className="text-center">
                    <button type="button" className={quietBtn} style={{ color: fg(70) }} onClick={() => go("signin")}>Back to sign in</button>
                  </div>
                </div>
              </div>
            ) : null}
          </div>

          <p className="ml-auto mt-[22px] w-full max-w-[378px] px-[22px] text-[12px] leading-[1.6]" style={{ color: fg(48) }}>
            Passwords are stored hashed. We email you only about your account and your events.
          </p>
        </section>
      </main>
    </div>
  );
}
