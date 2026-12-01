import SceneLoader from "@/components/SceneLoader";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import FilmStrip from "@/components/FilmStrip";
import Disciplines from "@/components/Disciplines";
import Work from "@/components/Work";
import Contact from "@/components/Contact";

export default function Page() {
  return (
    <>
      <SceneLoader />
      <Nav />
      <main>
        <Hero />
        <FilmStrip />
        <Disciplines />
        <Work />
        <Contact />
      </main>
    </>
  );
}
