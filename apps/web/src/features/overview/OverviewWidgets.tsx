import { useState } from "react";
import { vehicles, type Vehicle } from "./fleet-data";
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  CloudSun,
  Ellipsis,
  Package,
  Plus,
  ShieldCheck,
  Truck,
  Zap,
  AlertTriangle,
  Phone,
} from "lucide-react";

export function KpiCards() {
  return (
    <section className="kpi-grid" aria-label="Key performance indicators">
      <article className="kpi-card">
        <div className="kpi-top">
          <span className="kpi-icon blue">
            <Package size={21} />
          </span>
          <span className="kpi-trend positive">
            <ArrowUpRight size={14} /> 12.8%
          </span>
        </div>
        <p className="kpi-label">Active Shipments</p>
        <div className="kpi-value">1,284</div>
        <p className="kpi-foot">
          <span className="positive-text">+146</span> vs. last week
        </p>
      </article>
      <article className="kpi-card">
        <div className="kpi-top">
          <span className="kpi-icon green">
            <ShieldCheck size={21} />
          </span>
          <span className="kpi-trend positive">
            <ArrowUpRight size={14} /> 2.4%
          </span>
        </div>
        <p className="kpi-label">On-Time Delivery Rate</p>
        <div className="kpi-value">
          96.8<span className="unit">%</span>
        </div>
        <div className="mini-progress">
          <span style={{ width: "96.8%" }} />
        </div>
      </article>
      <article className="kpi-card">
        <div className="kpi-top">
          <span className="kpi-icon purple">
            <Truck size={21} />
          </span>
          <span className="online-pill">
            <span /> Live fleet
          </span>
        </div>
        <p className="kpi-label">Active Fleet Vehicles</p>
        <div className="kpi-value">
          142 <span className="kpi-suffix">/ 160</span>
        </div>
        <p className="kpi-foot">Vehicles currently online</p>
      </article>
      <article className="kpi-card alert-kpi">
        <div className="kpi-top">
          <span className="kpi-icon amber">
            <AlertTriangle size={21} />
          </span>
          <span className="kpi-trend alert-trend">
            <ArrowDownRight size={14} /> 8.2%
          </span>
        </div>
        <p className="kpi-label">Pending / Delayed Alerts</p>
        <div className="kpi-value">18</div>
        <p className="kpi-foot">
          <span className="warning-text">5 require attention</span> today
        </p>
      </article>
    </section>
  );
}

function MapArtwork({
  selected,
  traffic,
  weather,
}: {
  selected: string;
  traffic: boolean;
  weather: boolean;
}) {
  return (
    <svg
      className="map-art"
      viewBox="0 0 1000 510"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Stylized live route map with roads and traffic corridors"
    >
      <rect width="1000" height="510" fill="#eaf1ed" />
      <path
        d="M0 35C120 70 153 29 255 16S399 34 499 0H1000V105C925 79 845 108 732 108S552 75 469 99 270 113 176 102 51 134 0 117Z"
        fill="#e0ebe6"
      />
      <path
        d="M0 345c118-29 181-20 270 10s152 47 242 27 140-76 254-56 157 58 234 45v139H0Z"
        fill="#e1ebe4"
      />
      <path
        d="M754 0c-52 50-68 81-29 127s82 77 49 119-72 71-53 123 94 83 82 141h197V0Z"
        fill="#d5e5de"
      />
      <path
        d="M0 245c77-28 129-19 183 8s117 19 157-12 61-97 121-101 114 76 155 58 29-59 42-89"
        fill="none"
        stroke="#d0e0d5"
        strokeWidth="49"
        opacity=".62"
      />
      <g className="map-blocks" fill="#dfe6df" opacity=".86">
        <rect
          x="83"
          y="39"
          width="76"
          height="37"
          rx="5"
          transform="rotate(-13 83 39)"
        />
        <rect
          x="193"
          y="153"
          width="89"
          height="48"
          rx="5"
          transform="rotate(12 193 153)"
        />
        <rect
          x="336"
          y="28"
          width="99"
          height="59"
          rx="6"
          transform="rotate(-8 336 28)"
        />
        <rect
          x="470"
          y="253"
          width="106"
          height="46"
          rx="5"
          transform="rotate(-8 470 253)"
        />
        <rect
          x="591"
          y="381"
          width="93"
          height="60"
          rx="5"
          transform="rotate(12 591 381)"
        />
        <rect
          x="868"
          y="264"
          width="91"
          height="59"
          rx="5"
          transform="rotate(-11 868 264)"
        />
        <rect
          x="56"
          y="391"
          width="88"
          height="62"
          rx="5"
          transform="rotate(9 56 391)"
        />
      </g>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M-25 164C124 176 174 122 304 155S501 238 620 182 818 104 1030 128"
          stroke="#fff"
          strokeWidth="24"
        />
        <path
          d="M-25 164C124 176 174 122 304 155S501 238 620 182 818 104 1030 128"
          stroke="#cfd8d2"
          strokeWidth="2"
          strokeDasharray="7 13"
        />
        <path
          d="M-21 420C137 400 189 301 312 297S457 353 556 314 747 291 845 342 953 438 1034 421"
          stroke="#fff"
          strokeWidth="27"
        />
        <path
          d="M-21 420C137 400 189 301 312 297S457 353 556 314 747 291 845 342 953 438 1034 421"
          stroke="#d5ddd6"
          strokeWidth="2"
          strokeDasharray="7 13"
        />
        <path
          d="M112-30C97 121 146 233 228 288s130 88 136 232M504-20c-36 98-9 150 31 216s30 204 2 334M888-20C855 84 877 149 913 230s-11 197 17 300"
          stroke="#fff"
          strokeWidth="16"
        />
        <path
          d="M-20 79C97 96 234 72 312 48s128-11 218 25 176 4 238-33 141-31 260-3M-20 241c119-26 169 22 251 9s119-70 214-58 155 56 249 30 187-32 335-6M-20 496c104-47 214-62 315-33s149 25 249-2 238-3 304 22 149 8 190-17"
          stroke="#fff"
          strokeWidth="12"
        />
        <path
          d="M-20 79C97 96 234 72 312 48s128-11 218 25 176 4 238-33 141-31 260-3M-20 241c119-26 169 22 251 9s119-70 214-58 155 56 249 30 187-32 335-6M-20 496c104-47 214-62 315-33s149 25 249-2 238-3 304 22 149 8 190-17"
          stroke="#d6ded7"
          strokeWidth="1.5"
        />
      </g>
      <path
        d="M178 216C297 156 366 177 445 221S596 285 707 275 822 295 882 360"
        fill="none"
        stroke="#ffffff"
        strokeWidth="12"
        strokeLinecap="round"
        opacity=".94"
      />
      <path
        d="M178 216C297 156 366 177 445 221S596 285 707 275 822 295 882 360"
        fill="none"
        stroke={selected === "TRK-1186" ? "#e8a83e" : "#3877e5"}
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="1 11"
        className="route-line"
      />
      <circle
        cx="178"
        cy="216"
        r="8"
        fill="#fff"
        stroke="#3877e5"
        strokeWidth="4"
      />
      <circle
        cx="882"
        cy="360"
        r="8"
        fill="#fff"
        stroke="#3877e5"
        strokeWidth="4"
      />
      {traffic && (
        <g
          fill="none"
          stroke="#e99d5e"
          strokeWidth="7"
          strokeLinecap="round"
          opacity=".78"
        >
          <path d="M225 287C264 294 287 298 316 297" />
          <path d="M713 172c45-28 84-42 119-43" />
          <path d="M893 198c13 19 16 36 20 48" />
        </g>
      )}
      {weather && (
        <g fill="#fff" stroke="#b9d8e8" strokeWidth="2" opacity=".95">
          <circle cx="786" cy="77" r="22" />
          <circle cx="813" cy="78" r="17" />
          <circle cx="797" cy="62" r="17" />
        </g>
      )}
      <g className="map-labels">
        <text x="207" y="128">
          WEST DISTRICT
        </text>
        <text x="483" y="114">
          CENTRAL DEPOT
        </text>
        <text x="735" y="434">
          EAST TERMINAL
        </text>
        <text x="68" y="351">
          HARBOR POINT
        </text>
        <text x="867" y="172">
          NORTH PARK
        </text>
      </g>
    </svg>
  );
}

export function FleetMap({
  selected,
  setSelected,
  onContact,
}: {
  selected: Vehicle;
  setSelected: (v: Vehicle) => void;
  onContact: (v: Vehicle) => void;
}) {
  const [traffic, setTraffic] = useState(true);
  const [weather, setWeather] = useState(false);
  return (
    <section
      className="panel map-panel"
      id="fleet"
      aria-labelledby="map-heading"
    >
      <div className="panel-heading map-heading">
        <div>
          <div className="eyebrow">
            <span className="live-dot" /> LIVE OPERATIONS
          </div>
          <h2 id="map-heading">Live Fleet Tracking</h2>
          <p>Monitor your active vehicles and routes in real time</p>
        </div>
        <div className="panel-heading-actions">
          <span className="live-count">
            <span /> 142 vehicles live
          </span>
          <button
            className="subtle-button"
            onClick={() =>
              setSelected(
                vehicles[
                  (vehicles.findIndex((v) => v.id === selected.id) + 1) %
                    vehicles.length
                ],
              )
            }
          >
            Next vehicle <ArrowRight size={15} />
          </button>
        </div>
      </div>
      <div className="map-stage">
        <MapArtwork
          selected={selected.id}
          traffic={traffic}
          weather={weather}
        />
        <div className="map-top-left">
          <span className="map-live">
            <span /> Live map
          </span>
          <span className="map-update">Updated just now</span>
        </div>
        <div className="map-controls" aria-label="Map overlays">
          <button
            className={traffic ? "on" : ""}
            onClick={() => setTraffic(!traffic)}
            aria-pressed={traffic}
          >
            <Activity size={15} /> Traffic
          </button>
          <button
            className={weather ? "on" : ""}
            onClick={() => setWeather(!weather)}
            aria-pressed={weather}
          >
            <CloudSun size={16} /> Weather
          </button>
        </div>
        {vehicles.map((v) => (
          <button
            key={v.id}
            className={`vehicle-pin ${v.id === selected.id ? "selected" : ""} ${v.status === "Delayed" ? "delayed" : ""}`}
            style={{ left: `${v.x}%`, top: `${v.y}%` }}
            onClick={() => setSelected(v)}
            aria-label={`Select ${v.id}, ${v.driver}, ${v.status}`}
            aria-pressed={v.id === selected.id}
          >
            <Truck size={16} strokeWidth={2.4} />
          </button>
        ))}
        <div className="map-detail" aria-live="polite">
          <div className="detail-top">
            <span className="truck-icon">
              <Truck size={19} />
            </span>
            <div>
              <strong>{selected.id}</strong>
              <small>
                {selected.name} · {selected.plate}
              </small>
            </div>
            <span
              className={`detail-status ${selected.status === "Delayed" ? "late" : ""}`}
            >
              {selected.status}
            </span>
          </div>
          <div className="detail-route">
            <div>
              <span className="route-dot origin" />
              <span>{selected.from}</span>
            </div>
            <span className="route-connector" />
            <div>
              <span className="route-dot destination" />
              <span>{selected.to}</span>
            </div>
          </div>
          <div className="detail-meta">
            <div>
              <small>DRIVER</small>
              <strong>{selected.driver}</strong>
            </div>
            <div>
              <small>ETA</small>
              <strong>{selected.eta}</strong>
            </div>
            <div>
              <small>LOAD</small>
              <strong>{selected.load}%</strong>
            </div>
          </div>
          <button
            className="contact-button"
            onClick={() => onContact(selected)}
          >
            <Phone size={14} /> Contact driver
          </button>
        </div>
        <div className="map-zoom">
          <button
            aria-label="Zoom in"
            onClick={(e) => {
              const stage = e.currentTarget.closest(".map-stage");
              stage?.classList.add("zoomed");
            }}
          >
            <Plus size={17} />
          </button>
          <button
            aria-label="Zoom out"
            onClick={(e) => {
              const stage = e.currentTarget.closest(".map-stage");
              stage?.classList.remove("zoomed");
            }}
          >
            <span>−</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export function FleetStatus() {
  const fleet = [
    { name: "In Transit", count: 86, color: "legend-blue" },
    { name: "Loading / Unloading", count: 31, color: "legend-teal" },
    { name: "Available", count: 17, color: "legend-amber" },
    { name: "In Maintenance", count: 8, color: "legend-slate" },
  ];
  return (
    <section className="panel status-panel" aria-labelledby="status-heading">
      <div className="panel-heading status-heading">
        <div>
          <h2 id="status-heading">Fleet Status</h2>
          <p>Vehicle distribution overview</p>
        </div>
        <button
          className="icon-button small"
          aria-label="Fleet status details"
          title="142 vehicles online"
        >
          <Ellipsis size={20} />
        </button>
      </div>
      <div className="donut-wrap">
        <div
          className="donut"
          role="img"
          aria-label="142 total active vehicles: 86 in transit, 31 loading, 17 available, 8 in maintenance"
        >
          <div>
            <strong>142</strong>
            <span>Total active</span>
          </div>
        </div>
      </div>
      <div className="legend-list">
        {fleet.map((item) => (
          <div className="legend-item" key={item.name}>
            <span className={`legend-dot ${item.color}`} />
            <span>{item.name}</span>
            <strong>{item.count}</strong>
          </div>
        ))}
      </div>
      <div className="utilization">
        <div className="utilization-title">
          <span>Average cargo utilization</span>
          <strong>78.4%</strong>
        </div>
        <div className="utilization-track">
          <span />
        </div>
        <div className="utilization-note">
          <Zap size={13} /> 4.2% above last month
        </div>
      </div>
    </section>
  );
}
