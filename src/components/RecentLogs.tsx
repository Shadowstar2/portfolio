import { Link } from 'react-router-dom';
import { getEntryHref, useChangelog } from '../lib/changelog';
import LogList from './LogList';
import SectionHeading from './SectionHeading';

const HOME_LOG_LIMIT = 12;

export default function RecentLogs() {
  const { entries } = useChangelog();
  const visibleEntries = entries.slice(0, HOME_LOG_LIMIT);

  return (
    <section className="border-t border-line py-9">
      <SectionHeading
        title="Recent logs"
        action={
          <Link
            className="font-mono text-[9px] uppercase tracking-wider text-slate-400 transition-colors hover:text-white"
            to="/changelog"
          >
            Show more ({entries.length}) →
          </Link>
        }
      />
      <LogList items={visibleEntries} projectHref={getEntryHref} />
    </section>
  );
}
