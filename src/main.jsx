import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { SelectionProvider } from "./store";
import Layout from "./components/Layout";
import BuildPage from "./pages/BuildPage";
import "./styles/base.css";
import "./styles/tablet.css";
import "./styles/mobile.css";
import "./styles/narrow.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <SelectionProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="cameras" element={<BuildPage />} />
          </Route>
          <Route element={<Layout />}>
            <Route index element={<Navigate to="/cameras" replace />} />
            <Route path="plan" element={<Navigate to="/cameras" replace />} />
            <Route path="sensors" element={<Navigate to="/cameras" replace />} />
            <Route path="extras" element={<Navigate to="/cameras" replace />} />
            <Route path="summary" element={<Navigate to="/cameras" replace />} />
          </Route>
          {/* Fixed layouts */}
          <Route element={<Layout forced="wide" />}>
            <Route path="wide" element={<BuildPage />} />
          </Route>
          <Route element={<Layout forced="tablet" />}>
            <Route path="tablet" element={<BuildPage />} />
          </Route>
          <Route element={<Layout forced="mobile" />}>
            <Route path="mobile" element={<BuildPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/cameras" replace />} />
        </Routes>
      </SelectionProvider>
    </BrowserRouter>
  </React.StrictMode>
);
