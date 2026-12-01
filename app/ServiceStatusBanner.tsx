"use client";

import { useEffect, useState } from "react";
import { api } from "./lib/api";
import { currentIncidents } from "./content/incidents";
import { plannedMaintenance } from "./content/maintenance";

type PublicStatus = { services?: { id: string; status: string; scanning?: string }[] };
type AiState = "working" | "down" | "text-only";

const REFRESH_MS = 60_000;
const DOWN = new Set(["outage"]);

/** While the live status reports AI moderation down or in its text-only backup mode (outside planned maintenance, which
 * has its own banner), tell server admins what still works. It rechecks every minute and disappears by itself once AI
 * checks are fully back. */
export function ServiceStatusBanner() {
  const [ai, setAi] = useState<AiState>("working");
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    const check = () => {
      api<PublicStatus>("/api/public/status")
        .then((status) => {
          if (!active) return;
          const service = status.services?.find((item) => item.id === "local_ai");
          setAi(!service ? "working" : DOWN.has(service.status) ? "down"
            : service.scanning === "text-only" ? "text-only" : "working");
          setNow(Date.now());
        })
        .catch(() => {
          // If the status itself cannot be read, keep showing whatever was last known.
        });
    };
    check();
    const timer = window.setInterval(check, REFRESH_MS);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, []);

  if (ai === "working" || now === null) return null;
  const planned = plannedMaintenance.some((item) => item.services.includes("local_ai")
    && now >= Date.parse(item.starts) && now < Date.parse(item.ends));
  if (planned) return null;
  const incident = currentIncidents.find((item) => item.services.includes("local_ai"));

  if (ai === "text-only") {
    return <aside className="dashboard-global-announcement dashboard-maintenance" role="status" aria-label="Service status">
      <div>
        <span aria-hidden="true">!</span>
        <div>
          <p className="eyebrow">Service status</p>
          <h2>AI moderation is running in text-only mode</h2>
          <p>{incident?.textOnlyExplanation
            ?? "Messages are still being checked by AI, but images aren't being checked right now while the AI runs in backup mode."}</p>
          <p>Commands, link protection, join protection and the dashboard keep working. This notice updates itself and disappears as soon as image checks are back.</p>
          <a href="/status">See live status →</a>
        </div>
      </div>
    </aside>;
  }

  return <aside className="dashboard-global-announcement dashboard-maintenance" role="status" aria-label="Service status">
    <div>
      <span aria-hidden="true">!</span>
      <div>
        <p className="eyebrow">Service status</p>
        <h2>AI moderation is temporarily down</h2>
        <p>{incident ? incident.explanation : "Messages and images aren't being checked by AI right now."}</p>
        <p>Commands, link protection, join protection and the dashboard keep working. This notice updates itself and disappears as soon as AI checks are back.</p>
        <a href="/status">See live status →</a>
      </div>
    </div>
  </aside>;
}
