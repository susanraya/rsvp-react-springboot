// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Label, Separator } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Check, X, AlertCircle } = Icons;

// Withdraw RSVP (US-017) - public page opened from the confirmation email link.
const EVENT = {
  name: "Harbour Lights Supper Club",
  date: "Saturday 19 December 2026, 19:30",
  place: "Pier 9 Warehouse, Rotterdam",
  maxGuests: 48,
  taken: 42,
  organiser: "Mireille Vermeer",
};

const GUEST = {
  name: "Noor el Amrani",
  email: "noor.elamrani@kpnmail.nl",
  ref: "RSVP-4417",
  sentOn: "4 December 2026",
  withdrewOn: "8 December 2026",
};

const VIEWS = [
  { key: "confirm", label: "Confirm" },
  { key: "verifying", label: "Checking link" },
  { key: "withdrawn", label: "Withdrawn" },
  { key: "gone", label: "Nothing to withdraw" },
  { key: "error", label: "Link error" },
];

function tint(hex, alpha) {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  return "rgba(" + ((n >> 16) & 255) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + alpha + ")";
}

export default function Screen() {
  const navigate = useNavigate();
  const [view, setView] = React.useState("confirm");
  const [confirming, setConfirming] = React.useState(false);
  const [taken, setTaken] = React.useState(EVENT.taken);
  const confirmRef = React.useRef(null);
  const triggerRef = React.useRef(null);

  const fg = brand.primaryColor;
  const line = tint(fg, 0.16);
  const soft = tint(fg, 0.05);
  const muted = tint(fg, 0.72);
  const faint = tint(fg, 0.58);

  React.useEffect(() => {
    if (confirming && confirmRef.current) confirmRef.current.focus();
  }, [confirming]);

  React.useEffect(() => {
    if (view !== "withdrawing") return undefined;
    const t = setTimeout(() => {
      setTaken((n) => Math.max(0, n - 1));
      setView("withdrawn");
    }, 800);
    return () => clearTimeout(t);
  }, [view]);

  const closeConfirm = () => {
    setConfirming(false);
    if (triggerRef.current) triggerRef.current.focus();
  };

  const switchTo = (key) => {
    setConfirming(false);
    setTaken(EVENT.taken);
    setView(key);
  };

  const left = EVENT.maxGuests - taken;
  const pct = Math.round((taken / EVENT.maxGuests) * 100);

  const css = `
    .fx:focus-visible { outline: 2px solid ${fg}; outline-offset: 3px; }
    .rise { animation: rsvpRise 450ms cubic-bezier(0.2,0.7,0.2,1) both; }
    .stamp { animation: rsvpStamp 450ms cubic-bezier(0.2,0.7,0.2,1) both; }
    .lift { transition: transform 450ms cubic-bezier(0.2,0.7,0.2,1), background-color 450ms cubic-bezier(0.2,0.7,0.2,1), border-color 450ms cubic-bezier(0.2,0.7,0.2,1); }
    .lift:hover { transform: translateY(-1px); }
    .lift:active { transform: translateY(1px); }
    .bar { transition: width 700ms cubic-bezier(0.2,0.7,0.2,1); }
    @keyframes rsvpRise { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
    @keyframes rsvpStamp { from { opacity: 0; transform: scale(1.12) rotate(-6deg); } to { opacity: 1; transform: scale(1) rotate(-4deg); } }
    @media (prefers-reduced-motion: reduce) {
      .rise, .stamp { animation: none; }
      .lift, .bar { transition: none; }
      .lift:hover, .lift:active { transform: none; }
    }
  `;

  const Label = ({ children }) => (
    <span className="block text-[12px] leading-[1.4]" style={{ color: faint }}>{children}</span>
  );

  const stubShell = (children) => (
    <div className="relative overflow-hidden rounded-[50px] border p-[22px] sm:p-[30px]" style={{ borderColor: line, backgroundColor: soft }}>
      {children}
    </div>
  );

  return (
    <div className="min-h-full px-[14px] py-[22px] sm:px-[22px]" style={{ backgroundColor: brand.backgroundColor, color: fg, fontFamily: brand.fontBody, fontVariantNumeric: "tabular-nums" }}>
      <style>{css}</style>

      <div className="mx-auto w-full max-w-[1040px]">
        <header className="flex flex-wrap items-end justify-between gap-[14px]">
          <div>
            <h1 className="text-[28px] font-bold leading-[1.15]" style={{ fontFamily: brand.fontHeading }}>Withdraw your RSVP</h1>
            <p className="mt-[6px] max-w-[378px] text-[14px] leading-[1.5]" style={{ color: muted }}>
              You opened the link from your confirmation email, sent {GUEST.sentOn}. Nothing changes until you confirm below.
            </p>
          </div>
          <span className="rounded-full border px-[14px] py-[6px] text-[12px]" style={{ borderColor: line, color: muted }}>
            Reference {GUEST.ref}
          </span>
        </header>

        {/* Hero band: the event this pass belongs to */}
        <section aria-labelledby="event-heading" className="mt-[22px] grid gap-[14px] rounded-[22px] border p-[22px] sm:grid-cols-12" style={{ borderColor: line }}>
          <div className="sm:col-span-7">
            <Label>Event</Label>
            <h2 id="event-heading" className="mt-[6px] text-[21px] font-bold leading-[1.2]" style={{ fontFamily: brand.fontHeading }}>{EVENT.name}</h2>
          </div>
          <dl className="grid gap-[11px] sm:col-span-5 sm:grid-cols-2">
            <div>
              <dt className="text-[12px]" style={{ color: faint }}>Date</dt>
              <dd className="mt-[6px] text-[14px] leading-[1.5]">{EVENT.date}</dd>
            </div>
            <div>
              <dt className="text-[12px]" style={{ color: faint }}>Place</dt>
              <dd className="mt-[6px] text-[14px] leading-[1.5]">{EVENT.place}</dd>
            </div>
          </dl>
        </section>

        <div className="mt-[14px] grid gap-[14px] lg:grid-cols-12">
          {/* The pass stub: this screen's one focal point */}
          <section aria-labelledby="pass-heading" className="lg:col-span-7">
            <h2 id="pass-heading" className="sr-only">Your pass</h2>

            {view === "verifying" && stubShell(
              <div aria-busy="true" aria-live="polite" className="space-y-[14px]">
                <p className="text-[13px]" style={{ color: muted }}>Checking your withdrawal link</p>
                <div className="h-[22px] w-2/3 animate-pulse rounded-full" style={{ backgroundColor: tint(fg, 0.12) }} />
                <div className="h-[14px] w-1/2 animate-pulse rounded-full" style={{ backgroundColor: tint(fg, 0.09) }} />
                <div className="h-[1px] w-full" style={{ backgroundColor: line }} />
                <div className="h-[14px] w-5/6 animate-pulse rounded-full" style={{ backgroundColor: tint(fg, 0.09) }} />
                <div className="h-[48px] w-[210px] animate-pulse rounded-full" style={{ backgroundColor: tint(fg, 0.12) }} />
              </div>
            )}

            {(view === "confirm" || view === "withdrawing") && stubShell(
              <div className="rise">
                <Label>Pass holder</Label>
                <p className="mt-[6px] text-[21px] font-bold leading-[1.2]" style={{ fontFamily: brand.fontHeading }}>{GUEST.name}</p>
                <p className="text-[14px] leading-[1.5]" style={{ color: muted }}>{GUEST.email}</p>

                <div className="relative my-[22px]">
                  <div className="h-0 border-t border-dashed" style={{ borderColor: line }} />
                  <span aria-hidden="true" className="absolute -left-[44px] -top-[11px] h-[22px] w-[22px] rounded-full" style={{ backgroundColor: brand.backgroundColor }} />
                  <span aria-hidden="true" className="absolute -right-[44px] -top-[11px] h-[22px] w-[22px] rounded-full" style={{ backgroundColor: brand.backgroundColor }} />
                </div>

                <div className="flex items-baseline justify-between gap-[14px]">
                  <Label>Spots taken right now</Label>
                  <p className="text-[15px] font-bold">{taken} of {EVENT.maxGuests}</p>
                </div>
                <div className="mt-[6px] h-[6px] w-full overflow-hidden rounded-full" style={{ backgroundColor: tint(fg, 0.12) }}>
                  <div className="bar h-full rounded-full" style={{ width: pct + "%", backgroundColor: brand.accentColor }} />
                </div>
                <p className="mt-[6px] text-[13px]" style={{ color: muted }}>{left} spots still free. Yours is one of the {taken}.</p>

                {!confirming ? (
                  <div className="mt-[22px] flex flex-wrap items-center gap-[12px]">
                    <button
                      ref={triggerRef}
                      type="button"
                      className="fx lift inline-flex min-h-[48px] items-center gap-[6px] rounded-full px-[22px] text-[15px] font-bold"
                      style={{ backgroundColor: brand.accentColor, color: fg }}
                      aria-expanded={confirming}
                      aria-controls="confirm-panel"
                      disabled={view === "withdrawing"}
                      onClick={() => setConfirming(true)}
                    >
                      <X size={16} aria-hidden="true" /> Give up my spot
                    </button>
                    <button
                      type="button"
                      className="fx lift min-h-[48px] rounded-full border px-[22px] text-[14px]"
                      style={{ borderColor: line, color: muted }}
                      onClick={() => navigate("public-event")}
                    >
                      Keep my spot
                    </button>
                  </div>
                ) : (
                  <div
                    id="confirm-panel"
                    role="group"
                    aria-labelledby="confirm-title"
                    className="rise mt-[22px] rounded-[22px] border p-[22px]"
                    style={{ borderColor: brand.accentColor }}
                    onKeyDown={(e) => { if (e.key === "Escape") closeConfirm(); }}
                  >
                    <p id="confirm-title" className="text-[15px] font-bold">Give up your spot at {EVENT.name}?</p>
                    <p className="mt-[6px] max-w-[378px] text-[14px] leading-[1.5]" style={{ color: muted }}>
                      Your name comes off the guest list and the spot opens for the next person. There is no waitlist, so you would need to RSVP again if you change your mind.
                    </p>
                    <div className="mt-[14px] flex flex-wrap gap-[12px]">
                      <button
                        ref={confirmRef}
                        type="button"
                        className="fx lift inline-flex min-h-[48px] items-center gap-[6px] rounded-full px-[22px] text-[15px] font-bold disabled:opacity-60"
                        style={{ backgroundColor: brand.accentColor, color: fg }}
                        disabled={view === "withdrawing"}
                        onClick={() => setView("withdrawing")}
                      >
                        {view === "withdrawing" ? "Withdrawing" : "Yes, withdraw me"}
                      </button>
                      <button
                        type="button"
                        className="fx lift min-h-[48px] rounded-full border px-[22px] text-[14px]"
                        style={{ borderColor: line, color: muted }}
                        onClick={closeConfirm}
                      >
                        Cancel
                      </button>
                    </div>
                    <p aria-live="polite" className="mt-[11px] text-[13px]" style={{ color: muted }}>
                      {view === "withdrawing" ? "Sending your withdrawal to the organiser's list." : ""}
                    </p>
                  </div>
                )}
              </div>
            )}

            {view === "withdrawn" && stubShell(
              <div aria-live="polite">
                <span className="stamp inline-flex items-center gap-[6px] rounded-full border-2 px-[14px] py-[6px] text-[21px] font-bold" style={{ borderColor: brand.accentColor, color: fg, fontFamily: brand.fontHeading }}>
                  <Check size={18} aria-hidden="true" /> Spot given up
                </span>
                <p className="rise mt-[22px] max-w-[378px] text-[15px] leading-[1.5]">
                  {GUEST.name}, you are off the guest list for {EVENT.name}. We let {EVENT.organiser} know.
                </p>
                <div className="relative my-[22px]">
                  <div className="h-0 border-t border-dashed" style={{ borderColor: line }} />
                  <span aria-hidden="true" className="absolute -left-[44px] -top-[11px] h-[22px] w-[22px] rounded-full" style={{ backgroundColor: brand.backgroundColor }} />
                  <span aria-hidden="true" className="absolute -right-[44px] -top-[11px] h-[22px] w-[22px] rounded-full" style={{ backgroundColor: brand.backgroundColor }} />
                </div>
                <p className="text-[15px] font-bold">{taken} of {EVENT.maxGuests} spots taken</p>
                <p className="mt-[6px] text-[13px]" style={{ color: muted }}>Your spot is back in the pool, so {left} are free.</p>
                <button
                  type="button"
                  className="fx lift mt-[22px] min-h-[48px] rounded-full border px-[22px] text-[14px]"
                  style={{ borderColor: line, color: fg }}
                  onClick={() => navigate("public-event")}
                >
                  Open the event page
                </button>
              </div>
            )}

            {view === "gone" && stubShell(
              <div aria-live="polite">
                <p className="text-[13px]" style={{ color: faint }}>Link already used</p>
                <p className="mt-[6px] text-[21px] font-bold leading-[1.2]" style={{ fontFamily: brand.fontHeading }}>Nothing left to withdraw</p>
                <p className="mt-[11px] max-w-[378px] text-[15px] leading-[1.5]" style={{ color: muted }}>
                  This RSVP was withdrawn on {GUEST.withdrewOn}, or the organiser has removed it. We changed nothing just now, and the guest list stays as it is.
                </p>
                <div className="mt-[22px] flex flex-wrap gap-[12px]">
                  <button
                    type="button"
                    className="fx lift min-h-[48px] rounded-full px-[22px] text-[15px] font-bold"
                    style={{ backgroundColor: brand.accentColor, color: fg }}
                    onClick={() => navigate("public-event")}
                  >
                    See the event page
                  </button>
                </div>
              </div>
            )}

            {view === "error" && stubShell(
              <div role="alert">
                <p className="inline-flex items-center gap-[6px] text-[13px]" style={{ color: faint }}>
                  <AlertCircle size={14} aria-hidden="true" /> Not withdrawn
                </p>
                <p className="mt-[6px] text-[21px] font-bold leading-[1.2]" style={{ fontFamily: brand.fontHeading }}>The server did not answer</p>
                <p className="mt-[11px] max-w-[378px] text-[15px] leading-[1.5]" style={{ color: muted }}>
                  Your withdrawal was not saved, so you still hold your spot at {EVENT.name}. The link in your email stays valid, so try again in a moment.
                </p>
                <div className="mt-[22px] flex flex-wrap gap-[12px]">
                  <button
                    type="button"
                    className="fx lift min-h-[48px] rounded-full px-[22px] text-[15px] font-bold"
                    style={{ backgroundColor: brand.accentColor, color: fg }}
                    onClick={() => switchTo("confirm")}
                  >
                    Try again
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* Side column: what the action does, in plain words */}
          <aside aria-labelledby="next-heading" className="lg:col-span-5">
            <div className="rounded-[22px] border p-[22px]" style={{ borderColor: line }}>
              <h2 id="next-heading" className="text-[15px] font-bold" style={{ fontFamily: brand.fontHeading }}>What withdrawing does</h2>
              <ol className="mt-[14px] space-y-[14px] text-[14px] leading-[1.5]" style={{ color: muted }}>
                <li className="flex gap-[12px]">
                  <span aria-hidden="true" className="mt-[2px] shrink-0 text-[13px] font-bold" style={{ color: brand.accentColor }}>1</span>
                  <span>Your name and email come off {EVENT.organiser}'s guest list straight away.</span>
                </li>
                <li className="flex gap-[12px]">
                  <span aria-hidden="true" className="mt-[2px] shrink-0 text-[13px] font-bold" style={{ color: brand.accentColor }}>2</span>
                  <span>The count drops by one and your spot opens on the public event page.</span>
                </li>
                <li className="flex gap-[12px]">
                  <span aria-hidden="true" className="mt-[2px] shrink-0 text-[13px] font-bold" style={{ color: brand.accentColor }}>3</span>
                  <span>There is no waitlist. The next guest to RSVP takes the spot, including you if you come back in time.</span>
                </li>
              </ol>
              <div className="my-[22px]"><Separator /></div>
              <p className="text-[13px] leading-[1.5]" style={{ color: faint }}>
                Wrong name on the pass? Reply to your confirmation email and {EVENT.organiser} can correct it without you losing the spot.
              </p>
            </div>
          </aside>
        </div>

        <div className="mt-[58px] flex flex-wrap items-center gap-[12px] border-t pt-[14px]" style={{ borderColor: line }}>
          <span className="text-[12px]" style={{ color: faint }}>Preview this link's states:</span>
          {VIEWS.map((v) => {
            const on = view === v.key || (v.key === "confirm" && view === "withdrawing");
            return (
              <button
                key={v.key}
                type="button"
                aria-pressed={on}
                className="fx lift min-h-[32px] rounded-full border px-[14px] text-[12px]"
                style={{ borderColor: on ? brand.accentColor : line, color: on ? fg : faint }}
                onClick={() => switchTo(v.key)}
              >
                {v.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
