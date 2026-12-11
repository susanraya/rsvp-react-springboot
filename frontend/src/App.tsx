import { NavLink, Navigate, Route, Routes } from "react-router-dom";

import Auth from "@/screens/Auth";
import VerifyEmail from "@/screens/VerifyEmail";
import Dashboard from "@/screens/Dashboard";
import EventDetail from "@/screens/EventDetail";
import PublicEvent from "@/screens/PublicEvent";
import RsvpWithdraw from "@/screens/RsvpWithdraw";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  [
    "block rounded-[var(--brand-radius)] px-3 py-2 text-sm font-medium transition-colors",
    isActive ? "bg-[var(--brand-hover)] text-[var(--brand-fg)]" : "text-[var(--brand-fg-muted)]",
  ].join(" ");

export default function App() {
  return (
    <div className="flex min-h-screen">
      <aside
        className="w-56 shrink-0 border-r p-4"
        style={{
          backgroundColor: "var(--brand-surface)",
          borderColor: "var(--brand-border)",
        }}
      >
        <p
          className="mb-4 px-3 text-sm font-semibold"
          style={{ fontFamily: "var(--brand-font-heading)" }}
        >
          {"rsvp react springboot"}
        </p>
        <nav className="flex flex-col gap-1">
          <NavLink to="/auth" className={navLinkClass}>
            {"Sign in / create account"}
          </NavLink>
          <NavLink to="/verify-email" className={navLinkClass}>
            {"Verify your email"}
          </NavLink>
          <NavLink to="/dashboard" className={navLinkClass}>
            {"My events"}
          </NavLink>
          <NavLink to="/event-detail" className={navLinkClass}>
            {"Event detail"}
          </NavLink>
          <NavLink to="/public-event" className={navLinkClass}>
            {"Public event page"}
          </NavLink>
          <NavLink to="/rsvp-withdraw" className={navLinkClass}>
            {"Withdraw RSVP"}
          </NavLink>
        </nav>
      </aside>
      <main className="flex-1 overflow-auto">
        <Routes>
          <Route path="/auth" element={<Auth />} />
          <Route path="/verify-email" element={<VerifyEmail />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/event-detail" element={<EventDetail />} />
          <Route path="/public-event" element={<PublicEvent />} />
          <Route path="/rsvp-withdraw" element={<RsvpWithdraw />} />
          <Route path="*" element={<Navigate to="/auth" replace />} />
        </Routes>
      </main>
    </div>
  );
}
