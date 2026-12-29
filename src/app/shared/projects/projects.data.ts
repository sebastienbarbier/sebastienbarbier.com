export interface Project {
  slug: string;
  name: string;
  date: string;
  summary: string;
}

/** Current projects only. Used by the home page and the Projects page, in this order. */
export const PROJECTS: Project[] = [
  {
    slug: 'shellui',
    name: 'Shellui',
    date: 'Since 2026',
    summary: 'An open-source platform with shared navigation, sign-in, administration, and storage for your web apps.',
  },
  {
    slug: 'seven23',
    name: 'Seven23',
    date: 'Since 2011',
    summary: 'An open-source, end-to-end encrypted budget app to track personal expenses, with privacy by design.',
  },
];
