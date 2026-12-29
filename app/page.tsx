import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Turn from "@/components/Turn";
import Work from "@/components/Work";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Cursor from "@/components/Cursor";
import Backdrop from "@/components/Backdrop";
import Slides from "@/components/Slides";

export default function Page() {
  return (
    <>
      <Backdrop />
      <Cursor />
      <Slides />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Turn />
        <Work />
        <Education />
        <Contact />
      </main>
    </>
  );
}
