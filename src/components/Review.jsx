import React from "react";
import { useNavigate } from "react-router-dom";
import { useSelection } from "../store";
import { asset, fmt } from "../data";
import Qty from "./Qty";
import { TruckIcon, ShieldIcon, hideOnError } from "./icons";

// Fixed price widths (from Figma)
const PRICE_WIDTH = { "$35.98": 47, "$27.98": 44, "$57.98": 44, "$47.98": 45, "$59.98": 45, "$41.96": 44, "$29.92": 44, "FREE": 36, "$12.99/mo": 76, "$9.99/mo": 68, "$5.99": 38 };
const pinnedWidth = (text) => (PRICE_WIDTH[text] ? { width: PRICE_WIDTH[text], "--pw": PRICE_WIDTH[text] } : undefined);

const LINE_MODIFIERS = { shipping: "line-shipping", "plan-unlimited": "line-plan", "sen-hub": "line-hub" };
const HAS_QTY = ["cameras", "sensors", "extras"];

function LineThumb({ id }) {
  if (id === "shipping") return <TruckIcon />;
  if (id === "plan-unlimited") return <ShieldIcon />;
  return <img src={asset(`products/${id}.png`)} alt="" onError={hideOnError} />;
}

function Line({ line, group, setQty }) {
  const isPlan = line.id === "plan-unlimited";
  const suffix = isPlan ? "/mo" : "";
  const oldText = line.oldPrice ? fmt(line.oldPrice) + suffix : null;
  const newText = line.price ? fmt(line.price) + suffix : "FREE";
  return (
    <li className={`line ${LINE_MODIFIERS[line.id] || ""}`.trim()}>
      <span className="line-img" aria-hidden="true"><LineThumb id={line.id} /></span>
      <span className="line-name">{isPlan ? <>Cam <span className="line-accent">Unlimited</span></> : line.name}</span>
      {HAS_QTY.includes(group) && (
        <Qty value={line.qty} min={line.required ? 1 : 0} onChange={(n) => setQty(group, line.id, n)} label={`${line.name} quantity`} />
      )}
      <span className="line-price">
        {oldText && <s className="old-price" style={pinnedWidth(oldText)}>{oldText}</s>}
        <span className="new-price" style={pinnedWidth(newText)}>{newText}</span>
      </span>
    </li>
  );
}

// Summary panel
export default function Review() {
  const { groups, total, setQty } = useSelection();
  const navigate = useNavigate();
  const empty = groups.every((g) => g.items.length === 0);
  // Total savings
  const savings = groups
    .flatMap((g) => g.items)
    .reduce((sum, l) => sum + (l.oldPrice && l.id !== "shipping" ? l.oldPrice - l.price : 0), 0);

  return (
    <aside className="summary" aria-label="Your security system">
      <span className="sum-eyebrow">Review</span>
      <h2>Your security system</h2>
      <p className="sum-hint">Review your personalized protection system designed to keep what matters most safe.</p>

      <div className="sum-left">
        {empty ? (
          <p className="empty">No items selected yet.</p>
        ) : (
          groups
            .filter((g) => g.items.length > 0)
            .map((g) => (
              <div key={g.title} className={`group group-${g.group}`}>
                <h3 className="group-title">{g.title.toUpperCase()}</h3>
                <ul className="lines">
                  {g.items.map((l) => <Line key={l.key} line={l} group={g.group} setQty={setQty} />)}
                </ul>
              </div>
            ))
        )}
      </div>

      <div className="sum-right">
        <div className="guarantee">
          <span className="seal" aria-hidden="true"><img src={asset("satisfaction-badge.png")} alt="" /></span>
          <span>
            <strong className="guarantee-title">30-day hassle-free returns</strong>
            If you're not totally in love with the product, we will refund you 100%.
          </span>
        </div>

        <div className="total">
          <span className="pill">as low as $19.19/mo</span>
          <span className="total-prices">
            {savings > 0 && <s className="old-price">{fmt(total + savings)}</s>}
            <strong>{fmt(total)}</strong>
          </span>
        </div>
        <p className="note">Plan fees are billed monthly.</p>
        {savings > 0 && <p className="saving">Congrats! You're saving {fmt(savings)} on your security bundle!</p>}
        <button className="checkout" disabled={empty} onClick={() => navigate("/summary")}>Checkout</button>
        <button type="button" className="save-later" disabled={empty}>Save my system for later</button>
      </div>
    </aside>
  );
}
