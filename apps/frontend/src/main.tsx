import React from "react";
import { createRoot } from "react-dom/client";
import "@/index.css";
import App from "@/App";

// eslint-disable-next-line @typescript-eslint/no-non-null-assertion -- root always exists
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
