import { Contact } from "@/components/Contact";
import { EducationAndCerts } from "@/components/EducationAndCerts";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";

export default function Home() {
  return (
    <>
      <Hero />
      <Skills />
      <Projects />
      <EducationAndCerts />
      <Contact />
    </>
  );
}
