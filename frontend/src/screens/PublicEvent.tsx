// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";
import { DataForm } from "@/blocks";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Avatar, Tabs, Stat } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Check, X, Users, Clock, AlertCircle, CheckCircle } = Icons;

const PRODUCT = "rsvp react springboot";

const EVENT = {
  name: "Riverside Supper Club: winter session",
  when: "Friday 19 December 2026, 19:30",
  where: "The Old Malthouse, Bermondsey, London SE1",
  max_guests: 40,
  organiser: "Marta Vieira",
  cancelled_on: "8 December 2026",
};

// Simulated server records. Never rendered: the public page hides every other guest.
const ALREADY_RSVPD = [
  "priya.nandakumar@fastmail.com",
  "tom.okafor@gmail.com",
  "helena.strand@proton.me",
];

const RSVP_FIELDS = [
  { key: "guest_name", label: "Your name", required: true, placeholder: "The name for the door list" },
  { key: "guest_email", label: "Email", type: "email", required: true, placeholder: "Where your confirmation goes" },
  {
    key: "consent_given",
    label: "I agree that my name and email are held for this event",
    type: "checkbox",
    required: true,
  },
];

const PRIVACY_POINTS = [
  "Marta Vieira collects your name and email so she knows who is coming and can reach you if the evening changes.",
  "Your details are stored on the " + PRODUCT + " server for this event only, and are never shown to other guests.",
  "Your confirmation email carries a withdrawal link. Use it to give up your spot and erase your RSVP.",
];

const STATE_TABS = [
  { key: "open", label: "Spots left" },
  { key: "full", label: "Full" },
  { key: "cancelled", label: "Cancelled" },
  { key: "missing", label: "Link not found" },
  { key: "loading", label: "Loading" },
  { key: "error", label: "Server error" },
];

const MOTION_CSS = `
@keyframes rsvpRise { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
.rsvp-rise { animation: rsvpRise 450ms cubic-bezier(0.2, 0.7, 0.2, 1) both; }
@keyframes rsvpPulse { 0%, 100% { opacity: .35; } 50% { opacity: .15; } }
.rsvp-pulse { animation: rsvpPulse 800ms cubic-bezier(0.2, 0.7, 0.2, 1) infinite; }
@media (prefers-reduced-motion: reduce) { .rsvp-rise, .rsvp-pulse { animation: none; } }
`;

function SeatLadder({ taken, total, accent, hairline, fg }) {
  return (
    <div>
      <div className="flex flex-wrap gap-[6px]" aria-hidden="true">
        {Array.from({ length: total }).map((_, i) => (
          <span
            key={i}
            className="h-[22px] w-[6px] rounded-full transition-colors duration-[450ms]"
            style={{
              transitionTimingFunction: "cubic-bezier(0.2, 0.7, 0.2, 1)",
              backgroundColor: i < taken ? accent : "transparent",
              border: i < taken ? "1px solid " + accent : "1px solid " + hairline,
            }}
          />
        ))}
      </div>
      <p className="mt-[11px] text-[13px]" style={{ color: fg, fontVariantNumeric: "tabular-nums" }}>
        {taken} of {total} spots taken
      </p>
    </div>
  );
}

export default function Screen() {
  const navigate = useNavigate();
  const BG = brand.backgroundColor;
  const FG = brand.primaryColor;
  const ACCENT = brand.accentColor;
  const MUTED = "rgba(252, 250, 251, 0.64)";
  const HAIRLINE = "rgba(252, 250, 251, 0.16)";
  const SURFACE = "rgba(252, 250, 251, 0.045)";

  const [state, setState] = React.useState("open");
  const [count, setCount] = React.useState(34);
  const [done, setDone] = React.useState(null);
  const [formError, setFormError] = React.useState(null);
  const [draft, setDraft] = React.useState({ guest_name: "", guest_email: "", consent_given: false });
  const [checkedAt, setCheckedAt] = React.useState("2 minutes ago");

  const total = EVENT.max_guests;
  const taken = state === "full" ? total : count;
  const remaining = Math.max(total - taken, 0);
  const view = state === "open" && remaining === 0 ? "full" : state;

  const panelStyle = { backgroundColor: SURFACE, borderColor: HAIRLINE, color: FG };
  const focus =
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 transition-colors duration-[450ms]";

  function handleRsvp(values) {
    const merged = { ...draft, ...values };
    setDraft(merged);
    const email = String(merged.guest_email || "").trim().toLowerCase();
    if (!merged.consent_given) {
      setFormError("Tick the consent box so Marta can hold your name and email for this evening. Nothing is sent until you do.");
      return;
    }
    if (ALREADY_RSVPD.includes(email)) {
      setFormError(merged.guest_email + " has already RSVP'd to this event. One spot per email address, and your first confirmation still stands.");
      return;
    }
    if (count >= total) {
      setFormError("The last spot went while this page was open, so your RSVP was not recorded. Your details are kept here in case one frees up.");
      return;
    }
    setFormError(null);
    setCount(count + 1);
    setDone(merged);
  }

  function StatusPill({ label, tone }) {
    const live = tone === "live";
    return (
      <span
        className="inline-flex items-center gap-[6px] rounded-full border px-[14px] py-[6px] text-[13px]"
        style={{
          borderColor: live ? ACCENT : HAIRLINE,
          backgroundColor: live ? ACCENT : "transparent",
          color: FG,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {live ? <Check size={14} aria-hidden="true" /> : <AlertCircle size={14} aria-hidden="true" />}
        {label}
      </span>
    );
  }

  function Notice({ icon, title, body, action }) {
    return (
      <div className="rsvp-rise rounded-[50px] border p-[22px] sm:p-[58px]" style={panelStyle}>
        <div className="flex items-start gap-[12px]">
          <span style={{ color: ACCENT }}>{icon}</span>
          <div className="max-w-[378px]">
            <h2 className="text-[21px] font-semibold" style={{ fontFamily: brand.fontHeading }}>
              {title}
            </h2>
            <p className="mt-[11px] text-[15px] leading-[1.5]" style={{ color: MUTED }}>
              {body}
            </p>
            {action ? <div className="mt-[22px]">{action}</div> : null}
          </div>
        </div>
      </div>
    );
  }

  const primaryBtn = (
    <Button
      className={"rounded-full px-[22px] " + focus}
      style={{ backgroundColor: ACCENT, color: FG, outlineColor: FG }}
      onClick={() => navigate("rsvp-withdraw")}
    >
      Open my withdrawal link
    </Button>
  );

  return (
    <div className="min-h-full" style={{ backgroundColor: BG, color: FG, fontFamily: brand.fontBody }}>
      <style>{MOTION_CSS}</style>

      <div className="mx-auto w-full max-w-[1100px] px-[22px] py-[58px]">
        {/* Hero band */}
        <header className="border-b pb-[22px]" style={{ borderColor: HAIRLINE }}>
          <p className="text-[13px]" style={{ color: MUTED }}>
            Invitation from {EVENT.organiser}, sent with {PRODUCT}
          </p>
          <div className="mt-[11px] flex flex-wrap items-start justify-between gap-[14px]">
            <h1
              className="max-w-[640px] text-[28px] font-semibold leading-[1.15]"
              style={{ fontFamily: brand.fontHeading }}
            >
              {EVENT.name}
            </h1>
            {view === "open" ? (
              <StatusPill tone="live" label={remaining + " spots left"} />
            ) : view === "full" ? (
              <StatusPill label="Guest list full" />
            ) : view === "cancelled" ? (
              <StatusPill label="Event cancelled" />
            ) : null}
          </div>

          {view !== "missing" && view !== "error" ? (
            <dl className="mt-[22px] grid gap-[14px] sm:grid-cols-2">
              <div>
                <dt className="text-[13px]" style={{ color: MUTED }}>
                  When
                </dt>
                <dd className="mt-[6px] text-[15px]" style={{ fontVariantNumeric: "tabular-nums" }}>
                  {EVENT.when}
                </dd>
              </div>
              <div>
                <dt className="text-[13px]" style={{ color: MUTED }}>
                  Where
                </dt>
                <dd className="mt-[6px] text-[15px]">{EVENT.where}</dd>
              </div>
            </dl>
          ) : null}
        </header>

        <main className="mt-[58px] grid gap-[22px] lg:grid-cols-12">
          {/* Focal column */}
          <section className="lg:col-span-7">
            {view === "loading" ? (
              <div className="rounded-[50px] border p-[22px] sm:p-[58px]" style={panelStyle} aria-busy="true">
                <p className="text-[15px]" style={{ color: MUTED }}>
                  Checking the guest list for spots.
                </p>
                <div className="mt-[22px] space-y-[14px]">
                  {[58, 58, 22].map((h, i) => (
                    <div
                      key={i}
                      className="rsvp-pulse rounded-full"
                      style={{ height: h, backgroundColor: "rgba(252,250,251,0.2)" }}
                    />
                  ))}
                </div>
              </div>
            ) : view === "error" ? (
              <Notice
                icon={<AlertCircle size={22} aria-hidden="true" />}
                title="The RSVP server did not answer"
                body="Your name and email are still in the form. Nothing was sent, so try again in a moment or reload the link from your invitation."
                action={
                  <Button
                    className={"rounded-full px-[22px] " + focus}
                    style={{ backgroundColor: ACCENT, color: FG, outlineColor: FG }}
                    onClick={() => setState("open")}
                  >
                    Try again
                  </Button>
                }
              />
            ) : view === "missing" ? (
              <Notice
                icon={<X size={22} aria-hidden="true" />}
                title="This link does not open an event"
                body="The address may be mistyped, or the organiser deleted the event. Ask whoever invited you for a fresh link. No RSVP form is offered here."
              />
            ) : view === "cancelled" ? (
              <Notice
                icon={<X size={22} aria-hidden="true" />}
                title="Marta cancelled this evening"
                body={
                  "The supper club was called off on " +
                  EVENT.cancelled_on +
                  ". Everyone who had RSVP'd was emailed the same day, and no new RSVPs are accepted on this link."
                }
              />
            ) : view === "full" ? (
              <Notice
                icon={<Users size={22} aria-hidden="true" />}
                title="The guest list is full"
                body={
                  total +
                  " of " +
                  total +
                  " spots are taken. There is no waitlist. If a guest withdraws, the form reopens on this page, so it is worth looking again nearer the date."
                }
              />
            ) : done ? (
              <div className="rsvp-rise rounded-[50px] border p-[22px] sm:p-[58px]" style={panelStyle}>
                <div className="flex items-start gap-[12px]">
                  <span style={{ color: ACCENT }}>
                    <CheckCircle size={22} aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-[21px] font-semibold" style={{ fontFamily: brand.fontHeading }}>
                      You are on the list, {String(done.guest_name).split(" ")[0]}
                    </h2>
                    <p className="mt-[11px] max-w-[378px] text-[15px] leading-[1.5]" style={{ color: MUTED }}>
                      A confirmation is on its way to {done.guest_email}. It carries the date, the place and a
                      withdrawal link that frees your spot if your plans change.
                    </p>
                    <div className="mt-[22px] flex flex-wrap gap-[12px]">{primaryBtn}</div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rsvp-rise rounded-[50px] border p-[22px] sm:p-[58px]" style={panelStyle}>
                <h2 className="text-[21px] font-semibold" style={{ fontFamily: brand.fontHeading }}>
                  Take one of the {remaining} spots
                </h2>
                <p className="mt-[11px] max-w-[378px] text-[15px] leading-[1.5]" style={{ color: MUTED }}>
                  No account needed. One spot per email address.
                </p>

                {formError ? (
                  <div
                    role="alert"
                    className="rsvp-rise mt-[22px] flex items-start gap-[12px] rounded-[22px] border p-[14px] text-[14px] leading-[1.5]"
                    style={{ borderColor: ACCENT, backgroundColor: "rgba(200, 16, 46, 0.18)", color: FG }}
                  >
                    <AlertCircle size={16} aria-hidden="true" />
                    <span>{formError}</span>
                  </div>
                ) : null}

                <div className="mt-[22px]">
                  <DataForm
                    fields={RSVP_FIELDS}
                    defaultValues={draft}
                    submitLabel="Reserve my spot"
                    successMessage="RSVP recorded. Check your inbox for the confirmation."
                    onSubmit={handleRsvp}
                  />
                </div>
              </div>
            )}
          </section>

          {/* Secondary column */}
          <aside className="space-y-[22px] lg:col-span-5">
            {view !== "missing" && view !== "error" ? (
              <div className="rounded-[22px] border p-[22px]" style={panelStyle}>
                <Stat
                  label="Spots left"
                  value={view === "cancelled" ? "0" : String(remaining)}
                  hint={"of " + total + " places, checked " + checkedAt}
                />
                <div className="mt-[14px]">
                  <SeatLadder
                    taken={view === "cancelled" ? 0 : taken}
                    total={total}
                    accent={ACCENT}
                    hairline={HAIRLINE}
                    fg={MUTED}
                  />
                </div>
                <div className="mt-[14px]">
                  <Button
                    variant="ghost"
                    className={"rounded-full border px-[14px] text-[13px] " + focus}
                    style={{ borderColor: HAIRLINE, color: FG, outlineColor: FG }}
                    onClick={() => setCheckedAt("just now")}
                  >
                    <Clock size={14} aria-hidden="true" /> Check the count again
                  </Button>
                </div>
              </div>
            ) : null}

            <div className="rounded-[22px] border p-[22px]" style={panelStyle}>
              <h2 className="text-[15px] font-semibold" style={{ fontFamily: brand.fontHeading }}>
                What happens to your details
              </h2>
              <ul className="mt-[14px] space-y-[12px] text-[14px] leading-[1.5]" style={{ color: MUTED }}>
                {PRIVACY_POINTS.map((p) => (
                  <li key={p} className="flex gap-[12px]">
                    <span style={{ color: ACCENT }}>
                      <Check size={14} aria-hidden="true" />
                    </span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <div className="my-[14px]" style={{ borderTop: "1px solid " + HAIRLINE }} />
              <div className="flex items-center gap-[12px]">
                <Avatar name={EVENT.organiser} />
                <p className="text-[13px]" style={{ color: MUTED }}>
                  {EVENT.organiser} is the organiser. She is the only person who sees the guest list.
                </p>
              </div>
            </div>
          </aside>
        </main>

        {/* Preview of the states this link can be in */}
        <section className="mt-[58px] border-t pt-[22px]" style={{ borderColor: HAIRLINE }}>
          <h2 className="text-[13px]" style={{ color: MUTED }}>
            Preview this link in each state
          </h2>
          <div className="mt-[14px]">
            <Tabs
              tabs={STATE_TABS}
              active={state}
              onChange={(k) => {
                setState(k);
                setDone(null);
                setFormError(null);
              }}
            />
          </div>
          <p className="mt-[14px] text-[12px]" style={{ color: MUTED }}>
            Submitting tom.okafor@gmail.com shows the duplicate check; leaving the consent box unticked shows the
            consent message.
          </p>
        </section>
      </div>
    </div>
  );
}
