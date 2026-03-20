import ScrollProgress          from "@/components/ui/ScrollProgress";
import Preloader               from "@/components/ui/Preloader";
import Header                  from "@/components/ui/Header";
import Footer                  from "@/components/ui/Footer";
import CustomCursor            from "@/components/ui/CustomCursor";
import BackToTop               from "@/components/ui/BackToTop";
import SectionCurve            from "@/components/ui/SectionCurve";
import Hero                    from "@/components/sections/Hero";
import About                   from "@/components/sections/About";
import Vision                  from "@/components/sections/Vision";
import MarqueeBrands           from "@/components/sections/MarqueeBrands";
import ScrollDivider           from "@/components/sections/ScrollDivider";
import LocationWrapper         from "@/components/sections/LocationWrapper";
import LogisticsConnectivity   from "@/components/sections/LogisticsConnectivity";
import IntermodalAdvantage     from "@/components/sections/IntermodalAdvantage";
import Infrastructure          from "@/components/sections/Infrastructure";
import MasterPlan              from "@/components/sections/MasterPlan";
import ProjectFilms            from "@/components/sections/ProjectFilms";
import AvailableLand           from "@/components/sections/AvailableLand";
import Investment              from "@/components/sections/Investment";
import Downloads               from "@/components/sections/Downloads";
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

        {/* 3. Why Dynatech Sur */}
        <Vision />
        <SectionCurve />

        {/* 4. Strategic Location */}
        <LocationWrapper />
        <SectionCurve flip />

        {/* 5. Logistics & Market Connectivity */}
        <LogisticsConnectivity />
        <SectionCurve />

        {/* 6. Intermodal Advantage */}
        <IntermodalAdvantage />
        <SectionCurve flip />

        {/* 7. Industrial Ecosystem */}
        <MarqueeBrands />
        <ScrollDivider />
        <SectionCurve />

        {/* 8. Infrastructure */}
        <Infrastructure />
        <SectionCurve flip />

        {/* 9. Master Plan */}
        <MasterPlan />
        <SectionCurve />

        {/* 10. Project Films */}
        <ProjectFilms />
        <SectionCurve flip />

        {/* 11. Available Land */}
        <AvailableLand />
        <SectionCurve flip />

        {/* 12. Investment Opportunity */}
        <Investment />
        <SectionCurve />

        {/* 13. Downloads */}
        <Downloads />
        <SectionCurve flip />

        {/* 14. Contact */}
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
