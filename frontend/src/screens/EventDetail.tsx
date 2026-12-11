// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";
import { DataForm, DataList } from "@/blocks";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Input, Label, Separator, Tabs, Stat, Empty } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Check, X, ChevronRight, Clock, Trash, Edit, Download, AlertCircle, CheckCircle } = Icons;

const alpha = (hex, a) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
};

const FG = brand.primaryColor;
const MUTED = alpha(brand.primaryColor, 0.72);
const LINE = alpha(brand.primaryColor, 0.14);
const SURFACE = alpha(brand.primaryColor, 0.05);
const RAISED = alpha(brand.primaryColor, 0.08);
const ACCENT = brand.accentColor;
const ACCENT_SOFT = alpha(brand.accentColor, 0.22);

const EVENT_0 = {
  id: "ev_7Q2",
  name: "Midwinter Lantern Session",
  event_date: "2026-12-19",
  date_label: "FRI 19 DEC 2026",
  place: "Dockyard Hall, Bristol",
  max_guests: 24,
  public_token: "k3mz-faint-harbour-91",
  status: "open",
};

const PUBLIC_URL = "https://rsvp.example/e/k3mz-faint-harbour-91";

const GUESTS_0 = [
  { id: "r1", guest_name: "Priya Nandakumar", guest_email: "priya.nandakumar@wexlerco.example", meta: "RSVP'd 2 Dec, 09:12" },
  { id: "r2", guest_name: "Tomas Hjelm", guest_email: "t.hjelm@nordlysdesign.example", meta: "RSVP'd 2 Dec, 18:40" },
  { id: "r3", guest_name: "Aoife Byrne", guest_email: "aoife@byrne-sound.example", meta: "RSVP'd 4 Dec, 11:05" },
  { id: "r4", guest_name: "Marcus Oyelaran", guest_email: "m.oyelaran@fieldnotes.example", meta: "RSVP'd 5 Dec, 07:48" },
  { id: "r5", guest_name: "Hannah Weiss", guest_email: "hannah.weiss@kleinbau.example", meta: "RSVP'd 6 Dec, 22:31" },
  { id: "r6", guest_name: "Yuki Tanaka", guest_email: "yuki.tanaka@mochizuki.example", meta: "RSVP'd 7 Dec, 13:19" },
  { id: "r7", guest_name: "Sofia Marchetti", guest_email: "sofia@marchettiglass.example", meta: "RSVP'd 8 Dec, 16:02" },
  { id: "r8", guest_name: "Daniel Okonkwo", guest_email: "d.okonkwo@harbourlight.example", meta: "RSVP'd 9 Dec, 20:14" },
];

const ARRIVING = {
  id: "r9",
  guest_name: "Lena Brandt",
  guest_email: "lena.brandt@hollowayarts.example",
  meta: "RSVP'd just now",
  fresh: true,
};

export default function Screen() {
  const navigate = useNavigate();
  const [tab, setTab] = React.useState("guests");
  const [ev, setEv] = React.useState(EVENT_0);
  const [guests, setGuests] = React.useState(GUESTS_0);
  const [listState, setListState] = React.useState("ready");
  const [synced, setSynced] = React.useState("14:06");
  const [failedOnce, setFailedOnce] = React.useState(false);
  const [note, setNote] = React.useState(null);
  const [confirm, setConfirm] = React.useState(null);
  const [copied, setCopied] = React.useState(false);
  const dialogRef = React.useRef(null);
  const timer = React.useRef(null);

  React.useEffect(() => () => clearTimeout(timer.current), []);
  React.useEffect(() => {
    if (confirm && dialogRef.current) dialogRef.current.focus();
  }, [confirm]);
  React.useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") setConfirm(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  React.useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const count = guests.length;
  const cancelled = ev.status === "cancelled";
  const full = !cancelled && count >= Number(ev.max_guests);
  const left = Math.max(0, Number(ev.max_guests) - count);

  const card = { backgroundColor: SURFACE, border: `1px solid ${LINE}`, borderRadius: brand.radius, color: FG };

  const refresh = () => {
    setNote(null);
    setListState("loading");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      if (!failedOnce) {
        setFailedOnce(true);
        setListState("error");
        setNote({ tone: "error", text: "The guest list did not come back from the server. Nothing was lost. Try the refresh again." });
      } else {
        setGuests((g) => (g.some((x) => x.id === ARRIVING.id) ? g : [...g, ARRIVING]));
        setListState("ready");
        setSynced("just now");
      }
    }, 700);
  };

  const exportCsv = () => {
    setNote({
      tone: "ok",
      text: count === 0
        ? "Exported midwinter-lantern-guests.csv with the column headers and no guest rows."
        : `Exported midwinter-lantern-guests.csv with ${count} names and emails from this event.`,
    });
  };

  const saveDetails = (values) => {
    const max = Number(values.max_guests);
    setEv((e) => ({ ...e, name: values.name, event_date: values.event_date, place: values.place, max_guests: max }));
    setNote({
      tone: "ok",
      text: `Saved. We emailed ${count} ${count === 1 ? "guest" : "guests"} about the change.` +
        (max <= count ? " The event now shows as full, so no new RSVPs are taken until a spot opens." : ""),
    });
  };

  const runConfirm = () => {
    const c = confirm;
    setConfirm(null);
    if (!c) return;
    if (c.type === "remove") {
      setGuests((g) => g.filter((x) => x.id !== c.guest.id));
      setNote({ tone: "ok", text: `${c.guest.guest_name} is off the list. A spot has reopened on the public link.` });
    } else if (c.type === "erase") {
      setGuests((g) => g.filter((x) => x.id !== c.guest.id));
      setNote({ tone: "ok", text: `Erased ${c.guest.guest_name}'s name, email and RSVP record from the server.` });
    } else if (c.type === "cancel") {
      setEv((e) => ({ ...e, status: "cancelled" }));
      setTab("danger");
      setNote({ tone: "ok", text: `Event cancelled. We emailed ${count} ${count === 1 ? "guest" : "guests"} that it is off, and the public link no longer takes RSVPs.` });
    } else if (c.type === "delete") {
      navigate("dashboard");
    }
  };

  const confirmCopy = {
    remove: {
      title: "Remove this guest?",
      body: confirm && confirm.guest ? `${confirm.guest.guest_name} comes off the guest list, the count drops to ${count - 1} and the spot reopens straight away. They are not emailed.` : "",
      go: "Remove guest",
      stay: "Keep guest",
    },
    erase: {
      title: "Erase this guest's data?",
      body: confirm && confirm.guest ? `${confirm.guest.guest_name}'s name, email and RSVP record are deleted from the server. This cannot be undone, and they will not appear in a future export.` : "",
      go: "Erase data",
      stay: "Keep data",
    },
    cancel: {
      title: "Cancel this event?",
      body: `The public link stops taking RSVPs and all ${count} guests get an email saying the event is off. The guest list stays here so you can still export it.`,
      go: "Cancel event and email guests",
      stay: "Keep event open",
    },
    delete: {
      title: "Delete this event for good?",
      body: `Guests are emailed that the event is off, the guest list is deleted and the event leaves your dashboard. There is no undo.`,
      go: "Delete event",
      stay: "Keep event",
    },
  };

  const items = guests.map((g) => ({
    id: g.id,
    title: g.guest_name,
    subtitle: g.guest_email,
    meta: g.meta,
    badge: g.fresh ? "New" : undefined,
  }));

  const statusLabel = cancelled ? "Cancelled" : full ? "Full" : "Taking RSVPs";

  return (
    <div className="evt-root px-[22px] pb-[58px] pt-[22px]" style={{ backgroundColor: brand.backgroundColor, color: FG, fontFamily: brand.fontBody, "--ring": FG }}>
      <style>{`
        .evt-root :focus-visible { outline: 2px solid var(--ring); outline-offset: 3px; }
        @keyframes evtIn { from { opacity: 0; transform: translateY(-6px) } to { opacity: 1; transform: none } }
        .evt-in { animation: evtIn 450ms cubic-bezier(0.2, 0.7, 0.2, 1) }
        .evt-rail { transition: width 700ms cubic-bezier(0.2, 0.7, 0.2, 1) }
        @media (prefers-reduced-motion: reduce) { .evt-in { animation: none } .evt-rail { transition: none } }
      `}</style>

      <div className="mx-auto max-w-5xl">
        <nav aria-label="Breadcrumb" className="mb-[14px]" style={{ fontSize: 13 }}>
          <button type="button" className="underline underline-offset-4" style={{ color: MUTED }} onClick={() => navigate("dashboard")}>
            My events
          </button>
          <ChevronRight size={12} aria-hidden="true" className="mx-[6px] inline-block align-middle" />
          <span style={{ color: MUTED }}>{ev.name}</span>
        </nav>

        {/* Hero band: the event pass */}
        <header className="mb-[22px] grid gap-[22px] p-[22px] md:grid-cols-[1.4fr_1fr]" style={card}>
          <div className="flex gap-[14px]">
            <span aria-hidden="true" className="mt-[6px] w-[6px] shrink-0 rounded-full" style={{ backgroundColor: ACCENT }} />
            <div>
              <p style={{ fontSize: 13, letterSpacing: "0.08em", color: MUTED, fontVariantNumeric: "tabular-nums" }}>{ev.date_label}</p>
              <h1 className="mt-[6px]" style={{ fontFamily: brand.fontHeading, fontSize: 28, lineHeight: 1.15, fontWeight: 700 }}>
                {ev.name}
              </h1>
              <p className="mt-[11px] flex flex-wrap items-center gap-[11px]" style={{ fontSize: 15, color: MUTED }}>
                <span>{ev.place}</span>
                <span
                  className="inline-flex items-center gap-[6px] rounded-full px-[12px] py-[6px]"
                  style={{ fontSize: 12, color: FG, backgroundColor: cancelled || full ? ACCENT_SOFT : RAISED, border: `1px solid ${cancelled || full ? ACCENT : LINE}` }}
                >
                  {cancelled ? <X size={12} aria-hidden="true" /> : full ? <AlertCircle size={12} aria-hidden="true" /> : <CheckCircle size={12} aria-hidden="true" />}
                  {statusLabel}
                </span>
              </p>
            </div>
          </div>

          <div>
            <Label htmlFor="public-link" style={{ fontSize: 12, color: MUTED }}>Public link for guests</Label>
            <div className="mt-[6px] flex flex-wrap items-center gap-[11px]">
              <Input id="public-link" readOnly value={PUBLIC_URL} className="min-w-[200px] flex-1"
                style={{ backgroundColor: RAISED, border: `1px solid ${LINE}`, color: FG, borderRadius: brand.radius, fontSize: 13 }} />
              <Button type="button" variant="secondary" onClick={() => setCopied(true)}
                style={{ borderRadius: 999, border: `1px solid ${LINE}`, backgroundColor: "transparent", color: FG, fontSize: 13 }}>
                {copied ? <Check size={14} aria-hidden="true" /> : null} {copied ? "Link copied" : "Copy link"}
              </Button>
            </div>
            <p className="mt-[11px]" style={{ fontSize: 12, color: MUTED }}>
              Guests see the name, date, place and spots left. They never see each other.{" "}
              <button type="button" className="underline underline-offset-4" style={{ color: FG }} onClick={() => navigate("public-event")}>
                Open the guest page
              </button>
            </p>
          </div>
        </header>

        {note ? (
          <div
            className="evt-in mb-[22px] flex items-start gap-[12px] p-[14px] px-[22px]"
            role={note.tone === "error" ? "alert" : "status"}
            style={{ ...card, borderColor: note.tone === "error" ? ACCENT : LINE, backgroundColor: note.tone === "error" ? ACCENT_SOFT : SURFACE }}
          >
            {note.tone === "error" ? <AlertCircle size={16} aria-hidden="true" className="mt-[2px] shrink-0" /> : <CheckCircle size={16} aria-hidden="true" className="mt-[2px] shrink-0" />}
            <p className="flex-1" style={{ fontSize: 14, lineHeight: 1.5 }}>{note.text}</p>
            {note.tone === "error" ? (
              <Button type="button" size="sm" onClick={refresh} style={{ borderRadius: 999, backgroundColor: ACCENT, color: FG, fontSize: 13 }}>Try again</Button>
            ) : null}
            <button type="button" aria-label="Dismiss message" onClick={() => setNote(null)} className="rounded-full p-[6px]" style={{ color: MUTED }}>
              <X size={14} aria-hidden="true" />
            </button>
          </div>
        ) : null}

        {confirm ? (
          <div
            className="evt-in mb-[22px] p-[22px]"
            role="alertdialog"
            aria-labelledby="confirm-title"
            aria-describedby="confirm-body"
            tabIndex={-1}
            ref={dialogRef}
            style={{ ...card, borderColor: ACCENT, backgroundColor: ACCENT_SOFT }}
          >
            <h2 id="confirm-title" style={{ fontFamily: brand.fontHeading, fontSize: 21, fontWeight: 700 }}>{confirmCopy[confirm.type].title}</h2>
            <p id="confirm-body" className="mt-[11px]" style={{ fontSize: 14, lineHeight: 1.55, color: FG }}>{confirmCopy[confirm.type].body}</p>
            <div className="mt-[14px] flex flex-wrap gap-[11px]">
              <Button type="button" onClick={runConfirm} style={{ borderRadius: 999, backgroundColor: ACCENT, color: FG, fontSize: 14 }}>
                {confirmCopy[confirm.type].go}
              </Button>
              <Button type="button" variant="ghost" onClick={() => setConfirm(null)} style={{ borderRadius: 999, border: `1px solid ${LINE}`, color: FG, fontSize: 14 }}>
                {confirmCopy[confirm.type].stay}
              </Button>
            </div>
          </div>
        ) : null}

        {/* Counts */}
        <div className="mb-[22px] grid gap-[14px] sm:grid-cols-3" style={{ fontVariantNumeric: "tabular-nums" }}>
          <div className="p-[22px]" style={card}>
            <Stat label="Guests on the list" value={`${count} of ${ev.max_guests}`} hint={cancelled ? "Event cancelled" : full ? "Full, no RSVPs taken" : `${left} ${left === 1 ? "spot" : "spots"} left`} />
            <div className="mt-[12px] h-[6px] w-full overflow-hidden rounded-full" style={{ backgroundColor: RAISED }} aria-hidden="true">
              <div className="evt-rail h-full rounded-full" style={{ width: `${Math.min(100, (count / Math.max(1, Number(ev.max_guests))) * 100)}%`, backgroundColor: ACCENT }} />
            </div>
          </div>
          <div className="p-[22px]" style={card}>
            <Stat label="Last RSVP" value={count ? guests[count - 1].meta.replace("RSVP'd ", "") : "None yet"} hint="Server time, Europe/London" />
          </div>
          <div className="p-[22px]" style={card}>
            <Stat label="Guest list updated" value={synced} hint="Refresh to pull new RSVPs" />
          </div>
        </div>

        <Tabs
          className="mb-[22px]"
          tabs={[
            { key: "guests", label: `Guests (${count})` },
            { key: "details", label: "Event details" },
            { key: "danger", label: "Cancel or delete" },
          ]}
          active={tab}
          onChange={setTab}
        />

        {tab === "guests" ? (
          <section aria-label="Guest list" className="p-[22px]" style={card}>
            <div className="mb-[14px] flex flex-wrap items-end justify-between gap-[14px]">
              <div>
                <h2 style={{ fontFamily: brand.fontHeading, fontSize: 21, fontWeight: 700 }}>Who is coming</h2>
                <p className="mt-[6px]" style={{ fontSize: 13, color: MUTED }}>
                  Only you see these names and emails. Removing a guest frees their spot at once.
                </p>
              </div>
              <div className="flex flex-wrap gap-[11px]">
                <Button type="button" variant="ghost" onClick={refresh} disabled={listState === "loading"}
                  style={{ borderRadius: 999, border: `1px solid ${LINE}`, color: FG, fontSize: 13, opacity: listState === "loading" ? 0.6 : 1 }}>
                  <Clock size={14} aria-hidden="true" /> {listState === "loading" ? "Refreshing" : "Refresh list"}
                </Button>
                <Button type="button" onClick={exportCsv} style={{ borderRadius: 999, backgroundColor: ACCENT, color: FG, fontSize: 13 }}>
                  <Download size={14} aria-hidden="true" /> Export CSV
                </Button>
              </div>
            </div>

            <DataList
              items={items}
              layout="rows"
              searchable
              state={listState === "ready" ? (count === 0 ? "empty" : "ready") : listState}
              emptyText="No one has RSVP'd yet. Share the public link and names land here as they come in."
              actions={[{ key: "remove", label: "Remove" }, { key: "erase", label: "Erase data" }]}
              onAction={(key, item) => setConfirm({ type: key, guest: guests.find((g) => g.id === item.id) })}
            />

            <p className="mt-[14px]" style={{ fontSize: 12, color: MUTED }}>
              Guests who withdraw through the link in their confirmation email drop off this list on their own.
            </p>
          </section>
        ) : null}

        {tab === "details" ? (
          <section aria-label="Event details" className="grid gap-[22px] md:grid-cols-[1.3fr_1fr]">
            <div className="p-[22px]" style={card}>
              <h2 style={{ fontFamily: brand.fontHeading, fontSize: 21, fontWeight: 700 }}>Edit the details</h2>
              <p className="mb-[14px] mt-[6px]" style={{ fontSize: 13, color: MUTED }}>
                Every guest who has RSVP'd gets an email describing what changed.
              </p>
              {cancelled ? (
                <Empty
                  title="This event is cancelled"
                  description="Guests were emailed that it is off, so the details are locked. Delete the event to clear it from your dashboard."
                  action={<Button type="button" onClick={() => setTab("danger")} style={{ borderRadius: 999, backgroundColor: ACCENT, color: FG, fontSize: 14 }}>Go to delete</Button>}
                />
              ) : (
                <DataForm
                  fields={[
                    { key: "name", label: "Event name", required: true, placeholder: "Midwinter Lantern Session" },
                    { key: "event_date", label: "Date (YYYY-MM-DD)", required: true, placeholder: "2026-12-19" },
                    { key: "place", label: "Place", required: true, placeholder: "Dockyard Hall, Bristol" },
                    { key: "max_guests", label: "Maximum guests", type: "number", required: true },
                  ]}
                  defaultValues={{ name: ev.name, event_date: ev.event_date, place: ev.place, max_guests: String(ev.max_guests) }}
                  submitLabel="Save changes and email guests"
                  successMessage="Event details saved."
                  onSubmit={saveDetails}
                />
              )}
            </div>

            <aside className="p-[22px]" style={card}>
              <h3 style={{ fontFamily: brand.fontHeading, fontSize: 15, fontWeight: 700 }}>Lowering the maximum</h3>
              <p className="mt-[6px]" style={{ fontSize: 14, lineHeight: 1.6, color: MUTED }}>
                Setting the maximum at or below {count} keeps everyone already on the list. The event simply shows as full and takes no new RSVPs until a guest withdraws or you remove one.
              </p>
              <div className="my-[14px]"><Separator /></div>
              <h3 style={{ fontFamily: brand.fontHeading, fontSize: 15, fontWeight: 700 }}>The public link stays the same</h3>
              <p className="mt-[6px]" style={{ fontSize: 14, lineHeight: 1.6, color: MUTED }}>
                Changing the name, date or place does not change the link, so anything you have already shared keeps working.
              </p>
            </aside>
          </section>
        ) : null}

        {tab === "danger" ? (
          <section aria-label="Cancel or delete this event" className="grid gap-[22px] md:grid-cols-2">
            <div className="p-[22px]" style={card}>
              <h2 style={{ fontFamily: brand.fontHeading, fontSize: 21, fontWeight: 700 }}>Cancel the event</h2>
              <p className="mt-[11px]" style={{ fontSize: 14, lineHeight: 1.6, color: MUTED }}>
                The public link tells visitors the event is off and offers no RSVP form. Your guest list stays here, so you can still export it.
              </p>
              <Button
                type="button"
                className="mt-[14px]"
                variant="secondary"
                disabled={cancelled}
                onClick={() => setConfirm({ type: "cancel" })}
                style={{ borderRadius: 999, border: `1px solid ${LINE}`, backgroundColor: "transparent", color: FG, fontSize: 14, opacity: cancelled ? 0.5 : 1 }}
              >
                {cancelled ? "Already cancelled" : `Cancel event and email ${count} guests`}
              </Button>
            </div>

            <div className="p-[22px]" style={{ ...card, borderColor: ACCENT }}>
              <h2 style={{ fontFamily: brand.fontHeading, fontSize: 21, fontWeight: 700 }}>Delete the event</h2>
              <p className="mt-[11px]" style={{ fontSize: 14, lineHeight: 1.6, color: MUTED }}>
                Guests are emailed that the event is off, the guest list is deleted from the server and the event leaves your dashboard. Export the list first if you need it.
              </p>
              <div className="mt-[14px] flex flex-wrap gap-[11px]">
                <Button type="button" onClick={() => setConfirm({ type: "delete" })} style={{ borderRadius: 999, backgroundColor: ACCENT, color: FG, fontSize: 14 }}>
                  <Trash size={14} aria-hidden="true" /> Delete event
                </Button>
                <Button type="button" variant="ghost" onClick={exportCsv} style={{ borderRadius: 999, border: `1px solid ${LINE}`, color: FG, fontSize: 14 }}>
                  <Download size={14} aria-hidden="true" /> Export first
                </Button>
              </div>
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
