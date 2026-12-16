import About from "@/components/About";
import BookingCta from "@/components/BookingCta";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import InsuranceStrip from "@/components/InsuranceStrip";
import Location from "@/components/Location";
import Results from "@/components/Results";
import Reviews from "@/components/Reviews";
import Stats from "@/components/Stats";
import Team from "@/components/Team";
import Treatments from "@/components/Treatments";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-60 focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-brand-dark"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo" tabIndex={-1} className="scroll-mt-20 outline-none">
        <Hero />
        <InsuranceStrip />
        <About />
        <Stats />
        <Treatments />
        <Results />
        <Reviews />
        <BookingCta />
        <Team />
        <Location />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
