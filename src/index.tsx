import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import Weather from "./components/Weather";

let container = document.getElementById("app")!;
let root = createRoot(container);
root.render(
  <StrictMode>
    <Weather />
  </StrictMode>
);
