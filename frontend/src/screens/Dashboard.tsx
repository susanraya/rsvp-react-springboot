// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";
import { DataTable, DataForm } from "@/blocks";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Stat, Empty } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Plus, X, Clock, AlertCircle, CheckCircle } = Icons;

const PRODUCT = "rsvp react springboot";

const EVENTS = [
  { id: "ev-8142", name: "Winter Social at the Albert Rooms", event_date: "2026-12-19", place: "Albert Rooms, Leeds", guests: 48, max_guests: 60, status: "live" },
  { id: "ev-8139", name: "Harbour Lights Pub Quiz", event_date: "2026-12-17", place: "The Ship Inn, Whitby", guests: 12, max_guests: 24, status: "live" },
  { id: "ev-8150", name: "Volunteer induction, morning group", event_date: "2027-01-05", place: "Hyde Park Book Club, Leeds", guests: 16, max_guests: 16, status: "live" },
  { id: "ev-8155", name: "New Year supper club", event_date: "2027-01-09", place: "Toft House, Sheffield", guests: 22, max_guests: 30, status: "live" },
  { id: "ev-8161", name: "Spring Boot 4 meetup, upgrade night", event_date: "2027-01-13", place: "Fabrik, Manchester", guests: 40, max_guests: 40, status: "live" },
  { id: "ev-8168", name: "Allotment seed swap", event_date: "2027-02-01", place: "Meanwood Community Hall, Leeds", guests: 7, max_guests: 45, status: "live" },
  { id: "ev-8171", name: "Rooftop film night, Wings of Desire", event_date: "2027-03-06", place: "Bridgewater Roof, Manchester", guests: 31, max_guests: 80, status: "cancelled" },
];

const FIELDS = [
  { key: "name", label: "Event name", required: true, placeholder: "Spring equinox supper" },
  { key: "event_date", label: "Date (YYYY-MM-DD)", required: true, placeholder: "2027-03-20" },
  { key: "place", label: "Place", required: true, placeholder: "Belgrave Music Hall, Leeds" },
  { key: "max_guests", label: "Maximum guests", type: "number", required: true, placeholder: "60" },
];

const COLUMNS = [
  { key: "name", label: "Event" },
  { key: "when", label: "Date" },
  { key: "place", label: "Place" },
  { key: "count", label: "Guests" },
  { key: "status", label: "Status" },
];

const rgb = (hex) => {
  const n = parseInt(String(hex).replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255].join(", ");
};
const FG = rgb("#fcfafb");
const ACC = rgb("#c8102e");

const fmtDate = (iso) => {
  const d = new Date(iso + "T00:00:00");
  if (isNaN(d)) return iso;
  return d.toLocaleDateString("en-GB", { weekday: "short", day: "2-digit", month: "short", year: "numeric" }).replace(",", "");
};
const labelFor = (e) => (e.status === "cancelled" ? "Cancelled" : e.guests >= e.max_guests ? "Full" : "Taking RSVPs");

export default function Screen() {
  const navigate = useNavigate();
  const [events, setEvents] = React.useState(EVENTS);
  const [panelOpen, setPanelOpen] = React.useState(false);
  const [formError, setFormError] = React.useState(null);
  const [created, setCreated] = React.useState(null);
  const [denied, setDenied] = React.useState(true);
  const [sync, setSync] = React.useState({ state: "ready", at: "6.40 pm" });
  const attempts = React.useRef(0);
  const timer = React.useRef(null);
  const createBtn = React.useRef(null);
  const panelHeading = React.useRef(null);

  React.useEffect(() => () => clearTimeout(timer.current), []);
  React.useEffect(() => {
    if (panelOpen && panelHeading.current) panelHeading.current.focus();
  }, [panelOpen]);

  const live = events.filter((e) => e.status !== "cancelled");
  const claimed = live.reduce((n, e) => n + e.guests, 0);
  const capacity = live.reduce((n, e) => n + e.max_guests, 0);
  const full = live.filter((e) => e.guests >= e.max_guests).length;
  const ticks = capacity ? Math.round((claimed / capacity) * 30) : 0;

  const rows = events.map((e) => ({
    id: e.id,
    name: e.name,
    when: fmtDate(e.event_date),
    place: e.place,
    count: e.guests + " / " + e.max_guests,
    status: labelFor(e),
  }));

  const refresh = () => {
    attempts.current += 1;
    const willFail = attempts.current === 2;
    setSync((s) => ({ ...s, state: "loading" }));
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setSync({ state: willFail ? "error" : "ready", at: willFail ? "6.40 pm" : "just now" });
    }, 700);
  };

  const handleCreate = (values) => {
    const name = String(values.name || "").trim();
    const place = String(values.place || "").trim();
    const date = String(values.event_date || "").trim();
    const max = Number(values.max_guests);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || isNaN(new Date(date + "T00:00:00"))) {
      setFormError("Give the date as YYYY-MM-DD, for example 2027-03-20. Your other answers are kept.");
      return;
    }
    if (!Number.isInteger(max) || max < 1) {
      setFormError("Maximum guests must be a whole number, 1 or more. Enter how many people the room holds.");
      return;
    }
    setFormError(null);
    setEvents([{ id: "ev-" + (8200 + events.length), name, event_date: date, place, guests: 0, max_guests: max, status: "live" }, ...events]);
    setCreated({ name, when: fmtDate(date) });
    setPanelOpen(false);
    if (createBtn.current) createBtn.current.focus();
  };

  const card = { borderRadius: "50px", border: "1px solid rgba(" + FG + ", 0.14)", backgroundColor: "rgba(" + FG + ", 0.03)" };
  const muted = { color: "rgba(" + FG + ", 0.72)" };
  const quietBtn = {
    borderRadius: "9999px",
    border: "1px solid rgba(" + FG + ", 0.28)",
    backgroundColor: "transparent",
    color: brand.primaryColor,
    fontSize: "13px",
    minHeight: "44px",
    padding: "0 22px",
    transition: "background-color 450ms cubic-bezier(0.2,0.7,0.2,1)",
  };

  const css =
    ".lineup :focus-visible{outline:2px solid " + brand.accentColor + ";outline-offset:3px;}" +
    "@keyframes lineup-rise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}" +
    ".lineup-enter{animation:lineup-rise 450ms cubic-bezier(0.2,0.7,0.2,1) both}" +
    ".lineup-quiet:hover{background-color:rgba(" + FG + ",0.08)}" +
    ".lineup-primary:hover{background-color:rgba(" + ACC + ",0.86)}" +
    "@media (prefers-reduced-motion: reduce){.lineup-enter{animation:none}.lineup *{transition-duration:1ms !important}}";

  return (
    <div
      className="lineup"
      style={{ backgroundColor: brand.backgroundColor, color: brand.primaryColor, fontFamily: brand.fontBody, fontSize: "15px", minHeight: "100%" }}
    >
      <style>{css}</style>

      <div className="mx-auto max-w-[1100px] px-[22px] py-[22px] sm:px-[58px] sm:py-[58px]">
        {/* Hero band */}
        <section style={card} className="p-[22px] sm:p-[58px]">
          <div className="flex flex-wrap items-end justify-between gap-[22px]">
            <div>
              <h1 style={{ fontFamily: brand.fontHeading, fontSize: "28px", lineHeight: 1.2, fontWeight: 700 }}>My events</h1>
              <p className="mt-[11px] max-w-[378px]" style={{ ...muted, fontSize: "15px", lineHeight: 1.5 }}>
                Only the events you created, with the RSVP count running against the maximum you set.
              </p>
            </div>
            <Button
              ref={createBtn}
              className="lineup-primary"
              aria-expanded={panelOpen}
              aria-controls="create-event-panel"
              onClick={() => { setPanelOpen(!panelOpen); setFormError(null); }}
              style={{
                backgroundColor: brand.accentColor,
                color: brand.primaryColor,
                borderRadius: "9999px",
                border: "none",
                fontSize: "15px",
                fontWeight: 600,
                minHeight: "52px",
                padding: "0 22px",
                transition: "background-color 450ms cubic-bezier(0.2,0.7,0.2,1)",
              }}
            >
              <span className="flex items-center gap-[6px]">
                {panelOpen ? <X size={16} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}
                {panelOpen ? "Close the form" : "Create event"}
              </span>
            </Button>
          </div>

          <p className="mt-[22px]" style={{ fontSize: "21px", fontVariantNumeric: "tabular-nums" }}>
            <strong>{claimed}</strong> <span style={muted}>of</span> <strong>{capacity}</strong> <span style={muted}>spots claimed across your live events</span>
          </p>
          <div className="mt-[12px] flex gap-[6px]" role="img" aria-label={claimed + " of " + capacity + " spots claimed"}>
            {Array.from({ length: 30 }).map((_, i) => (
              <span
                key={i}
                className="h-[14px] flex-1"
                style={{
                  borderRadius: "9999px",
                  backgroundColor: i < ticks ? brand.accentColor : "rgba(" + FG + ", 0.14)",
                  transition: "background-color 700ms cubic-bezier(0.2,0.7,0.2,1)",
                }}
              />
            ))}
          </div>
        </section>

        {/* Notices */}
        {denied ? (
          <div className="lineup-enter mt-[22px] flex flex-wrap items-start justify-between gap-[14px] p-[22px]" style={{ ...card, backgroundColor: "rgba(" + FG + ", 0.05)" }} role="status">
            <p className="flex items-start gap-[11px]" style={{ fontSize: "14px", lineHeight: 1.5 }}>
              <AlertCircle size={18} aria-hidden="true" style={{ marginTop: "2px", color: brand.accentColor, flexShrink: 0 }} />
              <span>
                <strong>Barnsley Beer Festival 2027 did not open.</strong>
                <span style={muted}> That event belongs to another organiser, so it stays off your list. Ask them for the public link, or create your own event.</span>
              </span>
            </p>
            <Button className="lineup-quiet" style={quietBtn} onClick={() => setDenied(false)}>Dismiss</Button>
          </div>
        ) : null}

        {created ? (
          <div className="lineup-enter mt-[14px] flex flex-wrap items-start justify-between gap-[14px] p-[22px]" style={{ ...card, border: "1px solid rgba(" + ACC + ", 0.55)" }} role="status">
            <p className="flex items-start gap-[11px]" style={{ fontSize: "14px", lineHeight: 1.5 }}>
              <CheckCircle size={18} aria-hidden="true" style={{ marginTop: "2px", color: brand.accentColor, flexShrink: 0 }} />
              <span>
                <strong>{created.name}</strong>
                <span style={muted}> is on your list for {created.when}. Its public link is ready, so guests can RSVP without an account.</span>
              </span>
            </p>
            <span className="flex flex-wrap gap-[11px]">
              <Button className="lineup-quiet" style={quietBtn} onClick={() => navigate("public-event")}>Open public page</Button>
              <Button className="lineup-quiet" style={{ ...quietBtn, border: "1px solid transparent" }} aria-label="Dismiss the new event message" onClick={() => setCreated(null)}>
                <X size={16} aria-hidden="true" />
              </Button>
            </span>
          </div>
        ) : null}

        {/* Create event */}
        {panelOpen ? (
          <section
            id="create-event-panel"
            className="lineup-enter mt-[22px] p-[22px] sm:p-[58px]"
            style={{ ...card, backgroundColor: "rgba(" + FG + ", 0.06)" }}
            onKeyDown={(e) => {
              if (e.key === "Escape") { setPanelOpen(false); if (createBtn.current) createBtn.current.focus(); }
            }}
          >
            <h2 ref={panelHeading} tabIndex={-1} style={{ fontFamily: brand.fontHeading, fontSize: "21px", fontWeight: 700 }}>
              New event
            </h2>
            <p className="mt-[6px] max-w-[378px]" style={{ ...muted, fontSize: "13px", lineHeight: 1.5 }}>
              Four details and it is live. {PRODUCT} gives every event its own unguessable public link.
            </p>

            {formError ? (
              <p className="lineup-enter mt-[14px] flex items-start gap-[11px] p-[14px]" role="alert" style={{ borderRadius: "22px", border: "1px solid rgba(" + ACC + ", 0.6)", fontSize: "14px", lineHeight: 1.5 }}>
                <AlertCircle size={16} aria-hidden="true" style={{ marginTop: "2px", color: brand.accentColor, flexShrink: 0 }} />
                <span>{formError}</span>
              </p>
            ) : null}

            <div className="mt-[22px] max-w-[520px]">
              <DataForm
                fields={FIELDS}
                submitLabel="Create event"
                successMessage="Event created. The public link is ready to share."
                onSubmit={handleCreate}
              />
              <Button
                className="lineup-quiet mt-[14px]"
                style={quietBtn}
                onClick={() => { setPanelOpen(false); setFormError(null); if (createBtn.current) createBtn.current.focus(); }}
              >
                Cancel
              </Button>
            </div>
          </section>
        ) : null}

        {/* Counts */}
        <section className="mt-[22px] grid gap-[14px] sm:grid-cols-3" style={{ fontVariantNumeric: "tabular-nums" }} aria-label="Totals across your events">
          <Stat label="Live events" value={live.length} hint={full === 1 ? "1 of them is full" : full + " of them are full"} />
          <Stat label="Guests confirmed" value={claimed} hint="RSVPs on live events" />
          <Stat label="Spots left" value={Math.max(capacity - claimed, 0)} hint="Before every event is full" />
        </section>

        {/* Lineup */}
        <section className="mt-[58px]">
          <div className="flex flex-wrap items-end justify-between gap-[14px]">
            <div>
              <h2 style={{ fontFamily: brand.fontHeading, fontSize: "21px", fontWeight: 700 }}>Your lineup</h2>
              <p className="mt-[6px]" style={{ ...muted, fontSize: "13px" }}>
                {sync.state === "loading" ? "Checking the server for new RSVPs." : sync.state === "error" ? "Showing the counts from 6.40 pm." : "Counts synced " + sync.at + ". Open an event for its guest list."}
              </p>
            </div>
            <Button className="lineup-quiet" style={quietBtn} onClick={refresh} disabled={sync.state === "loading"}>
              <span className="flex items-center gap-[6px]">
                <Clock size={16} aria-hidden="true" />
                {sync.state === "loading" ? "Refreshing counts" : "Refresh counts"}
              </span>
            </Button>
          </div>

          {sync.state === "error" ? (
            <div className="lineup-enter mt-[14px] flex flex-wrap items-start justify-between gap-[14px] p-[22px]" style={{ ...card, border: "1px solid rgba(" + ACC + ", 0.55)" }} role="alert">
              <p className="flex items-start gap-[11px]" style={{ fontSize: "14px", lineHeight: 1.5 }}>
                <AlertCircle size={18} aria-hidden="true" style={{ marginTop: "2px", color: brand.accentColor, flexShrink: 0 }} />
                <span>
                  <strong>The server did not answer.</strong>
                  <span style={muted}> Your events are still here, with the counts from 6.40 pm. New RSVPs since then are not shown yet.</span>
                </span>
              </p>
              <Button className="lineup-quiet" style={quietBtn} onClick={refresh}>Try again</Button>
            </div>
          ) : null}

          <div className="mt-[22px]" style={{ fontVariantNumeric: "tabular-nums" }}>
            {events.length === 0 ? (
              <Empty
                title="No events on your list yet"
                description="Create your first event with a name, date, place and a maximum guest count. We will give it a public link to send to guests."
                action={<Button className="lineup-primary" style={{ backgroundColor: brand.accentColor, color: brand.primaryColor, borderRadius: "9999px", border: "none", minHeight: "48px", padding: "0 22px" }} onClick={() => setPanelOpen(true)}>Create event</Button>}
              />
            ) : (
              <DataTable
                columns={COLUMNS}
                rows={rows}
                searchKeys={["name", "place"]}
                filterKey="status"
                pageSize={8}
                state={sync.state === "loading" ? "loading" : "ready"}
                emptyText="No event matches that search. Try the venue name, or clear the filter."
                onRowClick={() => navigate("event-detail")}
              />
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
