// Planned maintenance shown on the status page. A notice disappears once `ends` has passed.
// `services` uses the status page service IDs (bot, local_ai, api, dashboard, database, email).
// The server dashboard shows a banner from `noticeFrom` (default: the start of the UTC day of `starts`) until `ends`.
export type PlannedMaintenance = {
  id: string;
  title: string;
  services: string[];
  starts: string;
  ends: string;
  /** Optional earlier ISO time from which the dashboard banner appears, for advance notice of windows that start at midnight. */
  noticeFrom?: string;
  when: string;
  summary: string;
  impact: string;
};

export const plannedMaintenance: PlannedMaintenance[] = [
  {
    id: "ai-host-2026-10-21",
    title: "AI server maintenance",
    services: ["local_ai"],
    starts: "2026-10-21T18:00:00Z",
    ends: "2026-10-21T22:00:00Z",
    when: "21 October 2026 · 18:00–22:00 UTC (about 4 hours)",
    summary: "The provider that hosts our AI server will take it offline for scheduled maintenance on 21 October 2026 from 18:00 UTC for about 4 hours.",
    impact: "While it runs, AI checks of messages and images are paused. Commands, link protection, join protection and the dashboard keep working, and AI checks restart on their own when the server is back. You don't need to do anything.",
  },
  {
    id: "ai-host-2026-11-27",
    title: "AI server maintenance",
    services: ["local_ai"],
    starts: "2026-11-27T14:00:00Z",
    ends: "2026-11-27T17:00:00Z",
    when: "27 November 2026 · 14:00–17:00 UTC (about 3 hours)",
    summary: "The provider that hosts our AI server will take it offline for scheduled maintenance on 27 November 2026 from 14:00 UTC for about 3 hours.",
    impact: "While it runs, AI checks of messages and images are paused. Commands, link protection, join protection and the dashboard keep working, and AI checks restart on their own when the server is back. You don't need to do anything.",
  },
  {
    id: "server-move-2026-11-20",
    title: "Moving to a new server",
    services: ["bot", "local_ai", "api", "dashboard", "database", "email"],
    starts: "2026-11-20T00:00:00Z",
    ends: "2026-11-20T00:33:00Z", // the move finished early; this was first announced as ending at 02:00 UTC
    noticeFrom: "2026-11-19T00:00:00Z",
    when: "20 November 2026 · 00:00–02:00 UTC, the night between Thursday and Friday (up to 2 hours)",
    summary: "We are moving Stoatmod to a new, faster server on 20 November 2026 from 00:00 UTC. The window is two hours to leave a safety margin, and we expect the bot to be offline for only a few minutes.",
    impact: "While we switch over, the bot, AI checks, the dashboard and the website may be briefly unavailable, and forwarded email may arrive late. Messages sent during that gap may not be checked. Your settings, cases and appeals are kept. You don't need to do anything.",
  },
];

/** Start of the UTC day on which a maintenance window begins. */
export function maintenanceDayStart(item: PlannedMaintenance): number {
  const start = new Date(item.starts);
  return Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), start.getUTCDate());
}

/** When the dashboard banner for a window first appears. */
export function maintenanceNoticeStart(item: PlannedMaintenance): number {
  return item.noticeFrom ? Date.parse(item.noticeFrom) : maintenanceDayStart(item);
}
