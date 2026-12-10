import { ProgressRail } from "@/components/ProgressRail";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { ProofBar } from "@/components/sections/ProofBar";
import { Skills } from "@/components/sections/Skills";
import { Timeline } from "@/components/sections/Timeline";
import { projects } from "@/content/projects";

export default function Home() {
  const windowProjects = projects.filter((project) => project.media.length > 0);

  return (
    <>
      <ProgressRail />
      <Hero windowProjects={windowProjects} />
      <ProofBar />
      <About />
      <FeaturedProjects />
      <Skills />
      <Timeline />
      <Contact />
      <Footer />
    </>
  );
}
