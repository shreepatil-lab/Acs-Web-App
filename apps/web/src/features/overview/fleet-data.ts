export type Vehicle = {
  id: string;
  name: string;
  driver: string;
  initials: string;
  from: string;
  to: string;
  eta: string;
  load: number;
  plate: string;
  x: number;
  y: number;
  phone: string;
  status: "On schedule" | "Delayed" | "Loading";
};

export const vehicles: Vehicle[] = [
  {
    id: "TRK-2048",
    name: "Volvo VNL 860",
    driver: "Marcus Chen",
    initials: "MC",
    from: "Los Angeles",
    to: "Phoenix",
    eta: "12:40 PM",
    load: 76,
    plate: "CA 8XJ-291",
    x: 70,
    y: 54,
    phone: "+1 (555) 014-2048",
    status: "On schedule",
  },
  {
    id: "TRK-1186",
    name: "Freightliner Cascadia",
    driver: "Sarah Mitchell",
    initials: "SM",
    from: "Dallas",
    to: "Houston",
    eta: "2:15 PM",
    load: 92,
    plate: "TX 7KP-104",
    x: 40,
    y: 66,
    phone: "+1 (555) 014-1186",
    status: "Delayed",
  },
  {
    id: "TRK-3091",
    name: "Kenworth T680",
    driver: "Daniel Rivera",
    initials: "DR",
    from: "Chicago",
    to: "Detroit",
    eta: "3:30 PM",
    load: 64,
    plate: "IL 4MV-837",
    x: 38,
    y: 29,
    phone: "+1 (555) 014-3091",
    status: "On schedule",
  },
  {
    id: "TRK-0814",
    name: "Peterbilt 579",
    driver: "Olivia Parker",
    initials: "OP",
    from: "Seattle",
    to: "Portland",
    eta: "5:10 PM",
    load: 48,
    plate: "WA 9TR-622",
    x: 18,
    y: 43,
    phone: "+1 (555) 014-0814",
    status: "Loading",
  },
];
