// Product data taken from the Figma frame "Frontend Test Figma" (node 68:8088).
// Some prices/labels were read from small screenshots; confirm them against the design.
// cardPrice/cardOldPrice: what the Figma card shows. price/oldPrice: unit price used by the summary so its totals match Figma ($187.89).
// Path of a file in /public (works under any base path)
export const asset = (path) => import.meta.env.BASE_URL + path;

export const CAMERAS = [
  { id: "cam-v4", name: "Wyze Cam v4", desc: "The clearest Wyze Cam ever made.", price: 27.98, oldPrice: 35.98, save: "Save 22%", colors: ["White", "Grey", "Black"] },
  { id: "cam-pan-v3", name: "Wyze Cam Pan v3", desc: "360° pan and 180° tilt security camera.", price: 23.99, oldPrice: 28.99, cardPrice: 34.98, cardOldPrice: 39.98, save: "Save 12%", colors: ["White", "Black"] },
  { id: "cam-floodlight-v2", name: "Wyze Cam Floodlight v2", desc: "2K floodlight camera with a 160° wide-angle view for your garage.", price: 69.98, oldPrice: 89.98, save: "Save 22%", colors: ["White", "Black"] },
  { id: "cam-doorbell", name: "Wyze Duo Cam Doorbell", desc: "Two cameras. Two views. Double the porch protection.", price: 69.98, oldPrice: null, save: "", colors: [] },
  { id: "cam-battery-pro", name: "Wyze Battery Cam Pro", desc: "Protect anywhere. See everything in 2.5K HDR. No power outlet or electrician needed.", price: 89.98, oldPrice: null, save: "", colors: ["White", "Black"] },
];

export const PLANS = [
  { id: "plan-none", name: "No plan", price: 0, note: "Event alerts only" },
  { id: "plan-unlimited", name: "Cam Unlimited", price: 9.99, oldPrice: 12.99, note: "Cloud video, AI detection and more" },
];

export const SENSORS = [
  { id: "sen-motion", name: "Wyze Sense Motion Sensor", price: 29.99 },
  { id: "sen-hub", name: "Wyze Sense Hub (Required)", price: 0, oldPrice: 29.92, required: true },
];

export const EXTRAS = [
  { id: "ext-microsd", name: "Wyze MicroSD Card (256GB)", price: 20.98 },
  // { id: "ext-protect", name: "Protection plan", price: 29.99 },
];

export const fmt = (n) => `$${n.toFixed(2)}`;
