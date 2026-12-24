import { useEffect, useRef, useState } from "react";
import Sidebar from "../components/layout/Sidebar";
import ModulePage from "../features/management/ModulePage";
import {
  appendDemoAudit,
  moduleFromHash,
  moduleGroups,
  moduleRoute,
  modules,
  type ModuleRow,
} from "../features/management/modules";
import {
  FleetMap,
  FleetStatus,
  KpiCards,
} from "../features/overview/OverviewWidgets";
import { vehicles, type Vehicle } from "../features/overview/fleet-data";
import ShipmentTable from "../features/shipments/ShipmentTable";
import {
  initialShipments,
  shipmentFromModuleRow,
  statusClass,
  type Shipment,
} from "../features/shipments/shipment-data";
import {
  ArrowRight,
  Bell,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  Clock3,
  MapPin,
  Menu,
  Moon,
  Package,
  Plus,
  Search,
  Sun,
  Truck,
  X,
  AlertTriangle,
  Phone,
} from "lucide-react";

function App() {
  const [active, setActive] = useState(() =>
    moduleFromHash(window.location.hash),
  );
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(
    () => localStorage.getItem("northstar-theme") === "dark",
  );
  const [query, setQuery] = useState("");
  const [dateRange, setDateRange] = useState("Last 30 days");
  const [selectedVehicle, setSelectedVehicle] = useState(vehicles[0]);
  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(
    null,
  );
  const [contactVehicle, setContactVehicle] = useState<Vehicle | null>(null);
  const [showNew, setShowNew] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [shipments, setShipments] = useState<Shipment[]>(() => {
    try {
      const saved = localStorage.getItem(
        "northstar-records-Order / Shipment Management",
      );
      if (!saved) return initialShipments;
      const records = JSON.parse(saved) as ModuleRow[];
      return [
        ...records.map((row) =>
          shipmentFromModuleRow(
            row,
            initialShipments.find((item) => item.id === row.tracking),
          ),
        ),
        ...initialShipments.filter(
          (item) => !records.some((row) => row.tracking === item.id),
        ),
      ];
    } catch {
      return initialShipments;
    }
  });
  const [created, setCreated] = useState(false);
  const desktopSearchRef = useRef<HTMLInputElement>(null);
  const mobileSearchRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("northstar-theme", dark ? "dark" : "light");
  }, [dark]);
  useEffect(() => {
    const onHashChange = () => setActive(moduleFromHash(window.location.hash));
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);
  useEffect(() => {
    const route = moduleRoute(active);
    if (window.location.hash !== route) window.location.hash = route;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [active]);
  useEffect(() => {
    document.body.style.overflow =
      showNew || selectedShipment || contactVehicle || mobileOpen
        ? "hidden"
        : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [showNew, selectedShipment, contactVehicle, mobileOpen]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        (window.matchMedia("(max-width: 767px)").matches
          ? mobileSearchRef
          : desktopSearchRef
        ).current?.focus();
      }
      if (event.key === "Escape") {
        setShowNew(false);
        setSelectedShipment(null);
        setContactVehicle(null);
        setNotificationsOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const today = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date());
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const showDashboard = active === "Overview";
  const addShipment = (form: FormData) => {
    const id = `NS-${Math.floor(839300 + Math.random() * 699)}`;
    const driver = String(form.get("driver") || "Unassigned");
    const item: Shipment = {
      id,
      from: String(form.get("origin")),
      fromCode: String(form.get("origin")).slice(0, 3).toUpperCase(),
      to: String(form.get("destination")),
      toCode: String(form.get("destination")).slice(0, 3).toUpperCase(),
      driver,
      initials: driver
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase(),
      avatar: "blue",
      plate: String(form.get("plate") || "Unassigned"),
      truck: "Pending assignment",
      cargo: String(form.get("cargo")),
      weight: `${Number(form.get("weight")).toLocaleString()} kg`,
      eta: "Pending schedule",
      status: "Loading",
      dayOffset: 0,
    };
    setShipments((current) => [item, ...current]);
    appendDemoAudit("Order / Shipment Management", "Created record", id);
    const moduleKey = "northstar-records-Order / Shipment Management";
    try {
      const existing =
        JSON.parse(localStorage.getItem(moduleKey) || "null") ??
        modules["Order / Shipment Management"].rows;
      localStorage.setItem(
        moduleKey,
        JSON.stringify([
          {
            tracking: id,
            route: `${item.from} → ${item.to}`,
            customer: String(form.get("customer")),
            cargo: `${item.cargo} · ${item.weight}`,
            eta: item.eta,
            status: item.status,
          },
          ...existing,
        ]),
      );
    } catch {
      /* The overview record remains available in this session. */
    }
    setShowNew(false);
    setActive("Order / Shipment Management");
    setCreated(true);
    setTimeout(() => setCreated(false), 3500);
  };
  return (
    <div className={`app-shell ${collapsed ? "sidebar-collapsed" : ""}`}>
      <Sidebar
        active={active}
        setActive={(name) => {
          setActive(name);
          setQuery("");
        }}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />
      <div className="app-main">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="icon-button menu-button"
              aria-label="Open navigation"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={22} />
            </button>
            <div className="breadcrumb">
              <span>Workspace</span>
              <ChevronRight size={15} />
              <strong>{active}</strong>
            </div>
          </div>
          <div className="topbar-right">
            <label className="global-search">
              <Search size={18} />
              <input
                ref={desktopSearchRef}
                placeholder={
                  showDashboard
                    ? "Search tracking ID, driver, vehicle..."
                    : `Search ${modules[active]?.shortTitle.toLowerCase() ?? "records"}...`
                }
                aria-label="Global search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  if (e.target.value && showDashboard)
                    setActive("Order / Shipment Management");
                }}
              />
              <kbd>⌘ K</kbd>
            </label>
            <div className="topbar-divider" />
            <button
              className="icon-button theme-toggle"
              onClick={() => setDark(!dark)}
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
              title={dark ? "Light mode" : "Dark mode"}
            >
              {dark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <div className="notification-wrap">
              <button
                className="icon-button notification-button"
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                aria-label="Notifications"
                aria-expanded={notificationsOpen}
              >
                <Bell size={20} />
                <span className="unread-dot" />
              </button>
              {notificationsOpen && (
                <div className="notification-popover">
                  <div>
                    <strong>Notifications</strong>
                    <button
                      aria-label="Close notifications"
                      onClick={() => setNotificationsOpen(false)}
                    >
                      <X size={16} />
                    </button>
                  </div>
                  <p>
                    <span className="notification-symbol amber">
                      <AlertTriangle size={16} />
                    </span>
                    <span>
                      <strong>Route delay reported</strong>
                      <small>NS-839198 · Dallas to Houston · 8 min ago</small>
                    </span>
                  </p>
                  <p>
                    <span className="notification-symbol blue">
                      <Truck size={16} />
                    </span>
                    <span>
                      <strong>Vehicle back online</strong>
                      <small>TRK-2048 · Los Angeles · 24 min ago</small>
                    </span>
                  </p>
                  <p>
                    <span className="notification-symbol green">
                      <Check size={16} />
                    </span>
                    <span>
                      <strong>Shipment delivered</strong>
                      <small>NS-839142 · Nashville · 1 hr ago</small>
                    </span>
                  </p>
                </div>
              )}
            </div>
            <span className="topbar-avatar">AC</span>
          </div>
        </header>
        <main className="workspace" id="overview">
          {showDashboard && (
            <div className="page-intro">
              <div>
                <div className="page-kicker">
                  <span className="welcome-line" /> OPERATIONS DASHBOARD
                </div>
                <h1>{greeting}, Alex</h1>
                <p>Here's what's happening across your network today.</p>
              </div>
              <div className="intro-actions">
                <div className="date-select">
                  <CalendarDays size={17} />
                  <select
                    aria-label="Date range"
                    value={dateRange}
                    onChange={(e) => setDateRange(e.target.value)}
                  >
                    <option>Today</option>
                    <option>Last 7 days</option>
                    <option>Last 30 days</option>
                  </select>
                  <ChevronDown size={14} />
                </div>
                <button
                  className="primary-button"
                  onClick={() => setShowNew(true)}
                >
                  <Plus size={18} /> New Shipment
                </button>
              </div>
            </div>
          )}
          <label className="mobile-search">
            <Search size={18} />
            <input
              ref={mobileSearchRef}
              placeholder={
                showDashboard
                  ? "Search tracking ID, driver, vehicle..."
                  : `Search ${modules[active]?.shortTitle.toLowerCase() ?? "records"}...`
              }
              aria-label="Global search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                if (e.target.value && showDashboard)
                  setActive("Order / Shipment Management");
              }}
            />
          </label>
          {showDashboard ? (
            <>
              <div className="overview-date">
                <Clock3 size={14} /> {today}{" "}
                <span className="overview-separator">·</span>{" "}
                <span className="system-live">
                  <span /> All systems operational
                </span>
              </div>
              <KpiCards />
              <div className="analytics-grid">
                <FleetMap
                  selected={selectedVehicle}
                  setSelected={setSelectedVehicle}
                  onContact={setContactVehicle}
                />
                <FleetStatus />
              </div>
              <ShipmentTable
                shipments={shipments}
                query={query}
                setQuery={setQuery}
                dateRange={dateRange}
                setSelectedShipment={setSelectedShipment}
              />
              <section
                className="module-launcher"
                aria-labelledby="launcher-heading"
              >
                <div className="module-launcher-heading">
                  <div>
                    <span>ALL WORKSPACES</span>
                    <h2 id="launcher-heading">
                      Manage every part of your operation
                    </h2>
                    <p>Jump straight into the module that needs attention.</p>
                  </div>
                  <span className="launcher-count">13 management modules</span>
                </div>
                <div className="module-launcher-grid">
                  {moduleGroups
                    .flatMap((group) => group.items)
                    .map((name) => {
                      const config = modules[name];
                      const Icon = config.icon;
                      return (
                        <button
                          key={name}
                          onClick={() => {
                            setActive(name);
                            setQuery("");
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                        >
                          <span
                            className={`launcher-icon accent-${config.accent}`}
                          >
                            <Icon size={19} />
                          </span>
                          <span>
                            <strong>{config.shortTitle}</strong>
                            <small>{config.category.toLowerCase()}</small>
                          </span>
                          <ArrowRight size={15} />
                        </button>
                      );
                    })}
                </div>
              </section>
            </>
          ) : (
            <ModulePage
              key={active}
              name={active}
              globalQuery={query}
              onOpenModule={(name) => {
                setActive(name);
                setQuery("");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              onRecordSave={
                active === "Order / Shipment Management"
                  ? (record) =>
                      setShipments((current) => {
                        const existing = current.find(
                          (item) => item.id === record.tracking,
                        );
                        const next = shipmentFromModuleRow(record, existing);
                        return existing
                          ? current.map((item) =>
                              item.id === record.tracking ? next : item,
                            )
                          : [next, ...current];
                      })
                  : undefined
              }
            />
          )}
          <footer className="app-footer">
            <span>© {new Date().getFullYear()} Northstar Logistics</span>
            <span>Operations dashboard · Demo data</span>
          </footer>
        </main>
      </div>
      {created && (
        <div className="toast global-toast">
          <Check size={16} /> Shipment created successfully
        </div>
      )}
      {showNew && (
        <div
          className="modal-backdrop"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setShowNew(false);
          }}
        >
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="new-heading"
          >
            <div className="modal-heading">
              <div>
                <span className="modal-icon">
                  <Package size={22} />
                </span>
                <h2 id="new-heading">New Shipment</h2>
                <p>Create a freight movement for your network.</p>
              </div>
              <button
                className="icon-button"
                aria-label="Close"
                onClick={() => setShowNew(false)}
              >
                <X size={20} />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                addShipment(new FormData(e.currentTarget));
              }}
            >
              <div className="form-grid">
                <label>
                  Origin
                  <input
                    required
                    name="origin"
                    placeholder="e.g. Los Angeles"
                  />
                </label>
                <label>
                  Destination
                  <input
                    required
                    name="destination"
                    placeholder="e.g. Phoenix"
                  />
                </label>
                <label>
                  Customer
                  <input
                    required
                    name="customer"
                    placeholder="e.g. Atlas Retail Group"
                  />
                </label>
                <label>
                  Driver
                  <input
                    required
                    name="driver"
                    placeholder="e.g. Marcus Chen"
                  />
                </label>
                <label>
                  Vehicle plate
                  <input required name="plate" placeholder="e.g. CA 8XJ-291" />
                </label>
                <label>
                  Cargo type
                  <input required name="cargo" placeholder="e.g. Electronics" />
                </label>
                <label>
                  Weight (kg)
                  <input
                    required
                    name="weight"
                    type="number"
                    min="1"
                    placeholder="e.g. 8400"
                  />
                </label>
              </div>
              <div className="modal-actions">
                <button
                  type="button"
                  className="outline-button"
                  onClick={() => setShowNew(false)}
                >
                  Cancel
                </button>
                <button className="primary-button" type="submit">
                  <Plus size={16} /> Create shipment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {selectedShipment && (
        <div
          className="modal-backdrop"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setSelectedShipment(null);
          }}
        >
          <div
            className="modal details-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="shipment-detail-heading"
          >
            <div className="modal-heading">
              <div>
                <span className="modal-icon">
                  <Package size={22} />
                </span>
                <h2 id="shipment-detail-heading">
                  Shipment {selectedShipment.id}
                </h2>
                <p>Freight movement details</p>
              </div>
              <button
                className="icon-button"
                aria-label="Close"
                onClick={() => setSelectedShipment(null)}
              >
                <X size={20} />
              </button>
            </div>
            <div className="detail-modal-route">
              <MapPin size={17} /> {selectedShipment.from}{" "}
              <ArrowRight size={16} /> {selectedShipment.to}
            </div>
            <div className="detail-modal-grid">
              <div>
                <small>STATUS</small>
                <span
                  className={`status-badge ${statusClass[selectedShipment.status]}`}
                >
                  <span />
                  {selectedShipment.status}
                </span>
              </div>
              <div>
                <small>ESTIMATED ARRIVAL</small>
                <strong>{selectedShipment.eta}</strong>
              </div>
              <div>
                <small>ASSIGNED DRIVER</small>
                <strong>{selectedShipment.driver}</strong>
              </div>
              <div>
                <small>VEHICLE</small>
                <strong>{selectedShipment.truck}</strong>
                <span>{selectedShipment.plate}</span>
              </div>
              <div>
                <small>CARGO</small>
                <strong>{selectedShipment.cargo}</strong>
              </div>
              <div>
                <small>WEIGHT</small>
                <strong>{selectedShipment.weight}</strong>
              </div>
            </div>
            <div className="modal-actions">
              <button
                className="outline-button"
                onClick={() => setSelectedShipment(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      {contactVehicle && (
        <div
          className="modal-backdrop"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setContactVehicle(null);
          }}
        >
          <div
            className="modal contact-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-heading"
          >
            <div className="modal-heading">
              <div>
                <span className="modal-icon">
                  <Phone size={21} />
                </span>
                <h2 id="contact-heading">Contact driver</h2>
                <p>
                  {contactVehicle.id} · {contactVehicle.from} to{" "}
                  {contactVehicle.to}
                </p>
              </div>
              <button
                className="icon-button"
                aria-label="Close"
                onClick={() => setContactVehicle(null)}
              >
                <X size={20} />
              </button>
            </div>
            <div className="contact-driver">
              <span className="avatar blue">{contactVehicle.initials}</span>
              <div>
                <strong>{contactVehicle.driver}</strong>
                <small>{contactVehicle.name}</small>
              </div>
            </div>
            <a
              className="primary-button call-link"
              href={`tel:${contactVehicle.phone.replace(/[^+\d]/g, "")}`}
            >
              <Phone size={16} /> Call {contactVehicle.phone}
            </a>
            <p className="demo-note">
              Demo contact number for interface preview.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
