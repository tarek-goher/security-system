import React, { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { useSelection } from "../store";
import { CAMERAS, PLANS, SENSORS, EXTRAS, asset, fmt } from "../data";
import Qty from "../components/Qty";
import { STEP_ICONS, hideOnError } from "../components/icons";

// Step header
function StepHeader({ id, title, summary, isOpen, locked, onToggle }) {
  return (
    <button
      className="sec-head"
      aria-expanded={isOpen}
      aria-disabled={locked || undefined}
      tabIndex={locked ? -1 : undefined}
      onClick={() => { if (!locked) onToggle(); }}
    >
      <span className="sec-icon" aria-hidden="true">{STEP_ICONS[id]}</span>
      <span className="sec-title">{title}</span>
      <span className="sec-sum">{summary}</span>
      <span className="sec-arrow" aria-hidden="true">{isOpen ? "▲" : "▼"}</span>
    </button>
  );
}

// One step
function Step({ number, id, title, summary, open, setOpen, locked, tinted, children }) {
  const isOpen = !locked && open === id;
  return (
    <div className={`step${tinted ? " step-cameras" : ""}`}>
      <span className="step-label">STEP {number} OF 4</span>
      <section className={`sec${tinted ? " sec-tint" : ""}${isOpen ? " is-open" : ""}`}>
        <StepHeader id={id} title={title} summary={summary} isOpen={isOpen} locked={locked} onToggle={() => setOpen(isOpen ? "" : id)} />
        {isOpen && <div className="sec-body">{children}</div>}
      </section>
    </div>
  );
}

// Color option
function Swatch({ id, color }) {
  const onError = (e) => {
    const img = e.currentTarget;
    if (!img.dataset.fallback) { img.dataset.fallback = "1"; img.src = asset(`products/${id}.png`); }
    else img.style.display = "none";
  };
  return <img src={asset(`products/${id}-${color.toLowerCase()}.png`)} alt="" onError={onError} />;
}

function CameraCard({ camera: c, framed, qty, toggle, setQty }) {
  const oldPrice = c.cardOldPrice ?? c.oldPrice;
  return (
    <div className={`panel card ${c.id}${framed ? " is-selected" : ""}`}>
      {c.save && <span className="badge">{c.save}</span>}
      <button type="button" className="card-btn" onClick={() => toggle("cameras", c.id)} aria-pressed={!!qty}>
        <span className="card-img">
          <span className="card-ph" aria-hidden="true">{STEP_ICONS.cameras}</span>
          <img src={asset(`products/${c.id}.png`)} alt={c.name} onError={hideOnError} />
        </span>
        <span className="card-name">{c.name}</span>
        <span className="card-text">
          {c.desc} <a href="#" className="link" onClick={(e) => e.preventDefault()}>Learn More</a>
        </span>
      </button>
      {c.colors.length > 0 && (
        <span className="chips">
          {c.colors.map((color, i) => (
            <span key={color} className={`chip${i === 0 ? " is-active" : ""}`}>
              <span className="dot"><Swatch id={c.id} color={color} /></span>
              {color}
            </span>
          ))}
        </span>
      )}
      <span className="card-foot">
        <Qty value={qty} onChange={(n) => setQty("cameras", c.id, n)} label={`${c.name} quantity`} />
        <span className="card-price">
          {oldPrice ? <s>{fmt(oldPrice)}</s> : null} {fmt(c.cardPrice ?? c.price)}
        </span>
      </span>
    </div>
  );
}

// Row for sensors and extras
function ProductRow({ item, group, qty, toggle, setQty, locked = false }) {
  return (
    <div className="row">
      <button type="button" className="row-hit" onClick={() => !locked && toggle(group, item.id)} aria-pressed={!!qty} disabled={locked}>
        <span className="row-img" aria-hidden="true"><img src={asset(`products/${item.id}.png`)} alt="" onError={hideOnError} /></span>
        <span className="row-name">{item.name}</span>
      </button>
      {qty > 0 && <Qty value={qty} min={item.required ? 1 : 0} onChange={(n) => setQty(group, item.id, n)} label={`${item.name} quantity`} />}
      <span className="row-price">
        {item.oldPrice && <s>{fmt(item.oldPrice)}</s>} {item.price ? fmt(item.price) : "FREE"}
      </span>
    </div>
  );
}

export default function BuildPage() {
  // Mobile: steps stay closed
  const locked = useOutletContext().variant === "mobile";
  const [open, setOpen] = useState("cameras");
  const { sel, setQty, toggle, setPlan } = useSelection();
  const countOf = (group) => `${Object.keys(sel[group]).length} selected`;
  const plan = PLANS.find((p) => p.id === sel.plan);
  const stepProps = { open, setOpen, locked };

  // Plan summary text
  const planSummary = plan && (
    <>
      <span className="sec-sum-long">{plan.name}</span>
      <span className="sec-sum-short">1 selected</span>
    </>
  );

  return (
    <>
      <Step {...stepProps} number={1} id="cameras" title="Choose your cameras" summary={countOf("cameras")} tinted>
        <div className="cards">
          {/* As in Figma: only the first two cards have the border */}
          {CAMERAS.map((c, i) => (
            <CameraCard key={c.id} camera={c} framed={i < 2} qty={sel.cameras[c.id] || 0} toggle={toggle} setQty={setQty} />
          ))}
        </div>
        <div className="next">
          <button type="button" className="next-btn" onClick={() => setOpen("plan")}>Next: Choose your plan</button>
        </div>
      </Step>

      <Step {...stepProps} number={2} id="plan" title="Choose your plan" summary={planSummary}>
        <div className="grid grid-plans">
          {PLANS.map((p) => (
            <label key={p.id} className={`panel${sel.plan === p.id ? " is-selected" : ""}`}>
              <input type="radio" name="plan" value={p.id} checked={sel.plan === p.id} onChange={() => setPlan(p.id)} className="sr-only" />
              <span className="card-name">{p.name}</span>
              <span className="card-text">{p.note}</span>
              <span className="card-price">
                {p.oldPrice && <s>{fmt(p.oldPrice)}/mo</s>} {p.price ? `${fmt(p.price)}/mo` : "Free"}
              </span>
            </label>
          ))}
        </div>
      </Step>

      <Step {...stepProps} number={3} id="sensors" title="Choose your sensors" summary={countOf("sensors")}>
        <div className="list">
          {SENSORS.map((s) => (
            <ProductRow key={s.id} item={s} group="sensors" qty={sel.sensors[s.id] || 0} toggle={toggle} setQty={setQty} locked={!!s.required} />
          ))}
        </div>
      </Step>

      <Step {...stepProps} number={4} id="extras" title="Add extra protection" summary={countOf("extras")}>
        <div className="list">
          {EXTRAS.map((e) => (
            <ProductRow key={e.id} item={e} group="extras" qty={sel.extras[e.id] || 0} toggle={toggle} setQty={setQty} />
          ))}
        </div>
      </Step>
    </>
  );
}
