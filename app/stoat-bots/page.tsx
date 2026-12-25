import { Breadcrumbs } from "../Breadcrumbs";
import { JsonLd } from "../JsonLd";
import { ExploreMore } from "../ExploreMore";
import { PublicFooter } from "../PublicFooter";
import { PublicPageHeading } from "../PublicPageHeading";
import { SiteNav } from "../SiteNav";
import { breadcrumbSchema, organizationSchema, webPageSchema, websiteSchema } from "../lib/schema";
import { buildMetadata } from "../lib/seo";
import { siteConfig } from "../lib/site-config";
import layout from "../compare/Compare.module.css";
import styles from "./StoatBots.module.css";

type Bot = { name: string; id: string; servers: number; summary: string; more?: { href: string; label: string } };
type Group = { id: string; label: string; title: string; intro: string; bots: Bot[] };

// Server counts are StoatBoard's figures on the date shown on the page. Bots are listed by that count within each
// group, Stoatmod included, so the order isn't ours to pick.
const groups: Group[] = [
  {
    id: "moderation",
    label: "Moderation",
    title: "Moderation bots for Stoat",
    intro: "These bots help your team deal with spam, rule breaking and raids. Most servers only need one as their main moderation bot.",
    bots: [
      { name: "AutoMod", id: "01FHGJ3NPP7XANQQH8C2BE44ZY", servers: 9673, summary: "An open-source moderation bot with a web dashboard, word filter, antispam, logging and reaction roles.", more: { href: "/compare#rank-automod", label: "See the comparison" } },
      { name: "Auttaja", id: "01HBQ5YTZ17GX9PAH87Q8SBNYE", servers: 1209, summary: "A multipurpose bot with moderation, moderator and message logs, reaction roles and a counting game." },
      { name: "Kuma", id: "01KSQCGBPB79E4V5W6RG6VA7YC", servers: 1200, summary: "An all-in-one bot with strong raid protection, content filters, cases and appeals, plus feeds and bridging.", more: { href: "/compare#rank-kuma", label: "See the comparison" } },
      { name: "Stoatmod", id: siteConfig.botId, servers: 164, summary: "An open-source moderation bot whose AI looks at what messages mean, with spam protection, image checks, cases, appeals and a dashboard.", more: { href: "/features", label: "See Stoatmod's features" } },
      { name: "varden", id: "01M4K1F64MGNYPE67G5VGT2RTY", servers: 24, summary: "A newer moderation bot built for Stoat, with a web dashboard for your moderation team." },
    ],
  },
  {
    id: "roles-and-logs",
    label: "Roles and logs",
    title: "Role and logging bots",
    intro: "Let members pick their own roles, keep a record of what happens in your server and save the best messages.",
    bots: [
      { name: "Roles", id: "01G9XW2NR0QBH5SD3RMDX7VWDB", servers: 4755, summary: "Creates messages that give members a role when they react. Its source code is public." },
      { name: "Logger", id: "01H302WEK18E6F06NXW3ZF1JQ4", servers: 1126, summary: "A dedicated logging bot that keeps moderators informed about server activity." },
      { name: "Log_It", id: "01J4Q9DS6CV4DNCW6AZRMV349A", servers: 865, summary: "Logs your server's events so you can keep track of what's happening." },
      { name: "Starboard", id: "01H2Y6PWF5HG5KC1TQ6E6V0XBB", servers: 663, summary: "Shows off your community's favourite messages in a starboard channel." },
    ],
  },
  {
    id: "music",
    label: "Music",
    title: "Music bots for Stoat",
    intro: "Play music together in a voice channel.",
    bots: [
      { name: "Remix", id: "01FVB28WQ9JHMWK8K7RD0F0VCW", servers: 11424, summary: "An open-source music bot, and the most widely added bot on this page." },
      { name: "PHLASH", id: "01GEJRAVCNV8VZNESKYKZG7ZNK", servers: 2842, summary: "Queues songs from YouTube and SoundCloud, plays livestreams and radio, and can apply filters to a song." },
      { name: "Mixtape", id: "01G1FWP967RE2MBFSQW506EJ4V", servers: 587, summary: "A simple music bot for playing your favourite songs." },
    ],
  },
  {
    id: "fun",
    label: "Levels, games and roleplay",
    title: "Levelling, game and roleplay bots",
    intro: "Give people more to do, from ranks and dice rolls to writing in character.",
    bots: [
      { name: "Masquerade", id: "01H3N2N26KYV4626V4ZEZYKHT8", servers: 3480, summary: "Lets members send messages with a different name, avatar and colour." },
      { name: "Titan", id: "01HZDQX5YRHN66KW6BFKVP1SSX", servers: 3243, summary: "Lets members chat and roleplay as different profiles, with imports from Tupperbox and PluralKit." },
      { name: "AutoDice", id: "01KHB7M1ETS332GBQVXPYH58K2", servers: 1387, summary: "Rolls dice for tabletop games and roleplay." },
      { name: "bronx", id: "01FZB4GBHDVYY6KT8JH4RBX4KR", servers: 944, summary: "An entertainment bot with an economy, games, counting and levels, plus light moderation tools.", more: { href: "/compare#rank-bronx", label: "See the comparison" } },
      { name: "Revel", id: "01GXE5E6GREMFK2TSEZK4Y33HG", servers: 944, summary: "A levelling bot that rewards people for taking part." },
      { name: "Level", id: "01JD5XY5Q11YEDZH68P3JFQK8H", servers: 923, summary: "Adds ranks and levels so you can see who's the most active." },
    ],
  },
  {
    id: "feeds",
    label: "Feeds and bridges",
    title: "Feed and bridge bots",
    intro: "Bring posts from other places into your server, or link it with a community on another platform.",
    bots: [
      { name: "bolt", id: "01G1Y9M6G254VWBF41W3N5DQY5", servers: 3710, summary: "Connects communities across different chat platforms." },
      { name: "Reddit", id: "01GA9PC742D72BM6CNDNXS3X7D", servers: 1037, summary: "Automatically sends new posts from the subreddits and Reddit users you follow." },
      { name: "AutoFeeds", id: "01HZNFJK4C23AJE95JWY0JXB18", servers: 655, summary: "Posts updates from RSS, Atom and JSON feeds, such as YouTube channels, blogs and podcasts." },
      { name: "BlueSky", id: "01JNWEAV5NZ0PSXK67SMF7GTSC", servers: 510, summary: "Sends new posts from the Bluesky accounts you choose to a channel." },
    ],
  },
];

const allBots = groups.flatMap((group) => group.bots);
const profileUrl = (bot: Bot) => `https://stoat.chat/bot/${bot.id}`;
const formatCount = (value: number) => value.toLocaleString("en-GB");

const seo = {
  title: "Stoat Bots: 22 Bots to Add to Your Stoat Server",
  description: "Find a bot for your Stoat (formerly Revolt) server: moderation, music, reaction roles, logging, levels, roleplay and feeds, with a link to add each one.",
  path: "/stoat-bots",
  modifiedTime: "2026-12-24T00:00:00+00:00",
};

export const metadata = buildMetadata({ title: seo.title, description: seo.description, path: seo.path });

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    organizationSchema(),
    websiteSchema(),
    {
      ...webPageSchema({ title: seo.title, description: seo.description, path: seo.path, type: "CollectionPage" }),
      dateModified: seo.modifiedTime,
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: allBots.length,
        itemListElement: allBots.map((bot, index) => ({ "@type": "ListItem", position: index + 1, name: bot.name, url: profileUrl(bot) })),
      },
    },
    breadcrumbSchema([{ name: siteConfig.name, path: "/" }, { name: "Stoat bots", path: seo.path }]),
  ],
};

const contents = [...groups.map(({ id, label }) => [id, label] as const), ["add-a-bot", "How to add a bot"] as const, ["questions", "Common questions"] as const];

export default function StoatBotsPage() {
  return (
    <main className={layout.page}>
      <JsonLd data={schema} />
      <SiteNav />
      <Breadcrumbs items={[{ name: siteConfig.name, path: "/" }, { name: "Stoat bots", path: seo.path }]} />
      <PublicPageHeading
        compact
        eyebrow="Bot list"
        title="Stoat bots for every kind of server."
        description="Find moderation, music, role, levelling and feed bots for Stoat, the chat app formerly called Revolt. Every bot links to its official Stoat profile."
        action={{ href: "/compare", label: "Compare moderation bots" }}
      />

      <div className={layout.layout}>
        <aside className={layout.toc} aria-label="On this page">
          <strong>On this page</strong>
          {contents.map(([id, label], index) => <a key={id} href={`#${id}`}><span>{String(index + 1).padStart(2, "0")}</span>{label}</a>)}
        </aside>

        <article className={layout.article}>
          <div className={layout.disclosure}>
            <strong>We make Stoatmod, one of the bots on this page.</strong>
            <p>Each section is ordered by how many servers use the bot, including ours. Server counts come from StoatBoard on 24 December 2026. We haven&apos;t tested every bot here, so read its profile and check the permissions it asks for before you add it.</p>
          </div>

          {groups.map((group) => (
            <section className={layout.section} id={group.id} key={group.id}>
              <h2>{group.title}</h2>
              <p>{group.intro}</p>
              <ul className={styles.botList}>
                {group.bots.map((bot) => {
                  const ours = bot.id === siteConfig.botId;
                  return (
                    <li className={`${styles.bot} ${ours ? styles.ours : ""}`} key={bot.id}>
                      {ours && <small className={styles.badge}>Our bot</small>}
                      <div className={styles.botHead}><h3>{bot.name}</h3><span>{formatCount(bot.servers)} servers</span></div>
                      <p>{bot.summary}</p>
                      <div className={styles.links}>
                        <a href={profileUrl(bot)} target="_blank" rel="noopener noreferrer" aria-label={`Add ${bot.name} on Stoat`}>Add on Stoat <span aria-hidden="true">↗</span></a>
                        {bot.more && <a href={bot.more.href}>{bot.more.label}</a>}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}

          <section className={layout.section} id="add-a-bot">
            <h2>How to add a bot to your Stoat server</h2>
            <ol className={styles.steps}>
              <li>Open the bot&apos;s Stoat profile from this page and sign in to Stoat.</li>
              <li>Choose the server you want to add it to. You need permission to manage that server.</li>
              <li>Give the bot a role with only the permissions it needs. A moderation bot&apos;s role must sit above the members it moderates.</li>
              <li>Try one command in a private channel before you rely on it.</li>
            </ol>
          </section>

          <section className={`${layout.section} ${styles.faq}`} id="questions">
            <h2>Common questions about Stoat bots</h2>
            <h3>Which moderation bot should I use on Stoat?</h3>
            <p>It depends on what your server needs. AutoMod is the most widely used and covers the basics, Kuma is strongest on raids, and Stoatmod is built to understand what messages mean and give members a way to appeal. <a href="/compare">Our comparison scores them side by side.</a></p>
            <h3>Do Revolt bots work on Stoat?</h3>
            <p>Stoat is the new name for Revolt, so it&apos;s the same platform. Some bots still say Revolt in their descriptions.</p>
            <h3>Do Discord bots work on Stoat?</h3>
            <p>No. A bot has to be built for Stoat. Some bots, such as Kuma, run on both, and bridge bots can link a Stoat server with another platform.</p>
            <h3>What can a bot see in my server?</h3>
            <p>A bot can usually read messages in every channel it has access to, so check who runs it and what it keeps. <a href="/stoat-privacy">We looked at how several Stoat bots use your data.</a></p>
            <h3>How do I get my bot listed here?</h3>
            <p>Send its public Stoat profile and a short description to <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.</p>
          </section>
        </article>
      </div>
      <ExploreMore current="/stoat-bots" />
      <PublicFooter description="Stoat automod, moderation statistics and accountable protection for healthier communities." />
    </main>
  );
}
