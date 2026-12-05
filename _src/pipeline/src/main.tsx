import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import PipelineDashboard from "@/components/ui/fernly-project-dashboard";

createRoot(document.getElementById("pipeline-root")!).render(
  <StrictMode>
    <PipelineDashboard workspaceName="Pipeline" userName="Sam Hyde" accent="#6b2a8c" theme="dark" />
  </StrictMode>,
);
