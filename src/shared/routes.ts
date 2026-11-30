/** The real pages of the site. The usher only ever suggests routes from this list. */
export interface SiteRoute {
  path: string;
  label: string;
  /** Words a lost visitor might have typed when they meant this page. */
  aliases: readonly string[];
}

export const SITE_ROUTES: readonly SiteRoute[] = [
  { path: '/', label: 'Home (the box office)', aliases: ['home', 'index', 'main', 'start', 'lobby', 'box-office'] },
  { path: '/programme/', label: 'Programme (what is on)', aliases: ['programme', 'program', 'shows', 'schedule', 'events', 'tickets', 'whats-on', 'plays', 'season'] },
  { path: '/about/', label: 'About the theatre', aliases: ['about', 'about-us', 'team', 'contact', 'info', 'history', 'story', 'who'] },
  { path: '/credits/', label: 'Credits and disclosure', aliases: ['credits', 'credit', 'thanks', 'license', 'licence', 'ai', 'disclosure', 'cast', 'crew'] },
];
