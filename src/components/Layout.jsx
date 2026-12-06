import React, { useEffect, useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import Review from "./Review";

// Layout by window width (the Figma frames are 390, 1212 and 1440 wide)
function useVariant(forced) {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  if (forced) return forced;
  return width < 1212 ? "mobile" : width < 1440 ? "tablet" : "wide";
}

// "forced" pins one layout (used by /wide, /tablet, /mobile)
export default function Layout({ forced }) {
  const variant = useVariant(forced);
  return (
    <div className={variant}>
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
