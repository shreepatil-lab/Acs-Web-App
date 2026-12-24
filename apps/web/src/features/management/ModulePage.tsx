import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  FileText,
  Plus,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import {
  appendDemoAudit,
  moduleStatusTone,
  modules,
  type ModuleConfig,
  type ModuleField,
  type ModuleRow,
} from "./modules";

type Props = {
  name: string;
  globalQuery: string;
  onOpenModule: (name: string) => void;
  onRecordSave?: (record: ModuleRow) => void;
};

function statusClass(status: string) {
  return `module-status ${moduleStatusTone(status)}`;
}

function defaultStatus(name: string) {
  const defaults: Record<string, string> = {
    "Company Management": "Active",
    "Customer Management": "Onboarding",
    "Location Management": "Opening",
    "Vehicle / Truck Management": "Available",
    "Driver Management": "Available",
    "Order / Shipment Management": "Loading",
    "Trip Management": "Scheduled",
    "Trip Expense Management": "Pending",
    "Fuel Tax Master": "Review",
    "Fuel Consumption": "Pending",
    "Receipt / Document Management": "Pending",
    "Invoice Management": "Sent",
  };
  return defaults[name] ?? "Pending";
}

function fieldDefault(field: ModuleField, row?: ModuleRow) {
  const value = row?.[field.key] ?? "";
  if (field.type === "number") return value.replace(/[^\d.]/g, "");
  if (field.type === "date") {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10);
  }
  return value;
}

function formatField(name: string, key: string, value: string) {
  if (!value) return "—";
  if (key === "amount")
    return `$${Number(value).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  if (key === "gallons") return `${Number(value).toLocaleString()} gal`;
  if (key === "efficiency") return `${value} MPG`;
  if (key === "hours") return `${value} h`;
  if (key === "due" || key === "effective") {
    const date = new Date(`${value}T12:00:00`);
    return Number.isNaN(date.getTime())
      ? value
      : new Intl.DateTimeFormat("en-US", {
          month: "short",
          day: "2-digit",
          year: "numeric",
        }).format(date);
  }
  if (name === "Fuel Tax Master" && key === "rate")
    return value.startsWith("$") ? value : `$${value} / gal`;
  return value;
}

function nextId(config: ModuleConfig, form: FormData) {
  if (config.title === "Fuel Tax Master")
    return String(form.get("code") ?? "NA")
      .slice(0, 2)
      .toUpperCase();
  const reference = config.rows[0][config.idKey];
  const prefix =
    reference.replace(/\d+$/, "") || `${config.idKey.toUpperCase()}-`;
  return `${prefix}${String(Date.now()).slice(-5)}`;
}

function csvDownload(config: ModuleConfig, rows: ModuleRow[]) {
  const quote = (value: string) =>
    `"${String(value ?? "").replaceAll('"', '""')}"`;
  const csv = [
    config.columns.map((c) => quote(c.label)),
    ...rows.map((row) => config.columns.map((c) => quote(row[c.key]))),
  ]
    .map((line) => line.join(","))
    .join("\n");
  const url = URL.createObjectURL(
    new Blob([csv], { type: "text/csv;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = `${config.shortTitle.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}-demo.csv`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 0);
}

export default function ModulePage({
  name,
  globalQuery,
  onOpenModule,
  onRecordSave,
}: Props) {
  const config = modules[name];
  const storageKey = `northstar-records-${name}`;
  const [rows, setRows] = useState<ModuleRow[]>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (!saved) return config.rows;
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? (parsed as ModuleRow[]) : config.rows;
    } catch {
      return config.rows;
    }
  });
  const [tab, setTab] = useState("All records");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [detail, setDetail] = useState<ModuleRow | null>(null);
  const [formMode, setFormMode] = useState<"create" | "edit" | null>(null);
  const [toast, setToast] = useState("");
  const [period, setPeriod] = useState("This month");
  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(rows));
  }, [rows, storageKey]);
  useEffect(() => {
    if (!detail && !formMode) return;
    const handler = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDetail(null);
        setFormMode(null);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [detail, formMode]);
  useEffect(() => {
    document.body.style.overflow = detail || formMode ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [detail, formMode]);
  const statuses = [
    "All records",
    ...Array.from(new Set(rows.map((row) => row.status).filter(Boolean))),
  ];
  const filtered = useMemo(
    () =>
      rows.filter((row) => {
        const text = Object.values(row).join(" ").toLowerCase();
        return (
          (tab === "All records" || row.status === tab) &&
          text.includes(search.toLowerCase()) &&
          text.includes(globalQuery.toLowerCase())
        );
      }),
    [rows, tab, search, globalQuery],
  );
  const pageSize = 5;
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, pageCount);
  const visible = filtered.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize,
  );
  const Icon = config.icon;
  const isAudit = name === "Audit & Activity Logs";
  const notify = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(""), 3200);
  };
  const submit = (form: FormData) => {
    const base: ModuleRow =
      formMode === "edit" && detail
        ? { ...detail }
        : { [config.idKey]: nextId(config, form), status: defaultStatus(name) };
    for (const field of config.fields) {
      const item = form.get(field.key);
      if (field.type === "file") {
        if (item instanceof File && item.name) base.file = item.name;
      } else if (item !== null)
        base[field.key] = formatField(name, field.key, String(item).trim());
    }
    base.status = String(form.get("status") ?? base.status);
    if (name === "Receipt / Document Management") {
      base.date = new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      }).format(new Date());
      if (!base.file) base.file = "Metadata only";
    }
    if (name === "Fuel Tax Master") base.code = nextId(config, form);
    if (formMode === "edit" && detail) {
      setRows((current) =>
        current.map((row) =>
          row[config.idKey] === detail[config.idKey] ? base : row,
        ),
      );
      notify(
        `${config.singular[0].toUpperCase()}${config.singular.slice(1)} updated`,
      );
    } else {
      setRows((current) => [base, ...current]);
      setTab("All records");
      setSearch("");
      setPage(1);
      notify(
        `${config.singular[0].toUpperCase()}${config.singular.slice(1)} added to demo records`,
      );
    }
    onRecordSave?.(base);
    appendDemoAudit(
      name,
      formMode === "edit" ? "Updated record" : "Created record",
      base[config.idKey],
    );
    setFormMode(null);
    setDetail(null);
  };
  const openCreate = () => {
    setDetail(null);
    setFormMode("create");
  };

  return (
    <div className={`module-page accent-${config.accent}`}>
      <div className="module-page-head">
        <div className="module-page-title">
          <div className="module-page-kicker">
            <span /> {config.category} <ArrowRight size={12} /> MODULE
          </div>
          <div className="module-title-row">
            <span className="module-title-icon">
              <Icon size={25} />
            </span>
            <div>
              <h1>{config.title}</h1>
              <p>{config.description}</p>
            </div>
          </div>
        </div>
        <div className="module-header-actions">
          <button
            className="outline-button"
            onClick={() => csvDownload(config, filtered)}
          >
            <Download size={16} /> Export
          </button>
          {!isAudit && (
            <button className="primary-button" onClick={openCreate}>
              <Plus size={17} /> Add {config.singular}
            </button>
          )}
        </div>
      </div>
      <div className="module-demo-note">
        <Sparkles size={14} />
        <span>
          Demo workspace · Records you add or edit are saved in this browser.
        </span>
      </div>
      <section
        className="module-metrics"
        aria-label={`${config.shortTitle} summary`}
      >
        {config.metrics.map((metric, index) => (
          <div className="module-metric" key={metric.label}>
            <div className="module-metric-top">
              <span>{metric.label}</span>
              <span className="metric-index">0{index + 1}</span>
            </div>
            <strong>{metric.value}</strong>
            <small>
              <ArrowUpRight size={13} />
              {metric.note}
            </small>
          </div>
        ))}
      </section>
      <div className="module-visual-grid">
        <section
          className="module-insight panel"
          aria-labelledby="module-insight-title"
        >
          <div className="module-insight-top">
            <div>
              <span className="module-insight-label">
                <Activity size={14} /> PERFORMANCE SNAPSHOT
              </span>
              <h2 id="module-insight-title">{config.insight.title}</h2>
              <p>{config.insight.description}</p>
            </div>
            <div className="module-period">
              <CalendarDays size={14} />
              <select
                aria-label="Chart period"
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
              >
                <option>This month</option>
                <option>Last month</option>
                <option>This quarter</option>
              </select>
            </div>
          </div>
          <div className="module-insight-body">
            <div className="module-insight-stat">
              <strong>{config.insight.value}</strong>
              <span>{config.insight.unit}</span>
              <div className="module-insight-chip">
                <ArrowUpRight size={14} /> Operational overview
              </div>
            </div>
            <div
              className="module-bars"
              role="img"
              aria-label={`${config.insight.title}: ${config.insight.labels.map((label, i) => `${label} ${config.insight.values[i]} percent`).join(", ")}`}
            >
              {config.insight.values.map((height, index) => (
                <div
                  className="module-bar-slot"
                  key={config.insight.labels[index]}
                >
                  <span
                    className="module-bar"
                    style={{
                      height: `${Math.max(14, height * (period === "Last month" ? 0.83 : period === "This quarter" ? 0.94 : 1))}%`,
                    }}
                  />
                  <small>{config.insight.labels[index]}</small>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="module-focus panel" aria-labelledby="focus-heading">
          <div className="module-focus-head">
            <div>
              <span>NEEDS YOUR ATTENTION</span>
              <h2 id="focus-heading">Operational focus</h2>
            </div>
            <span className="focus-count">{config.focus.length} items</span>
          </div>
          <div className="module-focus-list">
            {config.focus.map((item, index) => (
              <div className="focus-item" key={item.title}>
                <span className={`focus-symbol ${item.tone}`}>
                  {item.tone === "green" ? (
                    <Check size={16} />
                  ) : item.tone === "amber" ? (
                    <Activity size={16} />
                  ) : (
                    <FileText size={16} />
                  )}
                </span>
                <div>
                  <strong>{item.title}</strong>
                  <small>{item.detail}</small>
                </div>
                <span className="focus-number">0{index + 1}</span>
              </div>
            ))}
          </div>
          <div className="focus-footer">
            <span className="focus-pulse" /> Module activity is up to date
          </div>
        </section>
      </div>
      <section
        className="module-records panel"
        aria-labelledby="module-records-heading"
      >
        <div className="module-records-head">
          <div>
            <h2 id="module-records-heading">{config.shortTitle} records</h2>
            <p>
              Review and manage recent {config.shortTitle.toLowerCase()}{" "}
              activity
            </p>
          </div>
          <span className="record-count">{rows.length} demo records</span>
        </div>
        <div className="module-record-tools">
          <div
            className="module-status-tabs"
            role="tablist"
            aria-label="Filter by status"
          >
            {statuses.map((item) => (
              <button
                type="button"
                role="tab"
                aria-selected={tab === item}
                className={tab === item ? "active" : ""}
                key={item}
                onClick={() => {
                  setTab(item);
                  setPage(1);
                }}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="module-record-search">
            <label>
              <Search size={16} />
              <input
                aria-label={`Search ${config.shortTitle.toLowerCase()}`}
                placeholder="Search records..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
              />
            </label>
            <button
              title="Clear filters"
              aria-label="Clear filters"
              onClick={() => {
                setSearch("");
                setTab("All records");
                setPage(1);
              }}
            >
              <SlidersHorizontal size={16} />
            </button>
          </div>
        </div>
        <div className="module-table-scroll">
          <table>
            <thead>
              <tr>
                {config.columns.map((column) => (
                  <th key={column.key}>{column.label}</th>
                ))}
                <th>
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {visible.length ? (
                visible.map((row) => (
                  <tr key={row[config.idKey]} onClick={() => setDetail(row)}>
                    {config.columns.map((column) => (
                      <td key={column.key}>
                        {column.kind === "status" ? (
                          <span className={statusClass(row[column.key])}>
                            <span />
                            {row[column.key]}
                          </span>
                        ) : (
                          <span className={`module-cell ${column.kind ?? ""}`}>
                            {row[column.key] || "—"}
                          </span>
                        )}
                      </td>
                    ))}
                    <td>
                      <button
                        className="module-view-button"
                        onClick={(event) => {
                          event.stopPropagation();
                          setDetail(row);
                        }}
                        aria-label={`View ${row[config.idKey]}`}
                      >
                        <Eye size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={config.columns.length + 1}
                    className="module-empty"
                  >
                    <Search size={22} />
                    <strong>No matching records</strong>
                    <small>Try a different search or status filter.</small>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="module-records-footer">
          <span>
            Showing{" "}
            {filtered.length
              ? `${(safePage - 1) * pageSize + 1}–${Math.min(safePage * pageSize, filtered.length)} of ${filtered.length}`
              : "0"}{" "}
            records
          </span>
          <div>
            <button
              disabled={safePage === 1}
              onClick={() => setPage(safePage - 1)}
              aria-label="Previous page"
            >
              <ChevronLeft size={16} />
            </button>
            {Array.from({ length: pageCount }, (_, i) => (
              <button
                className={safePage === i + 1 ? "active" : ""}
                key={i}
                onClick={() => setPage(i + 1)}
                aria-label={`Page ${i + 1}`}
              >
                {i + 1}
              </button>
            ))}
            <button
              disabled={safePage === pageCount}
              onClick={() => setPage(safePage + 1)}
              aria-label="Next page"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>
      <div className="module-connections">
        <span>CONNECTED WORKFLOWS</span>
        <div>
          {[
            "Order / Shipment Management",
            "Trip Management",
            "Vehicle / Truck Management",
          ]
            .filter((item) => item !== name)
            .slice(0, 2)
            .map((item) => (
              <button key={item} onClick={() => onOpenModule(item)}>
                {modules[item].shortTitle}
                <ArrowRight size={14} />
              </button>
            ))}
        </div>
      </div>
      {toast && (
        <div className="toast global-toast">
          <Check size={16} />
          {toast}
        </div>
      )}
      {detail && !formMode && (
        <div
          className="module-drawer-scrim"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setDetail(null);
          }}
        >
          <aside
            className="module-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="record-heading"
          >
            <div className="drawer-head">
              <div>
                <span>RECORD DETAILS</span>
                <h2 id="record-heading">{detail[config.idKey]}</h2>
              </div>
              <button
                className="icon-button"
                aria-label="Close details"
                onClick={() => setDetail(null)}
              >
                <X size={20} />
              </button>
            </div>
            <div className="drawer-status">
              <span className={statusClass(detail.status)}>
                <span />
                {detail.status}
              </span>
              <small>Demo record</small>
            </div>
            <div className="drawer-section-label">OVERVIEW</div>
            <div className="drawer-fields">
              {config.columns
                .filter((c) => c.key !== "status")
                .map((column) => (
                  <div key={column.key}>
                    <small>{column.label}</small>
                    <strong>{detail[column.key] || "—"}</strong>
                  </div>
                ))}
            </div>
            <div className="drawer-timeline">
              <div className="drawer-section-label">ACTIVITY</div>
              <div className="drawer-timeline-item">
                <span className="timeline-dot" />
                <div>
                  <strong>Record available</strong>
                  <small>
                    Visible in {config.shortTitle.toLowerCase()} workspace
                  </small>
                </div>
              </div>
              <div className="drawer-timeline-item">
                <span className="timeline-dot muted" />
                <div>
                  <strong>Details reviewed</strong>
                  <small>Demo activity entry</small>
                </div>
              </div>
            </div>
            <div className="drawer-actions">
              <button
                className="outline-button"
                onClick={() => setDetail(null)}
              >
                Close
              </button>
              {!isAudit && (
                <button
                  className="primary-button"
                  onClick={() => setFormMode("edit")}
                >
                  Edit record <ArrowRight size={15} />
                </button>
              )}
            </div>
          </aside>
        </div>
      )}
      {formMode && (
        <div
          className="modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setFormMode(null);
              setDetail(null);
            }
          }}
        >
          <div
            className="modal module-form-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="module-form-heading"
          >
            <div className="modal-heading">
              <div>
                <span className="modal-icon">
                  <Icon size={22} />
                </span>
                <h2 id="module-form-heading">
                  {formMode === "edit"
                    ? `Edit ${config.singular}`
                    : `Add ${config.singular}`}
                </h2>
                <p>{config.title} · demo workspace</p>
              </div>
              <button
                className="icon-button"
                aria-label="Close form"
                onClick={() => {
                  setFormMode(null);
                  setDetail(null);
                }}
              >
                <X size={20} />
              </button>
            </div>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                submit(new FormData(event.currentTarget));
              }}
            >
              <div className="form-grid">
                {config.fields.map((field) => (
                  <label key={field.key}>
                    {field.label}
                    {field.type === "select" ? (
                      <select
                        name={field.key}
                        defaultValue={detail?.[field.key] ?? field.options?.[0]}
                        required={field.required}
                      >
                        {field.options?.map((option) => (
                          <option key={option}>{option}</option>
                        ))}
                      </select>
                    ) : (
                      <input
                        name={field.key}
                        type={field.type ?? "text"}
                        min={field.type === "number" ? "0" : undefined}
                        step={field.type === "number" ? "any" : undefined}
                        required={field.required}
                        defaultValue={
                          field.type === "file"
                            ? undefined
                            : fieldDefault(field, detail ?? undefined)
                        }
                        placeholder={
                          field.type === "file"
                            ? undefined
                            : `Enter ${field.label.toLowerCase()}`
                        }
                      />
                    )}
                  </label>
                ))}
                <label>
                  Status
                  <select
                    name="status"
                    defaultValue={detail?.status ?? defaultStatus(name)}
                  >
                    {Array.from(
                      new Set([
                        ...config.rows.map((row) => row.status),
                        defaultStatus(name),
                      ]),
                    ).map((status) => (
                      <option key={status}>{status}</option>
                    ))}
                  </select>
                </label>
              </div>
              {config.fields.some((field) => field.type === "file") && (
                <p className="form-hint">
                  The selected file is not uploaded in demo mode. Only its name
                  is saved locally.
                </p>
              )}
              <div className="modal-actions">
                <button
                  type="button"
                  className="outline-button"
                  onClick={() => {
                    setFormMode(null);
                    setDetail(null);
                  }}
                >
                  Cancel
                </button>
                <button type="submit" className="primary-button">
                  <Check size={16} />{" "}
                  {formMode === "edit"
                    ? "Save changes"
                    : `Add ${config.singular}`}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
