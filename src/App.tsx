import { Footer } from '@/sections/Footer';
import { Header } from '@/sections/Header';
import { Hero } from '@/sections/Hero';
import { HowItWorks } from '@/sections/HowItWorks';
import { Catalog } from '@/sections/Catalog';
import { Contact } from '@/sections/Contact';

export function App() {
  return (
    <>
      <a href="#conteudo" className="skip-link">
        Ir para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <HowItWorks />
        <Catalog />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
