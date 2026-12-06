import React from "react";

// Quantity +/- buttons
export default function Qty({ value, onChange, min = 0, max = 10, label }) {
  return (
    <span className="qty" aria-label={label}>
      <button type="button" onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="Decrease">−</button>
      <span className="qty-num">{value}</span>
      <button type="button" onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Increase">+</button>
    </span>
  );
}
