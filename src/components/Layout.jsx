import React, { useEffect, useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import Review from "./Review";

// Layout by window width (the Figma frames are 390, 1212 and 1440 wide).
// Phones (up to 480) get the 390 design. Wider windows below 1212 get "narrow":
// the wide design in one column, with the steps open.
function useVariant(forced) {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  if (forced) return forced;
  return width <= 480 ? "mobile" : width < 1212 ? "narrow" : width < 1440 ? "tablet" : "wide";
}

// "forced" pins one layout (used by /wide, /tablet, /mobile)
export default function Layout({ forced }) {
  const variant = useVariant(forced);
  return (
    <div className={variant === "narrow" ? "wide narrow" : variant}>
      <nav className="nav">
        <Link to="/cameras" className="nav-brand">Bundle Builder</Link>
        <div className="nav-links">
          <NavLink to="/wide" className="nav-link">Wide</NavLink>
          <NavLink to="/tablet" className="nav-link">Tablet</NavLink>
          <NavLink to="/mobile" className="nav-link">Mobile</NavLink>
        </div>
      </nav>
      <main className="page">
        <div className="layout">
          <h1 className="page-title">Let&rsquo;s get started!</h1>
          <div className="steps">
            <Outlet context={{ variant }} />
          </div>
          <Review />
        </div>
      </main>
    </div>
  );
}
