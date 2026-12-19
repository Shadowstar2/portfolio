import PageHeading from '../components/PageHeading.jsx';
import StackGrid from '../components/StackGrid.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import site from '../data/site.json';

export default function About() {
  return <>
    <PageHeading crumb="About / 01" title="Ideas into working systems.">Independent software projects, technical experiments, and notes on what I learn along the way.</PageHeading>
    <section className="border-t border-line py-8">
      <SectionHeading title="How I work" note="Approach / practice"/>
      <p className="mb-9 max-w-3xl text-sm leading-7 text-slate-400">{site.profile.about}</p>
      <SectionHeading title="Tools I Use" note="Languages / platforms / workflow"/>
      <div className="mb-10"><StackGrid columns={site.stack}/></div>
    </section>
  </>;
}
