import { useMemo, useState } from "react";
import { statusClass, type Shipment } from "./shipment-data";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  Copy,
  Download,
  Ellipsis,
  FileText,
  Package,
  Search,
  SlidersHorizontal,
} from "lucide-react";

export default function ShipmentTable({
  shipments,
  query,
  setQuery,
  dateRange,
  setSelectedShipment,
}: {
  shipments: Shipment[];
  query: string;
  setQuery: (v: string) => void;
  dateRange: string;
  setSelectedShipment: (v: Shipment) => void;
}) {
  const [tab, setTab] = useState("All");
  const [localSearch, setLocalSearch] = useState("");
  const [page, setPage] = useState(1);
  const [menuId, setMenuId] = useState<string | null>(null);
  const [menuPosition, setMenuPosition] = useState({ top: 0, left: 0 });
  const [copied, setCopied] = useState<string | null>(null);
  const filtered = useMemo(
    () =>
      shipments.filter((s) => {
        const datePass =
          dateRange === "Today"
            ? s.dayOffset === 0
            : dateRange === "Last 7 days"
              ? s.dayOffset >= -7 && s.dayOffset <= 0
              : true;
        const tabPass = tab === "All" || s.status === tab;
        const haystack =
          `${s.id} ${s.from} ${s.to} ${s.driver} ${s.plate} ${s.cargo}`.toLowerCase();
        return (
          datePass &&
          tabPass &&
          haystack.includes(query.toLowerCase()) &&
          haystack.includes(localSearch.toLowerCase())
        );
      }),
    [shipments, tab, query, localSearch, dateRange],
  );
  const pageSize = 5;
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pages);
  const visible = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );
  const download = () => {
    const header = [
      "Tracking ID",
      "Origin",
      "Destination",
      "Driver",
      "Vehicle Plate",
      "Cargo",
      "Weight",
      "ETA",
      "Status",
    ];
    const body = filtered.map((s) => [
      s.id,
      s.from,
      s.to,
      s.driver,
      s.plate,
      s.cargo,
      s.weight,
      s.eta,
      s.status,
    ]);
    const csv = [header, ...body]
      .map((row) =>
        row.map((value) => `"${value.replaceAll('"', '""')}"`).join(","),
      )
      .join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    link.download = "northstar-shipments.csv";
    link.click();
    URL.revokeObjectURL(link.href);
  };
  return (
    <section
      className="panel shipments-panel"
      id="shipments"
      aria-labelledby="shipments-heading"
    >
      <div className="shipments-head">
        <div>
          <h2 id="shipments-heading">Recent Shipments</h2>
          <p>Track and manage your latest freight movements</p>
        </div>
        <button className="outline-button export-button" onClick={download}>
          <Download size={16} /> Export report
        </button>
      </div>
      <div className="table-toolbar">
        <div
          className="filter-tabs"
          role="tablist"
          aria-label="Shipment status"
        >
          {["All", "In Transit", "Delayed", "Delivered"].map((item) => (
            <button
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
        <div className="table-tools">
          <label className="table-search">
            <Search size={17} />
            <input
              aria-label="Search shipments"
              placeholder="Search shipments..."
              value={localSearch}
              onChange={(e) => {
                setLocalSearch(e.target.value);
                setPage(1);
              }}
            />
          </label>
          <button
            className="filter-button"
            aria-label="Clear shipment filters"
            title="Clear filters"
            onClick={() => {
              setTab("All");
              setLocalSearch("");
              setQuery("");
              setPage(1);
            }}
          >
            <SlidersHorizontal size={17} />
          </button>
        </div>
      </div>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>
                TRACKING ID <ChevronsUpDown size={13} />
              </th>
              <th>ORIGIN → DESTINATION</th>
              <th>DRIVER & VEHICLE</th>
              <th>CARGO</th>
              <th>
                ETA <ChevronsUpDown size={13} />
              </th>
              <th>STATUS</th>
              <th>
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {visible.length ? (
              visible.map((s) => (
                <tr key={s.id}>
                  <td>
                    <button
                      className="tracking-id"
                      onClick={() => setSelectedShipment(s)}
                    >
                      {s.id}
                    </button>
                  </td>
                  <td>
                    <div className="route-cell">
                      <span>{s.fromCode}</span>
                      <ArrowRight size={14} />
                      <span>{s.toCode}</span>
                    </div>
                    <small>
                      {s.from} to {s.to}
                    </small>
                  </td>
                  <td>
                    <div className="driver-cell">
                      <span className={`avatar ${s.avatar}`}>{s.initials}</span>
                      <div>
                        <strong>{s.driver}</strong>
                        <small>{s.plate}</small>
                      </div>
                    </div>
                  </td>
                  <td>
                    <strong className="cargo-type">{s.cargo}</strong>
                    <small>{s.weight}</small>
                  </td>
                  <td>
                    <span className="eta-cell">{s.eta}</span>
                  </td>
                  <td>
                    <span className={`status-badge ${statusClass[s.status]}`}>
                      <span />
                      {s.status}
                    </span>
                  </td>
                  <td className="action-cell">
                    <button
                      className="row-action"
                      aria-label={`Actions for ${s.id}`}
                      aria-expanded={menuId === s.id}
                      onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        setMenuPosition({
                          top:
                            rect.bottom + 4 + 86 > window.innerHeight
                              ? rect.top - 86
                              : rect.bottom + 4,
                          left: Math.max(8, rect.right - 150),
                        });
                        setMenuId(menuId === s.id ? null : s.id);
                      }}
                    >
                      <Ellipsis size={19} />
                    </button>
                    {menuId === s.id && (
                      <div
                        className="row-menu"
                        style={{
                          top: menuPosition.top,
                          left: menuPosition.left,
                          right: "auto",
                        }}
                      >
                        <button
                          onClick={() => {
                            setSelectedShipment(s);
                            setMenuId(null);
                          }}
                        >
                          <FileText size={14} /> View details
                        </button>
                        <button
                          onClick={async () => {
                            await navigator.clipboard.writeText(s.id);
                            setCopied(s.id);
                            setMenuId(null);
                            setTimeout(() => setCopied(null), 2200);
                          }}
                        >
                          <Copy size={14} /> Copy tracking ID
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="empty-table">
                  <Package size={23} />
                  <strong>No shipments found</strong>
                  <span>Try another search or status filter.</span>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="table-footer">
        <span>
          {filtered.length
            ? `Showing ${(currentPage - 1) * pageSize + 1}–${Math.min(currentPage * pageSize, filtered.length)} of ${filtered.length} shipments`
            : "Showing 0 shipments"}
        </span>
        <div className="pagination">
          <button
            disabled={currentPage === 1}
            aria-label="Previous page"
            onClick={() => setPage(currentPage - 1)}
          >
            <ChevronLeft size={16} />
          </button>
          {Array.from({ length: pages }, (_, i) => (
            <button
              key={i}
              className={currentPage === i + 1 ? "active" : ""}
              onClick={() => setPage(i + 1)}
              aria-label={`Page ${i + 1}`}
            >
              {i + 1}
            </button>
          ))}
          <button
            disabled={currentPage === pages}
            aria-label="Next page"
            onClick={() => setPage(currentPage + 1)}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
      {copied && (
        <div className="toast">
          <Check size={16} /> Copied {copied}
        </div>
      )}
    </section>
  );
}
