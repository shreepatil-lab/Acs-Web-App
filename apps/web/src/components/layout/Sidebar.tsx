import { moduleGroups, modules } from "../../features/management/modules";
import {
  ArrowRight,
  ChevronLeft,
  CircleHelp,
  LayoutDashboard,
  X,
  Route,
} from "lucide-react";

const navGroups = [
  {
    label: "COMMAND CENTER",
    items: [{ label: "Overview", display: "Overview", icon: LayoutDashboard }],
  },
  ...moduleGroups.map((group) => ({
    label: group.label,
    items: group.items.map((label) => ({
      label,
      display: modules[label].shortTitle,
      icon: modules[label].icon,
    })),
  })),
];

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className="brand flex items-center gap-3">
      <div className="brand-mark" aria-hidden="true">
        <Route size={21} strokeWidth={2.8} />
      </div>
      {!compact && (
        <div className="brand-word">
          <span>
            northstar<span className="brand-dot">.</span>
          </span>
          <small>LOGISTICS</small>
        </div>
      )}
    </div>
  );
}

export default function Sidebar({
  active,
  setActive,
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen,
}: {
  active: string;
  setActive: (v: string) => void;
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (v: boolean) => void;
}) {
  return (
    <>
      {mobileOpen && (
        <button
          className="mobile-scrim"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <aside
        className={`sidebar ${collapsed ? "is-collapsed" : ""} ${mobileOpen ? "mobile-open" : ""}`}
      >
        <div className="sidebar-head">
          <Brand compact={collapsed && !mobileOpen} />
          <button
            className="icon-button sidebar-close"
            aria-label="Close navigation"
            onClick={() => setMobileOpen(false)}
          >
            <X size={19} />
          </button>
        </div>
        <nav className="sidebar-nav" aria-label="Primary navigation">
          {navGroups.map((group) => (
            <div className="nav-group" key={group.label}>
              {(!collapsed || mobileOpen) && (
                <p className="nav-group-label">{group.label}</p>
              )}
              {group.items.map((item) => (
                <button
                  key={item.label}
                  title={collapsed && !mobileOpen ? item.label : undefined}
                  className={`nav-link ${active === item.label ? "active" : ""}`}
                  onClick={() => {
                    setActive(item.label);
                    setMobileOpen(false);
                  }}
                  aria-current={active === item.label ? "page" : undefined}
                >
                  <item.icon
                    size={19}
                    strokeWidth={active === item.label ? 2.3 : 1.9}
                  />
                  {(!collapsed || mobileOpen) && (
                    <>
                      <span>{item.display}</span>
                    </>
                  )}
                </button>
              ))}
            </div>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">
              <CircleHelp size={18} />
            </div>
            {(!collapsed || mobileOpen) && (
              <>
                <strong>Need assistance?</strong>
                <span>Our team is here to help.</span>
                <a href="mailto:support@northstar.example">
                  Get support <ArrowRight size={13} />
                </a>
              </>
            )}
          </div>
          <div
            className="profile-card"
            aria-label="Signed in as Alex Carter, Fleet Manager"
          >
            <span className="profile-avatar">AC</span>
            {(!collapsed || mobileOpen) && (
              <span className="profile-text">
                <strong>Alex Carter</strong>
                <small>Fleet Manager</small>
              </span>
            )}
          </div>
          <button
            className="collapse-button"
            onClick={() => setCollapsed(!collapsed)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <ChevronLeft size={17} className={collapsed ? "rotate-180" : ""} />
            {(!collapsed || mobileOpen) && <span>Collapse sidebar</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
