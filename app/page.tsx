import Header from "@/components/Header";
import Effects from "@/components/Effects";
import {
  Hero,
  TrustStrip,
  Marquee,
  Services,
  Approach,
  Why,
  Industries,
  About,
  CtaBand,
  Contact,
  Footer,
} from "@/components/Sections";

export default function Page() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <TrustStrip />
        <Marquee />
        <Services />
        <Approach />
        <Why />
        <Industries />
        <About />
        <CtaBand />
        <Contact />
      </main>
      <Footer />
      <Effects />
    </>
  );
}
