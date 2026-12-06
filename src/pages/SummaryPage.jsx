import React from "react";
import { Link } from "react-router-dom";
import { useSelection } from "../store";
import { fmt } from "../data";

// Order page after Checkout
export default function SummaryPage() {
  const { groups, total } = useSelection();
  const items = groups.flatMap((g) => g.items);
  return (
    <>
      <header className="header">
        <h1>Review and checkout</h1>
        <p>Check your items. Checkout is not connected yet in this project.</p>
      </header>
      <section className="sec is-open">
        <div className="sec-head sec-head-static">
          <span className="sec-num">05</span>
          <span className="sec-title">Your order</span>
          <span className="sec-sum">{items.length} items</span>
        </div>
        <div className="sec-body">
          {items.length === 0 ? (
            <p className="empty">Nothing selected yet. <Link to="/cameras">Start with your cameras</Link>.</p>
          ) : (
            <ul className="lines">
              {items.map((l) => (
                <li key={l.key}><span>{l.qty > 1 ? `${l.qty} × ` : ""}{l.name}</span><span>{fmt(l.price)}</span></li>
              ))}
            </ul>
          )}
          <div className="total"><span>Total</span><strong>{fmt(total)}</strong></div>
        </div>
      </section>
    </>
  );
}
