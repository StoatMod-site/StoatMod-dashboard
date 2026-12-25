import styles from "./ExploreMore.module.css";

const destinations = [
  { href: "/discovery", title: "Discover more servers", description: "Find a Stoat community to join, sorted by topic." },
  { href: "/compare", title: "See how we compare to other bots", description: "Stoatmod and other moderation bots, scored side by side." },
  { href: "/stoat-bots", title: "Find more Stoat bots", description: "Bots for music, roles, levelling, games and more." },
  { href: "/discovery/advertise", title: "List your server for free", description: "Help new members find your community." },
  { href: "/features", title: "See what Stoatmod can do", description: "Automod, spam protection, cases, appeals and more." },
];

/** Links to the rest of the site, shown near the end of a page. `current` is the page's own path, which is left out. */
export function ExploreMore({ current, inset = false }: { current: string; inset?: boolean }) {
  return (
    <nav className={`${styles.explore}${inset ? ` ${styles.inset}` : ""}`} aria-labelledby="explore-more">
      <h2 id="explore-more">Explore more</h2>
      <ul>{destinations.filter((item) => item.href !== current).slice(0, 4).map((item) => (
        <li key={item.href}><a href={item.href}><strong>{item.title}</strong><span>{item.description}</span></a></li>
      ))}</ul>
    </nav>
  );
}
