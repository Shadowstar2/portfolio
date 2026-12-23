import PageHeading from '../components/PageHeading';
import SectionHeading from '../components/SectionHeading';
import ToolsIUse from '../components/ToolsIUse';

export default function About() {
  return <>
    <PageHeading crumb="About / 01" title="Ideas into working systems.">Independent software projects, technical experiments, and notes on what I learn along the way.</PageHeading>
    <section className="border-t border-line py-8">
      <SectionHeading title="How I work" note="Approach / practice"/>
      <p className="mb-9 max-w-3xl text-sm leading-7 text-slate-400">I'm Yang, also known as ShadowstarDev and as Shadowstar_2 in Minecraft. I enjoy taking a question from a rough idea to something I can run, inspect, and improve. I work independently, learning the tools a project needs and breaking bigger problems into small experiments. I track progress through incremental GitHub commits, use Python and Google Colab to explore simulations, and build web and edge software to turn useful ideas into working tools. My interests range from practical server utilities to exploratory research; across both, I value clear explanations, testable assumptions, and steady iteration.</p>
      <SectionHeading title="Tools I Use" note="Languages / platforms / workflow"/>
      <div className="mb-10"><ToolsIUse /></div>
    </section>
  </>;
}


