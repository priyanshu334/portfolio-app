import About from "@/components/About";
import Hero from "@/components/Hero";
import Projects from "@/components/projects";
import Skills from "@/components/skills";

export default function Home(){
  return (
    <main>
      <Hero/>
      <About/>
      <Skills/>
      <Projects/>
    </main>
  )
}