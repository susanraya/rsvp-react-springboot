// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Empty } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Check, X, ChevronRight, Calendar, Clock, AlertCircle, CheckCircle } = Icons;

const ORGANISER = { name: "Nadia Osei", email: "nadia.osei@harbourlights.org" };

const SENDER = "invites@rsvp-react-springboot.app";

const INITIAL_SENDS = [
  { id: "s-3", at: "11 Dec 2026, 09:41", status: "Delivered", note: "Link valid until 12 Dec, 09:41" },
  { id: "s-2", at: "10 Dec 2026, 18:12", status: "Delivered", note: "Opened once, link not used" },
  { id: "s-1", at: "10 Dec 2026, 18:04", status: "Bounced", note: "Mailbox was full, we tried again 8 minutes later" },
];

const UNLOCKS = [
  { title: "Create an event", body: "Name, date, place and a maximum guest count." },
  { title: "Share one public link", body: "Guests RSVP with a name and email, no account needed." },
  { title: "Watch the count", body: "The guest list and remaining spots update as replies land." },
];

const VIEWS = [
  { key: "prompt", label: "Waiting to verify" },
  { key: "checking", label: "Checking link" },
  { key: "verified", label: "Verified" },
  { key: "expired", label: "Link expired" },
  { key: "sendfail", label: "Resend failed" },
];

function StatusChip({ status }) {
  const filled = status === "Bounced";
  const Icon = status === "Bounced" ? AlertCircle : status === "Queued" ? Clock : Check;
  return (
    <span
      className="inline-flex shrink-0 items-center gap-[6px] whitespace-nowrap rounded-full border px-[12px] py-[6px] text-[12px]"
      style={
        filled
          ? { backgroundColor: "var(--accent)", borderColor: "var(--accent)", color: "var(--fg)" }
          : { borderColor: "var(--line)", color: "var(--fg)" }
      }
    >
      <Icon size={13} aria-hidden="true" />
      {status}
    </span>
  );
}

export default function Screen() {
  const navigate = useNavigate();
  const [view, setView] = React.useState("prompt");
  const [sendState, setSendState] = React.useState("idle");
  const [cooldown, setCooldown] = React.useState(0);
  const [sends, setSends] = React.useState(INITIAL_SENDS);
  const [failNext, setFailNext] = React.useState(false);

  React.useEffect(() => {
    if (cooldown <= 0) return;
    const id = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(id);
  }, [cooldown]);

  React.useEffect(() => {
    if (sendState !== "sending") return;
    const id = setTimeout(() => {
      if (failNext) {
        setSendState("error");
        return;
      }
      setSendState("sent");
      setCooldown(45);
      setSends((prev) =>
        [
          {
            id: "s-" + (prev.length + 1),
            at: "11 Dec 2026, 14:0" + Math.min(9, prev.length + 1),
            status: "Queued",
            note: "Handed to our mail provider, usually arrives in under a minute",
          },
        ].concat(prev).slice(0, 6)
      );
    }, 1100);
    return () => clearTimeout(id);
  }, [sendState, failNext]);

  React.useEffect(() => {
    if (view !== "checking") return;
    const id = setTimeout(() => setView("verified"), 1600);
    return () => clearTimeout(id);
  }, [view]);

  const resend = () => {
    if (cooldown > 0 || sendState === "sending") return;
    setSendState("sending");
  };

  const busy = sendState === "sending";
  const verified = view === "verified";
  const expired = view === "expired";

  const heading = verified ? "Email verified" : expired ? "That link has expired" : "Verify your email";
  const standfirst = verified
    ? ORGANISER.email + " is confirmed. Your events are unlocked and nothing else is waiting on you."
    : view === "checking"
    ? "Checking the link you opened. Hold on a moment."
    : expired
    ? "Verification links last 24 hours. Send yourself a fresh one and it works the same way."
    : "Your account is made. Open the link we sent to " + ORGANISER.email + " and event creation unlocks.";

  const shell = {
    backgroundColor: brand.backgroundColor,
    color: brand.primaryColor,
    fontFamily: brand.fontBody,
    "--fg": brand.primaryColor,
    "--accent": brand.accentColor,
    "--bg": brand.backgroundColor,
    "--line": "color-mix(in srgb, " + brand.primaryColor + " 16%, transparent)",
    "--muted": "color-mix(in srgb, " + brand.primaryColor + " 72%, " + brand.backgroundColor + ")",
    "--surface": "color-mix(in srgb, " + brand.primaryColor + " 5%, " + brand.backgroundColor + ")",
  };

  const pill = "inline-flex min-h-[44px] items-center justify-center gap-[6px] rounded-full px-[22px] text-[14px] font-semibold transition-all duration-[450ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] rsvp-focus";

  return (
    <div className="min-h-full w-full" style={shell}>
      <style>{`
        @keyframes rsvpRise { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
        @keyframes rsvpPop { from { opacity: 0; transform: scale(0.88); } to { opacity: 1; transform: none; } }
        .rsvp-anim { animation: rsvpRise 700ms cubic-bezier(0.2,0.7,0.2,1) both; }
        .rsvp-pop { animation: rsvpPop 450ms cubic-bezier(0.2,0.7,0.2,1) both; }
        .rsvp-focus:focus-visible { outline: 2px solid var(--fg); outline-offset: 3px; }
        @media (prefers-reduced-motion: reduce) {
          .rsvp-anim, .rsvp-pop { animation: none !important; }
          * { transition-duration: 1ms !important; }
        }
      `}</style>

      <header className="border-b" style={{ borderColor: "var(--line)" }}>
        <div className="mx-auto w-full max-w-[778px] px-[22px] pb-[22px] pt-[58px]">
          <h1 className="text-[28px] font-semibold leading-[1.15]" style={{ fontFamily: brand.fontHeading }}>
            {heading}
          </h1>
          <p className="mt-[11px] max-w-[378px] text-[15px] leading-[1.55]" style={{ color: "var(--muted)" }}>
            {standfirst}
          </p>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[778px] px-[22px] pb-[58px] pt-[22px]">
        {view === "checking" ? (
          <section aria-busy="true" aria-label="Checking your verification link" className="rounded-[50px] border p-[22px] sm:p-[58px]" style={{ borderColor: "var(--line)", backgroundColor: "var(--surface)" }}>
            <div className="flex flex-col gap-[22px] md:flex-row md:items-center">
              <div className="w-full md:w-[38%]">
                <div className="h-[14px] w-[70%] animate-pulse rounded-full" style={{ backgroundColor: "var(--line)" }} />
                <div className="mt-[11px] h-[14px] w-[45%] animate-pulse rounded-full" style={{ backgroundColor: "var(--line)" }} />
              </div>
              <div className="w-full md:w-[62%]">
                <div className="h-[22px] w-[80%] animate-pulse rounded-full" style={{ backgroundColor: "var(--line)" }} />
                <div className="mt-[14px] h-[44px] w-[220px] animate-pulse rounded-full" style={{ backgroundColor: "var(--line)" }} />
              </div>
            </div>
            <p className="mt-[22px] text-[13px]" style={{ color: "var(--muted)" }}>
              Matching the token in your link against this account.
            </p>
          </section>
        ) : (
          <section
            key={view}
            className="rsvp-anim overflow-hidden rounded-[50px] border"
            style={{ borderColor: "var(--line)", backgroundColor: "var(--surface)" }}
          >
            <div className="flex flex-col md:flex-row">
              <div
                className="border-b border-dashed p-[22px] sm:p-[58px] md:w-[38%] md:border-b-0 md:border-r"
                style={{ borderColor: "var(--line)" }}
              >
                <p className="text-[12px]" style={{ color: "var(--muted)" }}>
                  Organiser account
                </p>
                <p className="mt-[6px] break-all text-[15px] font-semibold">{ORGANISER.email}</p>
                <p className="mt-[6px] text-[13px]" style={{ color: "var(--muted)" }}>
                  {ORGANISER.name}
                </p>
                <div className="mt-[14px]">
                  <StatusChip status={verified ? "Delivered" : "Queued"} />
                </div>
                <p className="mt-[14px] text-[12px] leading-[1.5]" style={{ color: "var(--muted)", fontVariantNumeric: "tabular-nums" }}>
                  {verified ? "Verified 11 Dec 2026, 14:12" : sends.length + " verification emails sent since 10 Dec"}
                </p>
              </div>

              <div className="p-[22px] sm:p-[58px] md:w-[62%]">
                {verified ? (
                  <div>
                    <span
                      className="rsvp-pop inline-flex h-[58px] w-[58px] items-center justify-center rounded-full"
                      style={{ backgroundColor: "var(--accent)", color: "var(--fg)" }}
                    >
                      <CheckCircle size={26} aria-hidden="true" />
                    </span>
                    <h2 className="mt-[14px] text-[21px] font-semibold" style={{ fontFamily: brand.fontHeading }}>
                      You are in
                    </h2>
                    <p className="mt-[11px] text-[15px] leading-[1.55]" style={{ color: "var(--muted)" }}>
                      Your first event takes a name, a date, a place and a guest limit. The public link comes with it.
                    </p>
                    <div className="mt-[22px] flex flex-wrap items-center gap-[12px]">
                      <Button
                        className={pill}
                        style={{ backgroundColor: "var(--accent)", color: "var(--fg)", border: "1px solid var(--accent)" }}
                        onClick={() => navigate("dashboard")}
                      >
                        Go to my events
                        <ChevronRight size={16} aria-hidden="true" />
                      </Button>
                      <button
                        type="button"
                        className="rsvp-focus min-h-[44px] rounded-full px-[12px] text-[14px] underline underline-offset-4"
                        style={{ color: "var(--muted)" }}
                        onClick={() => navigate("auth")}
                      >
                        Sign in as someone else
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <h2 className="text-[21px] font-semibold leading-[1.25]" style={{ fontFamily: brand.fontHeading }}>
                      {expired ? "Send yourself a new link" : "Open the link, or send it again"}
                    </h2>
                    <p className="mt-[11px] text-[15px] leading-[1.55]" style={{ color: "var(--muted)" }}>
                      {expired
                        ? "The link from 10 Dec expired at 18:04 on 11 Dec. Expired links cannot be reused, so we will issue a fresh one."
                        : "Look for a message from " + SENDER + " with the subject “Confirm your organiser email”. It expires 24 hours after it is sent."}
                    </p>

                    <div
                      className="mt-[22px] flex items-start gap-[12px] rounded-[22px] border p-[14px]"
                      style={{ borderColor: "var(--line)" }}
                    >
                      <AlertCircle size={16} aria-hidden="true" className="mt-[2px] shrink-0" />
                      <p className="text-[13px] leading-[1.5]">
                        Creating and editing events stays locked until this email is verified. Nothing you have entered is lost.
                      </p>
                    </div>

                    <div className="mt-[22px] flex flex-wrap items-center gap-[12px]">
                      <Button
                        className={pill}
                        style={{
                          backgroundColor: "var(--accent)",
                          color: "var(--fg)",
                          border: "1px solid var(--accent)",
                          opacity: busy || cooldown > 0 ? 0.55 : 1,
                          cursor: busy || cooldown > 0 ? "not-allowed" : "pointer",
                        }}
                        disabled={busy || cooldown > 0}
                        onClick={resend}
                      >
                        {busy ? "Sending the link" : cooldown > 0 ? "Resend in " + cooldown + "s" : "Resend verification email"}
                      </Button>
                      <button
                        type="button"
                        className="rsvp-focus min-h-[44px] rounded-full px-[12px] text-[14px] underline underline-offset-4"
                        style={{ color: "var(--muted)" }}
                        onClick={() => setView("checking")}
                      >
                        I have the link open
                      </button>
                    </div>

                    <p role="status" aria-live="polite" className="mt-[14px] text-[13px] leading-[1.5]" style={{ color: "var(--muted)" }}>
                      {sendState === "sending"
                        ? "Handing the email to our mail provider."
                        : sendState === "sent"
                        ? "New link sent to " + ORGANISER.email + ". It replaces the earlier one."
                        : sendState === "error"
                        ? ""
                        : "Sent 11 Dec 2026, 09:41. You can ask for another one at any time."}
                    </p>

                    {sendState === "error" ? (
                      <div
                        className="rsvp-anim mt-[14px] flex items-start gap-[12px] rounded-[22px] border p-[14px]"
                        style={{ borderColor: "var(--accent)" }}
                      >
                        <X size={16} aria-hidden="true" className="mt-[2px] shrink-0" />
                        <p className="text-[13px] leading-[1.5]">
                          Our mail provider refused the send and logged it. Your account is untouched. Try once more, or write to
                          help@rsvp-react-springboot.app and we will verify you by hand.
                        </p>
                      </div>
                    ) : null}
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        <div className="mt-[22px] grid gap-[22px] md:grid-cols-2">
          <section className="rounded-[50px] border p-[22px]" style={{ borderColor: "var(--line)" }} aria-labelledby="unlocks-title">
            <h2 id="unlocks-title" className="text-[21px] font-semibold" style={{ fontFamily: brand.fontHeading }}>
              {verified ? "What you can do now" : "What verifying unlocks"}
            </h2>
            <ul className="mt-[14px] space-y-[14px]">
              {UNLOCKS.map((u) => (
                <li key={u.title} className="flex items-start gap-[12px]">
                  <Calendar size={16} aria-hidden="true" className="mt-[3px] shrink-0" style={{ color: "var(--accent)" }} />
                  <div>
                    <p className="text-[15px] font-semibold">{u.title}</p>
                    <p className="mt-[6px] text-[13px] leading-[1.5]" style={{ color: "var(--muted)" }}>
                      {u.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-[50px] border p-[22px]" style={{ borderColor: "var(--line)" }} aria-labelledby="sends-title">
            <h2 id="sends-title" className="text-[21px] font-semibold" style={{ fontFamily: brand.fontHeading }}>
              Send history
            </h2>
            {sends.length === 0 ? (
              <Empty
                title="No verification emails yet"
                description="Ask for a link and every attempt is listed here with the time it was sent."
                className="mt-[14px]"
              />
            ) : (
              <ol className="mt-[14px]" style={{ fontVariantNumeric: "tabular-nums" }}>
                {sends.map((s) => (
                  <li
                    key={s.id}
                    className="flex items-start justify-between gap-[12px] border-t pt-[12px] first:border-t-0 first:pt-0 [&+li]:mt-[12px]"
                    style={{ borderColor: "var(--line)" }}
                  >
                    <div>
                      <p className="text-[14px]">{s.at}</p>
                      <p className="mt-[6px] text-[12px] leading-[1.5]" style={{ color: "var(--muted)" }}>
                        {s.note}
                      </p>
                    </div>
                    <StatusChip status={s.status} />
                  </li>
                ))}
              </ol>
            )}
            <p className="mt-[14px] text-[12px] leading-[1.5]" style={{ color: "var(--muted)" }}>
              Only the newest link works. Older ones stop as soon as a new one is sent.
            </p>
          </section>
        </div>

        <div className="mt-[58px] border-t pt-[14px]" style={{ borderColor: "var(--line)" }}>
          <fieldset>
            <legend className="text-[12px]" style={{ color: "var(--muted)" }}>
              Preview this screen in another state
            </legend>
            <div className="mt-[11px] flex flex-wrap gap-[6px]">
              {VIEWS.map((v) => {
                const active = v.key === "sendfail" ? failNext && view === "prompt" : view === v.key && !failNext;
                return (
                  <button
                    key={v.key}
                    type="button"
                    className="rsvp-focus min-h-[44px] rounded-full border px-[14px] text-[12px] transition-colors duration-[450ms] ease-[cubic-bezier(0.2,0.7,0.2,1)]"
                    style={{
                      borderColor: active ? "var(--fg)" : "var(--line)",
                      color: active ? brand.backgroundColor : "var(--muted)",
                      backgroundColor: active ? "var(--fg)" : "transparent",
                    }}
                    aria-pressed={active}
                    onClick={() => {
                      setSendState("idle");
                      setCooldown(0);
                      if (v.key === "sendfail") {
                        setFailNext(true);
                        setView("prompt");
                      } else {
                        setFailNext(false);
                        setView(v.key);
                      }
                    }}
                  >
                    {v.label}
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>
      </main>
    </div>
  );
}
