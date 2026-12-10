import { CLASSES } from '../data/classes';
import { CLASS_LINKS } from '../data/classes/links';

const INFO = new Map<string, { title: string; courseTitle: string }>();
for (const c of CLASSES) for (const u of c.units) for (const l of u.lessons) INFO.set(l.id, { title: l.title, courseTitle: c.title });

/** The class lessons a map tile links to, grouped by class. */
export function classLinkGroups(id: string) {
  const groups: { courseTitle: string; lessons: { id: string; title: string }[] }[] = [];
  for (const lid of CLASS_LINKS[id] ?? []) {
    const info = INFO.get(lid);
    if (!info) continue;
    let g = groups.find((x) => x.courseTitle === info.courseTitle);
    if (!g) groups.push((g = { courseTitle: info.courseTitle, lessons: [] }));
    g.lessons.push({ id: lid, title: info.title });
  }
  return groups;
}

/** "Go deeper in the … class" card: links from a map tile to the matching class lessons. */
export function ClassLinks({ id }: { id: string }) {
  const groups = classLinkGroups(id);
  if (!groups.length) return null;
  return (
    <nav className="card stack class-links-card" aria-label="Go deeper in the classes">
      {groups.map((g) => (
        <div key={g.courseTitle} className="stack" style={{ gap: 8 }}>
          <h3>Go deeper in the {g.courseTitle} class</h3>
          <ul className="class-links">
            {g.lessons.map((l) => <li key={l.id}><a href={`#class/${l.id}`}>{l.title}</a></li>)}
          </ul>
        </div>
      ))}
    </nav>
  );
}
