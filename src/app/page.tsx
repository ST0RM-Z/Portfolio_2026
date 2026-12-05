import { getRepositories } from "../lib/github";
import ProjectFilter from "../components/ProjectFilter";
import Nav from "../components/Nav";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Experience from "../components/Experience";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Featured from "../components/Featured";

// Re-fetch the GitHub project list at most once an hour.
export const revalidate = 3600;

export default async function Home() {
  const repos = await getRepositories("ST0RM-Z");

  return (
    <>
      <Nav />
      <main className="min-h-screen bg-background px-6 py-16">
        <div className="max-w-5xl mx-auto">
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Featured />
          <section id="projects" className="scroll-mt-20">
            <h2 className="text-3xl font-bold text-ink text-center mb-12">More on GitHub</h2>
            <ProjectFilter repos={repos} />
          </section>
          <Contact />
          <Footer />
        </div>
      </main>
    </>
  );
}
