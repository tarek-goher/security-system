import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { CAMERAS, PLANS, SENSORS, EXTRAS } from "./data";

const KEY = "security-system-v4";
const DEFAULTS = {
  cameras: { "cam-v4": 1, "cam-pan-v3": 2 },
  plan: "plan-unlimited",
  sensors: { "sen-motion": 2, "sen-hub": 1 },
  extras: { "ext-microsd": 2 },
};

const SelectionContext = createContext(null);

const CATALOG = { cameras: CAMERAS, sensors: SENSORS, extras: EXTRAS };

export function SelectionProvider({ children }) {
  const [sel, setSel] = useState(() => {
    try {
      return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
    } catch {
      return DEFAULTS;
    }
  });

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(sel));
  }, [sel]);

  const api = useMemo(() => {
    // Set quantity (0 removes the item)
    const setQty = (group, id, qty) =>
      setSel((s) => {
        const item = CATALOG[group].find((x) => x.id === id);
        const min = item?.required ? 1 : 0;
        const n = Math.max(min, Math.min(qty, 10));
        const next = { ...s[group] };
        if (n <= 0) delete next[id];
        else next[id] = n;
        return { ...s, [group]: next };
      });

    const toggle = (group, id) => setQty(group, id, sel[group][id] ? 0 : 1);
    const setPlan = (id) => setSel((s) => ({ ...s, plan: id }));

    const line = (group, item) => {
      const qty = sel[group][item.id] || 0;
      return qty > 0 ? { key: `${group}-${item.id}`, group, id: item.id, name: item.name, qty, unit: item.price, price: item.price * qty, oldPrice: item.oldPrice ? item.oldPrice * qty : null, required: !!item.required } : null;
    };

    const groups = [
      { title: "Cameras", group: "cameras", items: CAMERAS.map((c) => line("cameras", c)).filter(Boolean) },
      { title: "Sensors", group: "sensors", items: SENSORS.map((s) => line("sensors", s)).filter(Boolean) },
      { title: "Accessories", group: "extras", items: EXTRAS.map((e) => line("extras", e)).filter(Boolean) },
    ];
    const plan = PLANS.find((p) => p.id === sel.plan);
    const planItems = [];
    if (plan && plan.price > 0) planItems.push({ key: plan.id, id: plan.id, name: plan.name, qty: 1, unit: plan.price, price: plan.price, oldPrice: plan.oldPrice || null, group: "plan" });
    // Free shipping, old price crossed out
    planItems.push({ key: "shipping", id: "shipping", name: "Fast Shipping", qty: 1, unit: 0, price: 0, oldPrice: 5.99, group: "plan" });
    groups.push({ title: "Plan", group: "plan", items: planItems, monthly: true });

    const all = groups.flatMap((g) => g.items);
    const total = all.reduce((sum, l) => sum + l.price, 0);
    return { sel, setQty, toggle, setPlan, groups, total, count: all.length };
  }, [sel]);

  return <SelectionContext.Provider value={api}>{children}</SelectionContext.Provider>;
}

export function useSelection() {
  return useContext(SelectionContext);
}

// Reload the page when this file changes
if (import.meta.hot) import.meta.hot.decline();
