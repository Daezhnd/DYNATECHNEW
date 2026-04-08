import ScrollProgress          from "@/components/ui/ScrollProgress";
import Preloader               from "@/components/ui/Preloader";
import Header                  from "@/components/ui/Header";
import Footer                  from "@/components/ui/Footer";
import CustomCursor            from "@/components/ui/CustomCursor";
import BackToTop               from "@/components/ui/BackToTop";
import SectionCurve            from "@/components/ui/SectionCurve";
import Hero                    from "@/components/sections/Hero";
import About                   from "@/components/sections/About";
import LocationWrapper         from "@/components/sections/LocationWrapper";
import Infrastructure          from "@/components/sections/Infrastructure";
import MasterPlan              from "@/components/sections/MasterPlan";
import ProjectFilms            from "@/components/sections/ProjectFilms";
import AvailableLand           from "@/components/sections/AvailableLand";
import Contact                 from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Preloader />
      <ScrollProgress />
      <Header />
      <CustomCursor />
      <main className="site-canvas">
        {/* 1. Hero */}
        <Hero />
        <SectionCurve />

        {/* 2. About the Park */}
        <About />
        <SectionCurve flip />

        {/* 3. Strategic Location */}
        <LocationWrapper />
        <SectionCurve flip />

        {/* 4. Infrastructure */}
        <Infrastructure />
        <SectionCurve flip />

        {/* 5. Master Plan */}
        <MasterPlan />
        <SectionCurve />

        {/* 6. Project Films */}
        <ProjectFilms />
        <SectionCurve flip />

        {/* 7. Available Land */}
        <AvailableLand />
        <SectionCurve flip />

        {/* 8. Contact */}
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
