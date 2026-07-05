import { Clinic } from "@/components/clinic";
import { Cta } from "@/components/cta";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Specialties } from "@/components/specialties";
import { Testimonials } from "@/components/testimonials";
import { JsonLd } from "@/components/json-ld";

export default function Home() {
  return (
    <>
      <JsonLd />
      <Header />
      <main>
        <Hero />
        <Specialties />
        <Clinic />
        <Testimonials />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
