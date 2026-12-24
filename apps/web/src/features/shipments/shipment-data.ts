import type { ShipmentStatus as Status } from "@acs/contracts";
import type { ModuleRow } from "../management/modules";

export type Shipment = {
  id: string;
  from: string;
  fromCode: string;
  to: string;
  toCode: string;
  driver: string;
  initials: string;
  avatar: string;
  plate: string;
  truck: string;
  cargo: string;
  weight: string;
  eta: string;
  status: Status;
  dayOffset: number;
};

export function shipmentFromModuleRow(
  row: ModuleRow,
  previous?: Shipment,
): Shipment {
  const [from = "Unknown", to = "Unknown"] = (row.route || "").split(" → ");
  const [cargo = "General freight", weight = "—"] = (row.cargo || "").split(
    " · ",
  );
  const status: Status = [
    "In Transit",
    "Delayed",
    "Delivered",
    "Loading",
  ].includes(row.status)
    ? (row.status as Status)
    : "Loading";
  return {
    id: row.tracking,
    from,
    fromCode: from.slice(0, 3).toUpperCase(),
    to,
    toCode: to.slice(0, 3).toUpperCase(),
    driver: previous?.driver ?? "Unassigned",
    initials: previous?.initials ?? "NS",
    avatar: previous?.avatar ?? "blue",
    plate: previous?.plate ?? "Pending assignment",
    truck: previous?.truck ?? "Pending assignment",
    cargo,
    weight,
    eta: row.eta || "Pending schedule",
    status,
    dayOffset: previous?.dayOffset ?? 0,
  };
}

export const initialShipments: Shipment[] = [
  {
    id: "NS-839204",
    from: "Los Angeles",
    fromCode: "LAX",
    to: "Phoenix",
    toCode: "PHX",
    driver: "Marcus Chen",
    initials: "MC",
    avatar: "blue",
    plate: "CA 8XJ-291",
    truck: "Volvo VNL 860",
    cargo: "Electronics",
    weight: "8,400 kg",
    eta: "Today, 12:40 PM",
    status: "In Transit",
    dayOffset: 0,
  },
  {
    id: "NS-839198",
    from: "Dallas",
    fromCode: "DFW",
    to: "Houston",
    toCode: "HOU",
    driver: "Sarah Mitchell",
    initials: "SM",
    avatar: "peach",
    plate: "TX 7KP-104",
    truck: "Freightliner Cascadia",
    cargo: "Palletized goods",
    weight: "12,200 kg",
    eta: "Today, 2:15 PM",
    status: "Delayed",
    dayOffset: 0,
  },
  {
    id: "NS-839187",
    from: "Chicago",
    fromCode: "ORD",
    to: "Detroit",
    toCode: "DTW",
    driver: "Daniel Rivera",
    initials: "DR",
    avatar: "violet",
    plate: "IL 4MV-837",
    truck: "Kenworth T680",
    cargo: "Auto parts",
    weight: "9,750 kg",
    eta: "Today, 3:30 PM",
    status: "In Transit",
    dayOffset: 0,
  },
  {
    id: "NS-839165",
    from: "Seattle",
    fromCode: "SEA",
    to: "Portland",
    toCode: "PDX",
    driver: "Olivia Parker",
    initials: "OP",
    avatar: "mint",
    plate: "WA 9TR-622",
    truck: "Peterbilt 579",
    cargo: "Fresh produce",
    weight: "6,800 kg",
    eta: "Today, 5:10 PM",
    status: "Loading",
    dayOffset: 0,
  },
  {
    id: "NS-839142",
    from: "Atlanta",
    fromCode: "ATL",
    to: "Nashville",
    toCode: "BNA",
    driver: "James Wilson",
    initials: "JW",
    avatar: "blue",
    plate: "GA 3PL-490",
    truck: "Volvo VNL 760",
    cargo: "Textiles",
    weight: "10,500 kg",
    eta: "Yesterday, 4:22 PM",
    status: "Delivered",
    dayOffset: -1,
  },
  {
    id: "NS-839136",
    from: "Denver",
    fromCode: "DEN",
    to: "Salt Lake City",
    toCode: "SLC",
    driver: "Ava Thompson",
    initials: "AT",
    avatar: "peach",
    plate: "CO 2BH-774",
    truck: "Mack Anthem",
    cargo: "Industrial parts",
    weight: "14,100 kg",
    eta: "Tomorrow, 9:45 AM",
    status: "In Transit",
    dayOffset: 1,
  },
  {
    id: "NS-839121",
    from: "Miami",
    fromCode: "MIA",
    to: "Orlando",
    toCode: "MCO",
    driver: "Noah Bennett",
    initials: "NB",
    avatar: "mint",
    plate: "FL 6RQ-251",
    truck: "International LT",
    cargo: "Medical supplies",
    weight: "4,600 kg",
    eta: "Yesterday, 1:08 PM",
    status: "Delivered",
    dayOffset: -1,
  },
  {
    id: "NS-839108",
    from: "San Francisco",
    fromCode: "SFO",
    to: "Sacramento",
    toCode: "SMF",
    driver: "Emma Brooks",
    initials: "EB",
    avatar: "violet",
    plate: "CA 5NT-418",
    truck: "Freightliner Cascadia",
    cargo: "Consumer goods",
    weight: "7,250 kg",
    eta: "Tomorrow, 11:20 AM",
    status: "Delayed",
    dayOffset: 1,
  },
];

export const statusClass: Record<Status, string> = {
  "In Transit": "status-amber",
  Delayed: "status-amber-strong",
  Delivered: "status-green",
  Loading: "status-slate",
};
