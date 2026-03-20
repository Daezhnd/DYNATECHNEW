import ScrollProgress   from "@/components/ui/ScrollProgress";
import Preloader        from "@/components/ui/Preloader";
import Header           from "@/components/ui/Header";
import Footer           from "@/components/ui/Footer";
import CustomCursor     from "@/components/ui/CustomCursor";
import BackToTop        from "@/components/ui/BackToTop";
import SectionCurve     from "@/components/ui/SectionCurve";
import Hero             from "@/components/sections/Hero";
import About            from "@/components/sections/About";
import Vision           from "@/components/sections/Vision";
import MarqueeBrands    from "@/components/sections/MarqueeBrands";
import ScrollDivider    from "@/components/sections/ScrollDivider";
import LocationWrapper  from "@/components/sections/LocationWrapper";
import Infrastructure   from "@/components/sections/Infrastructure";
import MasterPlan       from "@/components/sections/MasterPlan";
import ProjectFilms     from "@/components/sections/ProjectFilms";
import AvailableLand    from "@/components/sections/AvailableLand";
import Investment       from "@/components/sections/Investment";
import Contact          from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Preloader />
      <ScrollProgress />
      <Header />
      <CustomCursor />
      <main className="site-canvas">
        <Hero />
        <SectionCurve />
        <About />
        <SectionCurve flip />
        <Vision />
        <SectionCurve />
        <MarqueeBrands />
        <ScrollDivider />
        <SectionCurve flip />
        <LocationWrapper />
        <SectionCurve />
        <Infrastructure />
        <SectionCurve flip />
        <MasterPlan />
        <SectionCurve />
        <ProjectFilms />
        <SectionCurve flip />
        <AvailableLand />
        <SectionCurve flip />
        <Investment />
        <SectionCurve />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
