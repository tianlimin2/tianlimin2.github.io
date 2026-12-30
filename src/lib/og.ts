import { getPosts, getProfile, getResearch, plain } from './data';

export interface OgPage {
  key: string;
  label: string;
  title: string;
  subtitle: string;
}

/** Every page that gets its own 1200×630 share image (generated in CI). */
export async function getOgPages(): Promise<OgPage[]> {
  const profile = await getProfile();
  const research = await getResearch();
  const posts = await getPosts();

  const base: OgPage[] = [
    { key: 'home', label: profile.position, title: profile.name, subtitle: plain(profile.tagline) },
    { key: 'research', label: 'Research', title: 'Research projects', subtitle: `What ${profile.name} is working on.` },
    { key: 'publications', label: 'Publications', title: 'Publications', subtitle: 'Papers, preprints and theses — with BibTeX.' },
    { key: 'cv', label: 'Curriculum Vitae', title: 'Curriculum Vitae', subtitle: `${profile.position}, ${profile.affiliation}` },
    { key: 'blog', label: 'Blog', title: 'Writing', subtitle: 'Notes on research, methods and academic life.' },
    { key: 'now', label: '/now', title: 'What I’m doing now', subtitle: 'Current projects, reading and whereabouts.' },
    { key: 'about', label: 'About', title: `About ${profile.name}`, subtitle: profile.bio },
  ];

  return [
    ...base,
    ...research.map((r) => ({ key: `research/${r.id}`, label: 'Research', title: r.data.title, subtitle: r.data.summary })),
    ...posts.map((p) => ({ key: `blog/${p.id}`, label: 'Blog', title: p.data.title, subtitle: p.data.description })),
  ];
}
