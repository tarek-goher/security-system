import React from "react";

// Step icons
const svgProps = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" };

export const STEP_ICONS = {
  cameras: (
    <svg {...svgProps}>
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <circle cx="12" cy="12" r="3" />
      <path d="M8 6l1.5-2h5L16 6" />
    </svg>
  ),
  plan: (
    <svg {...svgProps}>
      <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" />
    </svg>
  ),
  sensors: (
    <svg {...svgProps}>
      <rect x="6" y="3" width="12" height="8" rx="2" />
      <path d="M9 11v3M15 11v3M4 17h16M7 20h10" />
    </svg>
  ),
  extras: (
    <svg {...svgProps}>
      <rect x="4" y="4" width="6" height="6" rx="1" />
      <rect x="14" y="4" width="6" height="6" rx="1" />
      <rect x="4" y="14" width="6" height="6" rx="1" />
      <rect x="14" y="14" width="6" height="6" rx="1" />
    </svg>
  ),
};

// Summary icons
export const TruckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0aa288" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 6h12v9H2zM14 9h4l3 3v3h-7z" />
    <circle cx="6" cy="17" r="2" />
    <circle cx="17" cy="17" r="2" />
  </svg>
);

export const ShieldIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0046c7" strokeWidth="1.8" strokeLinejoin="round">
    <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" />
  </svg>
);

// Hide a photo that fails to load
export const hideOnError = (e) => { e.currentTarget.style.display = "none"; };
