import Hero from '../components/Hero';
import About from '../components/About';
import TechStack from '../components/TechStack';
import Projects from '../components/Projects';
import Experience from '../components/Experience';
import GithubStats from '../components/GithubStats';
import Contact from '../components/Contact';

export default function Home() {
  return (
    <main className="flex-grow">
      <Hero />
      <About />
      <TechStack />
      <Projects />
      <Experience />
      <GithubStats />
      <Contact />
    </main>
  );
}
