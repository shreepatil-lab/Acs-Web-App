import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Building2,
  CircleDollarSign,
  ClipboardList,
  FileClock,
  FileText,
  Fuel,
  MapPinned,
  Package,
  ReceiptText,
  Route,
  Truck,
  UserRound,
  UsersRound,
} from "lucide-react";

export type ModuleRow = Record<string, string>;
export type ModuleField = {
  key: string;
  label: string;
  type?: "text" | "number" | "date" | "select" | "file";
  options?: string[];
  required?: boolean;
};
export type ModuleConfig = {
  title: string;
  shortTitle: string;
  category: string;
  description: string;
  singular: string;
  icon: LucideIcon;
  accent: string;
  idKey: string;
  columns: {
    key: string;
    label: string;
    kind?: "status" | "money" | "strong" | "mono";
  }[];
  fields: ModuleField[];
  metrics: { label: string; value: string; note: string }[];
  insight: {
    title: string;
    description: string;
    value: string;
    unit: string;
    labels: string[];
    values: number[];
  };
  focus: { title: string; detail: string; tone: "blue" | "amber" | "green" }[];
  rows: ModuleRow[];
};

export const moduleGroups = [
  {
    label: "FOUNDATION",
    items: ["Company Management", "Customer Management", "Location Management"],
  },
  {
    label: "FLEET & PEOPLE",
    items: ["Vehicle / Truck Management", "Driver Management"],
  },
  {
    label: "OPERATIONS",
    items: [
      "Order / Shipment Management",
      "Trip Management",
      "Trip Expense Management",
    ],
  },
  {
    label: "FINANCE & COMPLIANCE",
    items: [
      "Fuel Tax Master",
      "Fuel Consumption",
      "Receipt / Document Management",
      "Invoice Management",
      "Audit & Activity Logs",
    ],
  },
];

export const modules: Record<string, ModuleConfig> = {
  "Company Management": {
    title: "Company Management",
    shortTitle: "Companies",
    category: "FOUNDATION",
    singular: "company",
    icon: Building2,
    accent: "blue",
    description:
      "Manage operating entities, branches, and company profiles across the network.",
    idKey: "code",
    columns: [
      { key: "code", label: "COMPANY ID", kind: "mono" },
      { key: "company", label: "COMPANY", kind: "strong" },
      { key: "type", label: "TYPE" },
      { key: "base", label: "HEADQUARTERS" },
      { key: "contact", label: "PRIMARY CONTACT" },
      { key: "status", label: "STATUS", kind: "status" },
    ],
    fields: [
      { key: "company", label: "Company name", required: true },
      {
        key: "type",
        label: "Entity type",
        type: "select",
        options: ["Carrier", "Broker", "Warehouse", "Subsidiary"],
      },
      { key: "base", label: "Headquarters", required: true },
      { key: "contact", label: "Primary contact", required: true },
    ],
    metrics: [
      {
        label: "Active companies",
        value: "08",
        note: "Across 5 operating regions",
      },
      { label: "Operating branches", value: "24", note: "+3 this quarter" },
      {
        label: "Verified profiles",
        value: "100%",
        note: "All records current",
      },
    ],
    insight: {
      title: "Network footprint",
      description: "Operating entities by region",
      value: "24",
      unit: "branches",
      labels: ["West", "Central", "South", "East", "North"],
      values: [66, 45, 80, 57, 36],
    },
    focus: [
      {
        title: "Quarterly branch review",
        detail: "3 new branch records to verify",
        tone: "blue",
      },
      {
        title: "Compliance up to date",
        detail: "All 8 company profiles verified",
        tone: "green",
      },
    ],
    rows: [
      {
        code: "CO-001",
        company: "Northstar Logistics Inc.",
        type: "Carrier",
        base: "Los Angeles, CA",
        contact: "Alex Carter",
        status: "Active",
      },
      {
        code: "CO-002",
        company: "Northstar Freight East",
        type: "Subsidiary",
        base: "Atlanta, GA",
        contact: "Maya Shah",
        status: "Active",
      },
      {
        code: "CO-003",
        company: "Blue Harbor Transport",
        type: "Carrier",
        base: "Seattle, WA",
        contact: "Ryan Walker",
        status: "Active",
      },
      {
        code: "CO-004",
        company: "Meridian Cargo Partners",
        type: "Broker",
        base: "Dallas, TX",
        contact: "Priya Nair",
        status: "Review",
      },
      {
        code: "CO-005",
        company: "Pacific Gate Warehousing",
        type: "Warehouse",
        base: "Oakland, CA",
        contact: "Evan Brooks",
        status: "Active",
      },
    ],
  },
  "Customer Management": {
    title: "Customer Management",
    shortTitle: "Customers",
    category: "FOUNDATION",
    singular: "customer",
    icon: UsersRound,
    accent: "violet",
    description:
      "Keep customer accounts, service levels, and shipping relationships organized.",
    idKey: "account",
    columns: [
      { key: "account", label: "ACCOUNT ID", kind: "mono" },
      { key: "customer", label: "CUSTOMER", kind: "strong" },
      { key: "segment", label: "SEGMENT" },
      { key: "orders", label: "OPEN ORDERS" },
      { key: "contact", label: "ACCOUNT OWNER" },
      { key: "status", label: "STATUS", kind: "status" },
    ],
    fields: [
      { key: "customer", label: "Customer name", required: true },
      {
        key: "segment",
        label: "Segment",
        type: "select",
        options: ["Enterprise", "Mid-market", "SMB"],
      },
      { key: "contact", label: "Account owner", required: true },
      { key: "orders", label: "Open orders", type: "number" },
    ],
    metrics: [
      { label: "Active customers", value: "248", note: "+18 this month" },
      { label: "Enterprise accounts", value: "62", note: "25% of portfolio" },
      {
        label: "Open customer orders",
        value: "342",
        note: "Across all accounts",
      },
    ],
    insight: {
      title: "Customer growth",
      description: "New active accounts over six months",
      value: "+18",
      unit: "this month",
      labels: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      values: [30, 47, 39, 63, 55, 82],
    },
    focus: [
      {
        title: "New onboarding",
        detail: "6 accounts awaiting service setup",
        tone: "amber",
      },
      {
        title: "Enterprise retention",
        detail: "98.6% renewal rate",
        tone: "green",
      },
    ],
    rows: [
      {
        account: "CUS-1024",
        customer: "Atlas Retail Group",
        segment: "Enterprise",
        orders: "46",
        contact: "Maya Shah",
        status: "Active",
      },
      {
        account: "CUS-1018",
        customer: "Summit Electronics",
        segment: "Enterprise",
        orders: "31",
        contact: "Olivia Grant",
        status: "Active",
      },
      {
        account: "CUS-1009",
        customer: "Harvest Fresh Foods",
        segment: "Mid-market",
        orders: "18",
        contact: "Ryan Walker",
        status: "Active",
      },
      {
        account: "CUS-0997",
        customer: "Nova Medical Supply",
        segment: "Enterprise",
        orders: "25",
        contact: "Maya Shah",
        status: "Onboarding",
      },
      {
        account: "CUS-0986",
        customer: "Cedar Home Goods",
        segment: "SMB",
        orders: "8",
        contact: "Evan Brooks",
        status: "Active",
      },
      {
        account: "CUS-0964",
        customer: "Kinetic Auto Parts",
        segment: "Mid-market",
        orders: "12",
        contact: "Olivia Grant",
        status: "On Hold",
      },
    ],
  },
  "Location Management": {
    title: "Location Management",
    shortTitle: "Locations",
    category: "FOUNDATION",
    singular: "location",
    icon: MapPinned,
    accent: "teal",
    description:
      "Maintain terminals, warehouses, customer sites, and route locations.",
    idKey: "code",
    columns: [
      { key: "code", label: "LOCATION ID", kind: "mono" },
      { key: "location", label: "LOCATION", kind: "strong" },
      { key: "type", label: "TYPE" },
      { key: "city", label: "CITY / STATE" },
      { key: "zone", label: "SERVICE ZONE" },
      { key: "status", label: "STATUS", kind: "status" },
    ],
    fields: [
      { key: "location", label: "Location name", required: true },
      {
        key: "type",
        label: "Location type",
        type: "select",
        options: ["Terminal", "Warehouse", "Customer site", "Fuel stop"],
      },
      { key: "city", label: "City / State", required: true },
      { key: "zone", label: "Service zone", required: true },
    ],
    metrics: [
      { label: "Managed locations", value: "86", note: "Across 24 cities" },
      { label: "Active terminals", value: "18", note: "Nationwide" },
      { label: "Warehouse capacity", value: "82%", note: "Network average" },
    ],
    insight: {
      title: "Location coverage",
      description: "Site concentration by zone",
      value: "5",
      unit: "service zones",
      labels: ["West", "South", "Central", "Northeast", "Northwest"],
      values: [84, 70, 62, 55, 43],
    },
    focus: [
      {
        title: "New dock opening",
        detail: "Phoenix cross-dock goes live Friday",
        tone: "blue",
      },
      {
        title: "Capacity watch",
        detail: "Dallas DC at 91% occupancy",
        tone: "amber",
      },
    ],
    rows: [
      {
        code: "LOC-LAX-01",
        location: "Los Angeles Main Hub",
        type: "Terminal",
        city: "Los Angeles, CA",
        zone: "West",
        status: "Active",
      },
      {
        code: "LOC-PHX-02",
        location: "Phoenix Cross-Dock",
        type: "Warehouse",
        city: "Phoenix, AZ",
        zone: "West",
        status: "Opening",
      },
      {
        code: "LOC-DFW-01",
        location: "Dallas Distribution Center",
        type: "Warehouse",
        city: "Dallas, TX",
        zone: "South",
        status: "Active",
      },
      {
        code: "LOC-ORD-03",
        location: "Chicago Freight Terminal",
        type: "Terminal",
        city: "Chicago, IL",
        zone: "Central",
        status: "Active",
      },
      {
        code: "LOC-SEA-02",
        location: "Seattle Port Facility",
        type: "Terminal",
        city: "Seattle, WA",
        zone: "Northwest",
        status: "Maintenance",
      },
    ],
  },
  "Vehicle / Truck Management": {
    title: "Vehicle / Truck Management",
    shortTitle: "Vehicles & Trucks",
    category: "FLEET & PEOPLE",
    singular: "vehicle",
    icon: Truck,
    accent: "blue",
    description:
      "Track fleet availability, assignments, service schedules, and capacity.",
    idKey: "unit",
    columns: [
      { key: "unit", label: "UNIT ID", kind: "mono" },
      { key: "vehicle", label: "VEHICLE", kind: "strong" },
      { key: "plate", label: "LICENSE PLATE", kind: "mono" },
      { key: "capacity", label: "CAPACITY" },
      { key: "driver", label: "ASSIGNED DRIVER" },
      { key: "status", label: "STATUS", kind: "status" },
    ],
    fields: [
      { key: "vehicle", label: "Vehicle model", required: true },
      { key: "plate", label: "License plate", required: true },
      { key: "capacity", label: "Capacity", required: true },
      { key: "driver", label: "Assigned driver" },
    ],
    metrics: [
      { label: "Total fleet", value: "160", note: "Trucks & trailers" },
      { label: "Available now", value: "17", note: "Ready for dispatch" },
      { label: "In maintenance", value: "08", note: "5 planned, 3 unplanned" },
    ],
    insight: {
      title: "Fleet availability",
      description: "Vehicles by operating status",
      value: "88.8%",
      unit: "utilization",
      labels: ["In transit", "Loading", "Available", "Service"],
      values: [86, 55, 28, 14],
    },
    focus: [
      {
        title: "Service due",
        detail: "3 trucks need inspection this week",
        tone: "amber",
      },
      {
        title: "High availability",
        detail: "142 vehicles online",
        tone: "green",
      },
    ],
    rows: [
      {
        unit: "TRK-2048",
        vehicle: "Volvo VNL 860",
        plate: "CA 8XJ-291",
        capacity: "22,000 kg",
        driver: "Marcus Chen",
        status: "In Transit",
      },
      {
        unit: "TRK-1186",
        vehicle: "Freightliner Cascadia",
        plate: "TX 7KP-104",
        capacity: "21,500 kg",
        driver: "Sarah Mitchell",
        status: "In Transit",
      },
      {
        unit: "TRK-3091",
        vehicle: "Kenworth T680",
        plate: "IL 4MV-837",
        capacity: "20,000 kg",
        driver: "Daniel Rivera",
        status: "Available",
      },
      {
        unit: "TRK-0814",
        vehicle: "Peterbilt 579",
        plate: "WA 9TR-622",
        capacity: "18,000 kg",
        driver: "Olivia Parker",
        status: "Loading",
      },
      {
        unit: "TRK-1772",
        vehicle: "Mack Anthem",
        plate: "CO 2BH-774",
        capacity: "24,000 kg",
        driver: "Ava Thompson",
        status: "Maintenance",
      },
      {
        unit: "TRK-2460",
        vehicle: "International LT",
        plate: "FL 6RQ-251",
        capacity: "19,500 kg",
        driver: "Noah Bennett",
        status: "Available",
      },
    ],
  },
  "Driver Management": {
    title: "Driver Management",
    shortTitle: "Drivers",
    category: "FLEET & PEOPLE",
    singular: "driver",
    icon: UserRound,
    accent: "violet",
    description:
      "Coordinate driver assignments, availability, credentials, and hours.",
    idKey: "id",
    columns: [
      { key: "id", label: "DRIVER ID", kind: "mono" },
      { key: "driver", label: "DRIVER", kind: "strong" },
      { key: "license", label: "CDL CLASS" },
      { key: "vehicle", label: "ASSIGNED VEHICLE", kind: "mono" },
      { key: "hours", label: "HOURS THIS WEEK" },
      { key: "status", label: "STATUS", kind: "status" },
    ],
    fields: [
      { key: "driver", label: "Driver name", required: true },
      {
        key: "license",
        label: "CDL class",
        type: "select",
        options: ["Class A", "Class B", "Class C"],
      },
      { key: "vehicle", label: "Assigned vehicle" },
      { key: "hours", label: "Hours this week", type: "number" },
    ],
    metrics: [
      { label: "Active drivers", value: "186", note: "Across all regions" },
      { label: "On assignment", value: "142", note: "76% of drivers" },
      { label: "Credentials due", value: "05", note: "Next 30 days" },
    ],
    insight: {
      title: "Driver availability",
      description: "Weekly assignment trend",
      value: "142",
      unit: "on assignment",
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      values: [72, 79, 88, 85, 92, 48, 36],
    },
    focus: [
      {
        title: "License renewals",
        detail: "5 credentials expire within 30 days",
        tone: "amber",
      },
      {
        title: "Hours of service",
        detail: "No active violations",
        tone: "green",
      },
    ],
    rows: [
      {
        id: "DRV-0042",
        driver: "Marcus Chen",
        license: "Class A",
        vehicle: "TRK-2048",
        hours: "38.5 h",
        status: "On Duty",
      },
      {
        id: "DRV-0068",
        driver: "Sarah Mitchell",
        license: "Class A",
        vehicle: "TRK-1186",
        hours: "41.0 h",
        status: "On Duty",
      },
      {
        id: "DRV-0071",
        driver: "Daniel Rivera",
        license: "Class A",
        vehicle: "TRK-3091",
        hours: "35.8 h",
        status: "Available",
      },
      {
        id: "DRV-0093",
        driver: "Olivia Parker",
        license: "Class A",
        vehicle: "TRK-0814",
        hours: "32.2 h",
        status: "On Duty",
      },
      {
        id: "DRV-0114",
        driver: "Ava Thompson",
        license: "Class A",
        vehicle: "TRK-1772",
        hours: "26.4 h",
        status: "Off Duty",
      },
      {
        id: "DRV-0148",
        driver: "Noah Bennett",
        license: "Class B",
        vehicle: "TRK-2460",
        hours: "29.5 h",
        status: "Available",
      },
    ],
  },
  "Order / Shipment Management": {
    title: "Order / Shipment Management",
    shortTitle: "Orders & Shipments",
    category: "OPERATIONS",
    singular: "shipment",
    icon: Package,
    accent: "blue",
    description:
      "Manage bookings, assign freight, and monitor delivery progress.",
    idKey: "tracking",
    columns: [
      { key: "tracking", label: "TRACKING ID", kind: "mono" },
      { key: "route", label: "ORIGIN → DESTINATION", kind: "strong" },
      { key: "customer", label: "CUSTOMER" },
      { key: "cargo", label: "CARGO / WEIGHT" },
      { key: "eta", label: "ETA" },
      { key: "status", label: "STATUS", kind: "status" },
    ],
    fields: [
      { key: "customer", label: "Customer", required: true },
      { key: "route", label: "Route (origin → destination)", required: true },
      { key: "cargo", label: "Cargo / weight", required: true },
      { key: "eta", label: "Estimated arrival", required: true },
    ],
    metrics: [
      {
        label: "Active shipments",
        value: "1,284",
        note: "+12.8% vs. last week",
      },
      { label: "On-time delivery", value: "96.8%", note: "+2.4% improvement" },
      { label: "Delayed orders", value: "18", note: "5 need attention" },
    ],
    insight: {
      title: "Shipment throughput",
      description: "Dispatch volume this week",
      value: "1,284",
      unit: "active shipments",
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      values: [62, 81, 74, 95, 86, 51, 35],
    },
    focus: [
      {
        title: "Delayed freight",
        detail: "5 shipments require dispatch action",
        tone: "amber",
      },
      {
        title: "Delivery performance",
        detail: "96.8% arriving on time",
        tone: "green",
      },
    ],
    rows: [
      {
        tracking: "NS-839204",
        route: "Los Angeles → Phoenix",
        customer: "Atlas Retail Group",
        cargo: "Electronics · 8,400 kg",
        eta: "Today, 12:40 PM",
        status: "In Transit",
      },
      {
        tracking: "NS-839198",
        route: "Dallas → Houston",
        customer: "Summit Electronics",
        cargo: "Palletized · 12,200 kg",
        eta: "Today, 2:15 PM",
        status: "Delayed",
      },
      {
        tracking: "NS-839187",
        route: "Chicago → Detroit",
        customer: "Kinetic Auto Parts",
        cargo: "Auto parts · 9,750 kg",
        eta: "Today, 3:30 PM",
        status: "In Transit",
      },
      {
        tracking: "NS-839165",
        route: "Seattle → Portland",
        customer: "Harvest Fresh Foods",
        cargo: "Produce · 6,800 kg",
        eta: "Today, 5:10 PM",
        status: "Loading",
      },
      {
        tracking: "NS-839142",
        route: "Atlanta → Nashville",
        customer: "Cedar Home Goods",
        cargo: "Textiles · 10,500 kg",
        eta: "Yesterday, 4:22 PM",
        status: "Delivered",
      },
      {
        tracking: "NS-839136",
        route: "Denver → Salt Lake City",
        customer: "Nova Medical Supply",
        cargo: "Medical · 4,600 kg",
        eta: "Tomorrow, 9:45 AM",
        status: "In Transit",
      },
    ],
  },
  "Trip Management": {
    title: "Trip Management",
    shortTitle: "Trips",
    category: "OPERATIONS",
    singular: "trip",
    icon: Route,
    accent: "teal",
    description:
      "Plan dispatches and follow each trip from departure to proof of delivery.",
    idKey: "trip",
    columns: [
      { key: "trip", label: "TRIP ID", kind: "mono" },
      { key: "route", label: "ROUTE", kind: "strong" },
      { key: "vehicle", label: "VEHICLE", kind: "mono" },
      { key: "driver", label: "DRIVER" },
      { key: "departure", label: "DEPARTURE" },
      { key: "status", label: "STATUS", kind: "status" },
    ],
    fields: [
      { key: "route", label: "Route", required: true },
      { key: "vehicle", label: "Vehicle ID", required: true },
      { key: "driver", label: "Driver", required: true },
      { key: "departure", label: "Departure", required: true },
    ],
    metrics: [
      {
        label: "Trips in progress",
        value: "86",
        note: "Across 42 active lanes",
      },
      { label: "Scheduled today", value: "124", note: "38 yet to depart" },
      { label: "Completed today", value: "72", note: "95.8% on schedule" },
    ],
    insight: {
      title: "Trip progress",
      description: "Departures completed by hour",
      value: "72",
      unit: "completed today",
      labels: ["06", "08", "10", "12", "14", "16", "18"],
      values: [22, 45, 66, 74, 88, 70, 52],
    },
    focus: [
      {
        title: "Dispatch queue",
        detail: "38 trips waiting for departure",
        tone: "blue",
      },
      {
        title: "Route exception",
        detail: "2 trips need ETA review",
        tone: "amber",
      },
    ],
    rows: [
      {
        trip: "TRP-50281",
        route: "Los Angeles → Phoenix",
        vehicle: "TRK-2048",
        driver: "Marcus Chen",
        departure: "Today, 6:20 AM",
        status: "In Transit",
      },
      {
        trip: "TRP-50276",
        route: "Dallas → Houston",
        vehicle: "TRK-1186",
        driver: "Sarah Mitchell",
        departure: "Today, 7:05 AM",
        status: "Delayed",
      },
      {
        trip: "TRP-50264",
        route: "Chicago → Detroit",
        vehicle: "TRK-3091",
        driver: "Daniel Rivera",
        departure: "Today, 8:15 AM",
        status: "In Transit",
      },
      {
        trip: "TRP-50253",
        route: "Seattle → Portland",
        vehicle: "TRK-0814",
        driver: "Olivia Parker",
        departure: "Today, 11:30 AM",
        status: "Scheduled",
      },
      {
        trip: "TRP-50231",
        route: "Atlanta → Nashville",
        vehicle: "TRK-1420",
        driver: "James Wilson",
        departure: "Yesterday, 5:40 AM",
        status: "Completed",
      },
    ],
  },
  "Trip Expense Management": {
    title: "Trip Expense Management",
    shortTitle: "Trip Expenses",
    category: "OPERATIONS",
    singular: "expense",
    icon: CircleDollarSign,
    accent: "amber",
    description:
      "Review tolls, parking, repairs, and driver expense claims per trip.",
    idKey: "expense",
    columns: [
      { key: "expense", label: "EXPENSE ID", kind: "mono" },
      { key: "trip", label: "TRIP", kind: "mono" },
      { key: "category", label: "CATEGORY", kind: "strong" },
      { key: "amount", label: "AMOUNT", kind: "money" },
      { key: "submitted", label: "SUBMITTED BY" },
      { key: "status", label: "STATUS", kind: "status" },
    ],
    fields: [
      { key: "trip", label: "Trip ID", required: true },
      {
        key: "category",
        label: "Category",
        type: "select",
        options: ["Toll", "Parking", "Repair", "Lodging", "Other"],
      },
      { key: "amount", label: "Amount", type: "number", required: true },
      { key: "submitted", label: "Submitted by", required: true },
    ],
    metrics: [
      { label: "Expense total", value: "$48,620", note: "This month" },
      { label: "Pending approval", value: "16", note: "$6,840 to review" },
      { label: "Avg. cost / trip", value: "$138", note: "2.1% below target" },
    ],
    insight: {
      title: "Expense distribution",
      description: "Trip spend by category",
      value: "$48.6k",
      unit: "monthly spend",
      labels: ["Tolls", "Parking", "Repairs", "Lodging", "Other"],
      values: [80, 42, 63, 35, 21],
    },
    focus: [
      {
        title: "Approval queue",
        detail: "16 claims pending review",
        tone: "amber",
      },
      {
        title: "Cost control",
        detail: "Average trip cost below target",
        tone: "green",
      },
    ],
    rows: [
      {
        expense: "EXP-9042",
        trip: "TRP-50281",
        category: "Toll",
        amount: "$38.50",
        submitted: "Marcus Chen",
        status: "Approved",
      },
      {
        expense: "EXP-9040",
        trip: "TRP-50276",
        category: "Parking",
        amount: "$24.00",
        submitted: "Sarah Mitchell",
        status: "Pending",
      },
      {
        expense: "EXP-9033",
        trip: "TRP-50264",
        category: "Repair",
        amount: "$426.80",
        submitted: "Daniel Rivera",
        status: "Review",
      },
      {
        expense: "EXP-9028",
        trip: "TRP-50253",
        category: "Toll",
        amount: "$52.75",
        submitted: "Olivia Parker",
        status: "Approved",
      },
      {
        expense: "EXP-9017",
        trip: "TRP-50231",
        category: "Lodging",
        amount: "$129.00",
        submitted: "James Wilson",
        status: "Reimbursed",
      },
    ],
  },
  "Fuel Tax Master": {
    title: "Fuel Tax Master",
    shortTitle: "Fuel Tax Master",
    category: "FINANCE & COMPLIANCE",
    singular: "tax rule",
    icon: ClipboardList,
    accent: "violet",
    description:
      "Maintain illustrative jurisdiction tax references and effective rates for reporting.",
    idKey: "code",
    columns: [
      { key: "code", label: "JURISDICTION", kind: "mono" },
      { key: "jurisdiction", label: "STATE", kind: "strong" },
      { key: "rate", label: "DIESEL TAX RATE" },
      { key: "effective", label: "EFFECTIVE DATE" },
      { key: "updated", label: "LAST REVIEWED" },
      { key: "status", label: "STATUS", kind: "status" },
    ],
    fields: [
      { key: "code", label: "Jurisdiction code", required: true },
      { key: "jurisdiction", label: "Jurisdiction", required: true },
      { key: "rate", label: "Tax rate (per gallon)", required: true },
      {
        key: "effective",
        label: "Effective date",
        type: "date",
        required: true,
      },
      { key: "updated", label: "Reviewed by", required: true },
    ],
    metrics: [
      { label: "Jurisdictions", value: "48", note: "Contiguous states" },
      { label: "Rates to review", value: "03", note: "Upcoming changes" },
      { label: "Current coverage", value: "100%", note: "All routes covered" },
    ],
    insight: {
      title: "Tax reference coverage",
      description: "Jurisdictions by operational region",
      value: "48",
      unit: "active rules",
      labels: ["West", "Central", "South", "East"],
      values: [82, 75, 91, 88],
    },
    focus: [
      {
        title: "Rate review",
        detail: "3 jurisdiction updates due next month",
        tone: "amber",
      },
      {
        title: "Master data health",
        detail: "48 active jurisdiction records",
        tone: "green",
      },
    ],
    rows: [
      {
        code: "CA",
        jurisdiction: "California",
        rate: "$0.920 / gal",
        effective: "Jul 1, 2026",
        updated: "Dec 18, 2026",
        status: "Current",
      },
      {
        code: "TX",
        jurisdiction: "Texas",
        rate: "$0.200 / gal",
        effective: "Jan 1, 2026",
        updated: "Dec 16, 2026",
        status: "Current",
      },
      {
        code: "AZ",
        jurisdiction: "Arizona",
        rate: "$0.260 / gal",
        effective: "Jan 1, 2026",
        updated: "Dec 12, 2026",
        status: "Review",
      },
      {
        code: "IL",
        jurisdiction: "Illinois",
        rate: "$0.558 / gal",
        effective: "Jul 1, 2026",
        updated: "Dec 10, 2026",
        status: "Current",
      },
      {
        code: "WA",
        jurisdiction: "Washington",
        rate: "$0.554 / gal",
        effective: "Jul 1, 2026",
        updated: "Dec 08, 2026",
        status: "Review",
      },
    ],
  },
  "Fuel Consumption": {
    title: "Fuel Consumption",
    shortTitle: "Fuel Consumption",
    category: "FINANCE & COMPLIANCE",
    singular: "fuel entry",
    icon: Fuel,
    accent: "teal",
    description: "Monitor fuel purchases, usage trends, and fleet efficiency.",
    idKey: "entry",
    columns: [
      { key: "entry", label: "FUEL ENTRY", kind: "mono" },
      { key: "vehicle", label: "VEHICLE", kind: "mono" },
      { key: "trip", label: "TRIP", kind: "mono" },
      { key: "gallons", label: "GALLONS" },
      { key: "efficiency", label: "EFFICIENCY" },
      { key: "status", label: "STATUS", kind: "status" },
    ],
    fields: [
      { key: "vehicle", label: "Vehicle ID", required: true },
      { key: "trip", label: "Trip ID", required: true },
      { key: "gallons", label: "Gallons", type: "number", required: true },
      { key: "efficiency", label: "Miles per gallon", type: "number" },
    ],
    metrics: [
      { label: "Fuel used", value: "42,840", note: "Gallons this month" },
      { label: "Fleet efficiency", value: "6.8", note: "Average MPG" },
      { label: "Spend variance", value: "−3.2%", note: "Vs. previous month" },
    ],
    insight: {
      title: "Fuel consumption",
      description: "Gallons used over the last seven days",
      value: "6.8",
      unit: "fleet MPG",
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      values: [71, 82, 77, 92, 85, 59, 46],
    },
    focus: [
      {
        title: "Efficiency watch",
        detail: "2 vehicles below 5.5 MPG",
        tone: "amber",
      },
      {
        title: "Spend improvement",
        detail: "Fuel cost down 3.2%",
        tone: "green",
      },
    ],
    rows: [
      {
        entry: "FUE-7108",
        vehicle: "TRK-2048",
        trip: "TRP-50281",
        gallons: "68.4 gal",
        efficiency: "7.1 MPG",
        status: "Verified",
      },
      {
        entry: "FUE-7105",
        vehicle: "TRK-1186",
        trip: "TRP-50276",
        gallons: "74.2 gal",
        efficiency: "6.5 MPG",
        status: "Verified",
      },
      {
        entry: "FUE-7097",
        vehicle: "TRK-3091",
        trip: "TRP-50264",
        gallons: "59.8 gal",
        efficiency: "7.3 MPG",
        status: "Pending",
      },
      {
        entry: "FUE-7092",
        vehicle: "TRK-0814",
        trip: "TRP-50253",
        gallons: "62.1 gal",
        efficiency: "6.9 MPG",
        status: "Verified",
      },
      {
        entry: "FUE-7086",
        vehicle: "TRK-1772",
        trip: "TRP-50231",
        gallons: "84.6 gal",
        efficiency: "5.2 MPG",
        status: "Review",
      },
    ],
  },
  "Receipt / Document Management": {
    title: "Receipt / Document Management",
    shortTitle: "Receipts & Documents",
    category: "FINANCE & COMPLIANCE",
    singular: "document",
    icon: ReceiptText,
    accent: "amber",
    description:
      "Centralize proof of delivery, receipts, bills of lading, and permits.",
    idKey: "document",
    columns: [
      { key: "document", label: "DOCUMENT ID", kind: "mono" },
      { key: "type", label: "DOCUMENT TYPE", kind: "strong" },
      { key: "related", label: "RELATED RECORD", kind: "mono" },
      { key: "uploaded", label: "UPLOADED BY" },
      { key: "date", label: "UPLOADED" },
      { key: "status", label: "STATUS", kind: "status" },
    ],
    fields: [
      {
        key: "type",
        label: "Document type",
        type: "select",
        options: [
          "Proof of delivery",
          "Fuel receipt",
          "Bill of lading",
          "Permit",
          "Other",
        ],
      },
      { key: "related", label: "Related record ID", required: true },
      { key: "uploaded", label: "Uploaded by", required: true },
      { key: "file", label: "Select file (demo metadata only)", type: "file" },
    ],
    metrics: [
      { label: "Stored documents", value: "8,462", note: "+312 this month" },
      { label: "Pending review", value: "28", note: "Across 4 document types" },
      { label: "POD completion", value: "98.2%", note: "Within 24 hours" },
    ],
    insight: {
      title: "Document completion",
      description: "Files received by document type",
      value: "98.2%",
      unit: "POD coverage",
      labels: ["POD", "Receipts", "BOL", "Permits"],
      values: [98, 91, 86, 95],
    },
    focus: [
      {
        title: "Missing paperwork",
        detail: "12 trips missing proof of delivery",
        tone: "amber",
      },
      {
        title: "Document quality",
        detail: "98.2% POD completion",
        tone: "green",
      },
    ],
    rows: [
      {
        document: "DOC-48192",
        type: "Proof of delivery",
        related: "TRP-50231",
        uploaded: "James Wilson",
        date: "Dec 24, 9:42 AM",
        status: "Verified",
      },
      {
        document: "DOC-48187",
        type: "Fuel receipt",
        related: "FUE-7108",
        uploaded: "Marcus Chen",
        date: "Dec 24, 8:16 AM",
        status: "Pending",
      },
      {
        document: "DOC-48172",
        type: "Bill of lading",
        related: "NS-839204",
        uploaded: "Alex Carter",
        date: "Dec 23, 4:20 PM",
        status: "Verified",
      },
      {
        document: "DOC-48164",
        type: "Vehicle permit",
        related: "TRK-2048",
        uploaded: "Maya Shah",
        date: "Dec 23, 2:10 PM",
        status: "Review",
      },
      {
        document: "DOC-48151",
        type: "Proof of delivery",
        related: "TRP-50194",
        uploaded: "Olivia Parker",
        date: "Dec 22, 5:33 PM",
        status: "Verified",
      },
    ],
  },
  "Invoice Management": {
    title: "Invoice Management",
    shortTitle: "Invoices",
    category: "FINANCE & COMPLIANCE",
    singular: "invoice",
    icon: FileText,
    accent: "blue",
    description:
      "Create customer invoices and track collection status for every move.",
    idKey: "invoice",
    columns: [
      { key: "invoice", label: "INVOICE NO.", kind: "mono" },
      { key: "customer", label: "CUSTOMER", kind: "strong" },
      { key: "shipment", label: "SHIPMENT", kind: "mono" },
      { key: "amount", label: "AMOUNT", kind: "money" },
      { key: "due", label: "DUE DATE" },
      { key: "status", label: "STATUS", kind: "status" },
    ],
    fields: [
      { key: "customer", label: "Customer", required: true },
      { key: "shipment", label: "Shipment ID", required: true },
      { key: "amount", label: "Amount", type: "number", required: true },
      { key: "due", label: "Due date", type: "date", required: true },
    ],
    metrics: [
      { label: "Outstanding", value: "$284.9k", note: "Across 68 invoices" },
      {
        label: "Collected this month",
        value: "$612.4k",
        note: "+8.6% month over month",
      },
      { label: "Overdue", value: "11", note: "$42.1k to follow up" },
    ],
    insight: {
      title: "Receivables trend",
      description: "Invoice value by month",
      value: "$612k",
      unit: "collected this month",
      labels: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      values: [52, 65, 61, 77, 72, 92],
    },
    focus: [
      {
        title: "Overdue collection",
        detail: "11 invoices need follow-up",
        tone: "amber",
      },
      {
        title: "Healthy collections",
        detail: "88% paid within terms",
        tone: "green",
      },
    ],
    rows: [
      {
        invoice: "INV-2026-0841",
        customer: "Atlas Retail Group",
        shipment: "NS-839142",
        amount: "$4,820.00",
        due: "Jan 12, 2027",
        status: "Sent",
      },
      {
        invoice: "INV-2026-0837",
        customer: "Summit Electronics",
        shipment: "NS-839108",
        amount: "$3,460.00",
        due: "Dec 18, 2026",
        status: "Overdue",
      },
      {
        invoice: "INV-2026-0828",
        customer: "Harvest Fresh Foods",
        shipment: "NS-839121",
        amount: "$2,175.00",
        due: "Jan 05, 2027",
        status: "Paid",
      },
      {
        invoice: "INV-2026-0820",
        customer: "Nova Medical Supply",
        shipment: "NS-839087",
        amount: "$5,940.00",
        due: "Jan 08, 2027",
        status: "Sent",
      },
      {
        invoice: "INV-2026-0816",
        customer: "Kinetic Auto Parts",
        shipment: "NS-839066",
        amount: "$3,825.00",
        due: "Dec 20, 2026",
        status: "Overdue",
      },
    ],
  },
  "Audit & Activity Logs": {
    title: "Audit & Activity Logs",
    shortTitle: "Audit & Activity",
    category: "FINANCE & COMPLIANCE",
    singular: "event",
    icon: FileClock,
    accent: "violet",
    description:
      "Review user activity and system events across every operational module.",
    idKey: "event",
    columns: [
      { key: "event", label: "EVENT ID", kind: "mono" },
      { key: "action", label: "ACTION", kind: "strong" },
      { key: "module", label: "MODULE" },
      { key: "actor", label: "ACTOR" },
      { key: "timestamp", label: "TIMESTAMP" },
      { key: "status", label: "RESULT", kind: "status" },
    ],
    fields: [],
    metrics: [
      { label: "Events today", value: "1,842", note: "Across all modules" },
      { label: "Active users", value: "48", note: "12 roles represented" },
      { label: "Flagged events", value: "03", note: "Require review" },
    ],
    insight: {
      title: "Activity volume",
      description: "System events over seven days",
      value: "1,842",
      unit: "events today",
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      values: [53, 69, 75, 82, 94, 48, 36],
    },
    focus: [
      {
        title: "Flagged activity",
        detail: "3 events need security review",
        tone: "amber",
      },
      {
        title: "Event retention",
        detail: "All events within policy",
        tone: "green",
      },
    ],
    rows: [
      {
        event: "EVT-924816",
        action: "Shipment status updated",
        module: "Orders & Shipments",
        actor: "Alex Carter",
        timestamp: "Dec 24, 10:42 AM",
        status: "Success",
      },
      {
        event: "EVT-924803",
        action: "Trip expense approved",
        module: "Trip Expenses",
        actor: "Maya Shah",
        timestamp: "Dec 24, 10:28 AM",
        status: "Success",
      },
      {
        event: "EVT-924776",
        action: "Invoice export requested",
        module: "Invoices",
        actor: "Ryan Walker",
        timestamp: "Dec 24, 9:56 AM",
        status: "Success",
      },
      {
        event: "EVT-924752",
        action: "Vehicle record edited",
        module: "Vehicles & Trucks",
        actor: "Alex Carter",
        timestamp: "Dec 24, 9:31 AM",
        status: "Success",
      },
      {
        event: "EVT-924720",
        action: "Restricted access attempted",
        module: "Fuel Tax Master",
        actor: "Unknown user",
        timestamp: "Dec 24, 8:47 AM",
        status: "Flagged",
      },
      {
        event: "EVT-924685",
        action: "Document verified",
        module: "Receipts & Documents",
        actor: "Olivia Grant",
        timestamp: "Dec 24, 8:12 AM",
        status: "Success",
      },
    ],
  },
};

export const moduleIcon = (name: string): LucideIcon =>
  modules[name]?.icon ?? Activity;

export function moduleRoute(name: string) {
  return `#/${name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}`;
}

export function moduleFromHash(hash: string) {
  return (
    ["Overview", ...Object.keys(modules)].find(
      (name) => moduleRoute(name) === hash,
    ) ?? "Overview"
  );
}

export const moduleStatusTone = (
  status: string,
): "green" | "amber" | "red" | "slate" | "blue" => {
  if (
    [
      "Active",
      "Available",
      "Delivered",
      "Completed",
      "Approved",
      "Reimbursed",
      "Current",
      "Verified",
      "Paid",
      "Success",
      "On Duty",
    ].includes(status)
  )
    return "green";
  if (["Overdue", "Maintenance", "Flagged"].includes(status)) return "red";
  if (
    [
      "Review",
      "Pending",
      "Onboarding",
      "Opening",
      "Loading",
      "Scheduled",
      "Delayed",
      "On Hold",
      "In Transit",
    ].includes(status)
  )
    return "amber";
  if (["Sent"].includes(status)) return "blue";
  return "slate";
};

export function appendDemoAudit(
  moduleName: string,
  action: string,
  recordId: string,
) {
  const key = "northstar-records-Audit & Activity Logs";
  try {
    const saved = localStorage.getItem(key);
    const rows = saved
      ? (JSON.parse(saved) as ModuleRow[])
      : [...modules["Audit & Activity Logs"].rows];
    rows.unshift({
      event: `EVT-${String(Date.now()).slice(-6)}`,
      action: `${action}: ${recordId}`,
      module: modules[moduleName]?.shortTitle ?? moduleName,
      actor: "Alex Carter",
      timestamp: new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      }).format(new Date()),
      status: "Success",
    });
    localStorage.setItem(key, JSON.stringify(rows));
  } catch {
    /* Demo audit history is best effort. */
  }
}
