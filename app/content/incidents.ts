// Explanations for unplanned outages, shown on the server dashboard by ServiceStatusBanner.
// The banner itself is driven by the live status (/api/public/status): it appears only while the service is
// reported down (or, for AI moderation, running in its text-only backup mode) and disappears on its own when the
// service is back, so an entry left here is harmless.
// Remove an entry once the incident is over, so a later, unrelated outage is not given the wrong cause.
// `services` uses the status page service IDs (bot, local_ai, api, dashboard, database, email).
export type Incident = {
  id: string;
  services: string[];
  /** One full sentence giving the cause and the effect while the service is down; translated as a whole. */
  explanation: string;
  /** Same, for while AI moderation runs in text-only backup mode (local_ai only). */
  textOnlyExplanation?: string;
};

export const currentIncidents: Incident[] = [];
