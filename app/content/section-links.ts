// "Read more" links shown under individual guide and documentation sections: page path → section title → links.
// They sit on their own line, not inside a sentence, because the translator works one text node at a time and a link in
// the middle of a paragraph would split the sentence. Link text is the target page's title, or the
// label in a [path, label] pair; new labels need translating.
// tests/section-links.test.mjs checks every path and section title, and that every page is linked from several others.

/** When the links below last changed. The sitemap uses it as a minimum lastmod for these pages. */
export const SECTION_LINKS_UPDATED = "2026-12-25";

export type SectionLink = string | [href: string, label: string];

export const sectionLinks: Record<string, Record<string, SectionLink[]>> = {
  "/guides/how-to-set-up-server-applications": {
    "Prepare access and logging": ["/docs/permissions", "/guides/how-to-set-up-moderation-logs-on-stoat"],
    "Choose what applicants can see": ["/docs/server-applications"],
    "Connect existing join verification": ["/features/join-protection", "/guides/how-to-protect-a-stoat-server-from-raids"],
    "Review and decide": ["/docs/dashboard", "/docs/commands"],
    "Test the full member journey": ["/docs/automatic-roles", "/docs/troubleshooting"],
  },
  "/guides/how-to-set-up-stoatmod": {
    "Plan the setup": ["/guides/how-to-moderate-a-stoat-server", ["/compare", "See how we compare to other bots"]],
    "Install and audit": ["/docs/install-stoatmod", "/docs/permissions", "/guides/how-to-set-up-moderation-logs-on-stoat"],
    "Choose a conservative policy": ["/docs/automod", "/guides/how-to-create-a-stoat-moderation-policy"],
    "Verify the complete path": ["/docs/troubleshooting"],
  },
  "/guides/how-to-moderate-a-stoat-server": {
    "Define the community policy": ["/guides/how-to-create-a-stoat-moderation-policy", "/guides/stoat-server-moderation-checklist"],
    "Build the technical controls": ["/docs/permissions", "/docs/automod", "/guides/how-to-set-up-moderation-logs-on-stoat"],
    "Keep humans in the loop": ["/guides/how-to-review-warnings-cases-and-appeals", "/docs/appeals"],
    "Measure the right outcomes": ["/features/moderation-statistics", "/guides/how-to-list-and-advertise-a-stoat-server"],
  },
  "/guides/how-to-report-scams-and-appeal-global-bans-on-stoat": {
    "Send a Stoatmod global report": ["/docs/commands"],
    "Why both reports matter": ["/guides/how-to-block-external-links-on-stoat", "/guides/how-to-protect-a-stoat-server-from-raids"],
    "Appeal a Stoatmod global ban": ["/docs/appeals", "/features/appeals"],
  },
  "/guides/how-to-stop-spam-and-mass-mentions-on-stoat": {
    "Understand the patterns": ["/features/spam-protection"],
    "Configure protection": ["/docs/automod", "/docs/commands"],
    "Choose suitable sensitivity": ["/guides/how-to-block-external-links-on-stoat", "/guides/how-to-protect-a-stoat-server-from-raids"],
    "Test safely": ["/docs/moderation-actions"],
    "Respond to false positives": ["/guides/how-to-review-warnings-cases-and-appeals", "/docs/logging-and-exclusions"],
  },
  "/guides/how-to-block-external-links-on-stoat": {
    "Choose where the rule belongs": ["/features/link-protection", "/docs/logging-and-exclusions"],
    "Enable and verify": ["/docs/commands", "/docs/automod"],
    "Set expectations": ["/guides/how-to-create-a-stoat-moderation-policy", "/guides/how-to-report-scams-and-appeal-global-bans-on-stoat"],
  },
  "/guides/how-to-protect-a-stoat-server-from-raids": {
    "Prepare the server": ["/docs/permissions", "/guides/stoat-server-moderation-checklist"],
    "Configure join protection": ["/features/join-protection", "/guides/how-to-set-up-server-applications"],
    "During an incident": ["/docs/moderation-actions", "/guides/how-to-stop-spam-and-mass-mentions-on-stoat", "/guides/how-to-report-scams-and-appeal-global-bans-on-stoat"],
  },
  "/guides/how-to-configure-automatic-roles-on-stoat": {
    "Prepare the roles": ["/docs/permissions"],
    "Configure the list": ["/features/automatic-roles", "/docs/commands"],
    "Verify and troubleshoot": ["/docs/troubleshooting/role-hierarchy", "/docs/troubleshooting/bot-not-responding"],
  },
  "/guides/how-to-create-a-stoat-moderation-policy": {
    "Define the behaviour and response": ["/guides/how-to-moderate-a-stoat-server"],
    "Configure the warning ladder": ["/docs/warnings-and-cases", "/docs/moderation-actions"],
    "Configure automatic categories": ["/docs/automod", "/features/image-moderation"],
    "Publish a member-facing summary": ["/docs/appeals", ["/stoat-privacy", "See how Stoat bots use your data"]],
  },
  "/guides/how-to-review-warnings-cases-and-appeals": {
    "Collect the complete context": ["/features/moderation-cases", "/guides/how-to-set-up-moderation-logs-on-stoat"],
    "Review proportionately": ["/docs/warnings-and-cases", "/guides/how-to-create-a-stoat-moderation-policy"],
    "After an accepted appeal": ["/docs/appeals", "/docs/moderation-actions"],
  },
  "/guides/how-to-set-up-moderation-logs-on-stoat": {
    "Prepare the channel": ["/docs/permissions"],
    "Configure and test": ["/docs/logging-and-exclusions", "/docs/troubleshooting/bot-not-responding"],
    "Know what exclusions mean": ["/docs/automod", "/features/moderation-cases"],
  },
  "/guides/how-to-list-and-advertise-a-stoat-server": {
    "Meet eligibility": ["/docs/discovery", "/docs/install-stoatmod"],
    "Write the listing": [["/discovery/advertise", "List your server for free"], ["/discovery", "Discover more servers"]],
    "Maintain visibility": ["/guides/how-to-moderate-a-stoat-server", "/features/moderation-statistics"],
  },
  "/guides/stoat-server-moderation-checklist": {
    "Access and permissions": ["/docs/permissions", "/docs/dashboard"],
    "Protection policy": ["/guides/how-to-stop-spam-and-mass-mentions-on-stoat", "/guides/how-to-block-external-links-on-stoat", "/guides/how-to-protect-a-stoat-server-from-raids"],
    "Accountability": ["/guides/how-to-set-up-moderation-logs-on-stoat", "/docs/warnings-and-cases"],
    "Operations and review": ["/guides/how-to-review-warnings-cases-and-appeals", "/docs/troubleshooting"],
  },
  "/docs/server-applications": {
    "Who can configure and review": ["/docs/permissions", "/docs/dashboard"],
    "Channel visibility and roles": ["/docs/automatic-roles", "/guides/how-to-configure-automatic-roles-on-stoat"],
    "Form and embed settings": ["/guides/how-to-set-up-server-applications"],
    "CAPTCHA checks": ["/features/join-protection"],
    "Review and notifications": ["/docs/logging-and-exclusions"],
    "Recover from delivery or permission failures": ["/docs/troubleshooting"],
  },
  "/docs/getting-started": {
    "Start from a ready installation": ["/docs/install-stoatmod"],
    "Your first 20 minutes": ["/docs/permissions", "/docs/automod", "/docs/logging-and-exclusions"],
    "What the private dashboard unlocks": ["/docs/dashboard", "/docs/server-applications", "/docs/discovery"],
    "Leave the quickstart with evidence": ["/guides/how-to-set-up-stoatmod", "/guides/how-to-moderate-a-stoat-server", "/guides/how-to-list-and-advertise-a-stoat-server"],
  },
  "/docs/install-stoatmod": {
    "Use the official hosted bot": [["/compare", "See how we compare to other bots"], ["/stoat-bots", "Find more Stoat bots"], "/security"],
    "Installation sequence": ["/docs/permissions", "/docs/troubleshooting/bot-not-responding"],
    "Installation handoff": ["/docs/getting-started", "/guides/how-to-set-up-stoatmod"],
  },
  "/docs/permissions": {
    "Role hierarchy": ["/docs/troubleshooting/role-hierarchy"],
    "Log-channel access": ["/docs/logging-and-exclusions", "/guides/how-to-set-up-moderation-logs-on-stoat"],
    "Audit and recovery": ["/docs/commands", "/docs/troubleshooting"],
  },
  "/docs/commands": {
    "Server applications": ["/guides/how-to-set-up-server-applications"],
    "General commands": ["/docs/dashboard", "/docs/troubleshooting/bot-not-responding"],
    "Moderation commands": ["/docs/moderation-actions", "/docs/warnings-and-cases", "/docs/appeals"],
    "Protection and configuration commands": ["/features/spam-protection", "/features/link-protection", "/features/join-protection", "/features/image-moderation"],
    "Roles and logging": ["/docs/automatic-roles", "/docs/logging-and-exclusions"],
  },
  "/docs/automod": {
    "Begin with the default policy": ["/features/automod", "/guides/how-to-create-a-stoat-moderation-policy"],
    "Configure each protection": ["/guides/how-to-stop-spam-and-mass-mentions-on-stoat", "/guides/how-to-block-external-links-on-stoat", "/guides/how-to-protect-a-stoat-server-from-raids", "/features/image-moderation"],
    "Scope and exemptions": ["/docs/logging-and-exclusions"],
  },
  "/docs/warnings-and-cases": {
    "Default escalation": ["/docs/moderation-actions", "/guides/how-to-create-a-stoat-moderation-policy"],
    "Create and inspect records": ["/features/moderation-cases", "/docs/dashboard"],
    "Removal and reversal": ["/docs/appeals"],
    "Record quality": ["/guides/how-to-review-warnings-cases-and-appeals"],
  },
  "/docs/moderation-actions": {
    "Commands": ["/docs/commands"],
    "Pre-action checks": ["/docs/permissions", "/docs/troubleshooting/role-hierarchy"],
    "Post-action checks": ["/docs/warnings-and-cases", "/docs/troubleshooting"],
  },
  "/docs/appeals": {
    "Member submission": ["/features/appeals"],
    "Moderator decision": ["/guides/how-to-review-warnings-cases-and-appeals", "/docs/dashboard"],
    "Verify the reversal": ["/docs/moderation-actions", "/docs/warnings-and-cases"],
    "Not covered by this portal": ["/guides/how-to-report-scams-and-appeal-global-bans-on-stoat"],
  },
  "/docs/automatic-roles": {
    "Add and review roles": ["/guides/how-to-configure-automatic-roles-on-stoat", "/features/automatic-roles"],
    "Permission requirements": ["/docs/permissions", "/docs/troubleshooting/role-hierarchy"],
    "Test the result": ["/docs/server-applications"],
  },
  "/docs/logging-and-exclusions": {
    "Choose the log channel": ["/guides/how-to-set-up-moderation-logs-on-stoat"],
    "Control moderation scope": ["/docs/automod", "/features/link-protection"],
    "Server changes in the log channel": ["/docs/permissions"],
    "Understand the boundary": ["/privacy", "/security"],
  },
  "/docs/dashboard": {
    "Access requirements": ["/docs/permissions"],
    "Login sequence": ["/docs/troubleshooting/bot-not-responding"],
    "Dashboard areas": ["/features/moderation-statistics", "/features/moderation-cases", "/docs/server-applications", "/docs/discovery"],
  },
  "/docs/discovery": {
    "Eligibility": ["/docs/install-stoatmod", "/docs/dashboard"],
    "Listing requirements": ["/guides/how-to-list-and-advertise-a-stoat-server", "/discovery/advertise"],
    "After review": [["/discovery", "Discover more servers"]],
  },
  "/docs/troubleshooting": {
    "Fast diagnostic order": ["/status", "/docs/troubleshooting/bot-not-responding"],
    "Common causes": ["/docs/troubleshooting/role-hierarchy", "/docs/permissions", "/docs/logging-and-exclusions"],
  },
  "/docs/troubleshooting/role-hierarchy": {
    "Symptoms": ["/docs/moderation-actions", "/guides/how-to-configure-automatic-roles-on-stoat"],
    "Resolution": ["/docs/permissions"],
  },
  "/docs/troubleshooting/bot-not-responding": {
    "Basic checks": ["/status", "/docs/permissions", "/docs/commands"],
    "If a response appears but nothing changes": ["/docs/troubleshooting/role-hierarchy"],
    "Escalate with evidence": ["/docs/troubleshooting"],
  },
};
