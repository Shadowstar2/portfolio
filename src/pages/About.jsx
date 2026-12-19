import PageHeading from '../components/PageHeading.jsx';
import StackGrid from '../components/StackGrid.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import site from '../data/site.json';
export default function About() {
  return <><PageHeading crumb="Notes / About" title="Learn by making.">A small practice at the intersection of hands-on software and careful questions.</PageHeading><section className="border-t border-line py-8"><SectionHeading title="How I work" note="Method / practice"/><p className="mb-7 max-w-3xl text-sm leading-7 text-slate-400">{site.profile.about}</p><SectionHeading title="Technical stack & domains" note="Current tooling"/><StackGrid columns={site.stack}/></section></>;
}
