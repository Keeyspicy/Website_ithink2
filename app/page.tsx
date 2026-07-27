import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import Services from "@/components/site/Services";
import Process from "@/components/site/Process";
import Booking from "@/components/site/Booking";
import SiteFooter from "@/components/site/SiteFooter";

export default function Home() {
  return (
    <>
      {/* Page-wide ambient glow */}
      <div className="aurora" aria-hidden />

      <Navbar />

      <main>
        {/* 1 — Hero */}
        <Hero />

        {/* 2 — Services */}
        <Services />

        {/* 3 — How it works */}
        <Process />

        {/* 4 — Booking / strategy call */}
        <Booking />
      </main>

      {/* 5 — Footer */}
      <SiteFooter />
    </>
  );
}
