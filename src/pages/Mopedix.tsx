import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ParticleBackground from "@/components/ParticleBackground";

const Mopedix = () => {
  return (
    <div className="min-h-screen bg-background relative">
      <ParticleBackground />
      <Navbar />

      <main className="relative z-10 pt-20 md:pt-24">
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-8 max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <a
                href="/"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
              >
                <ArrowLeft size={16} />
                Zpět na úvod
              </a>

              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-8 accent-line" />
                <span className="font-display text-sm tracking-[0.2em] text-primary uppercase">
                  Mopedix
                </span>
              </div>

              <h1 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-8 leading-tight">
                Chtěli stroj, na kterém bude chlap vypadat důstojně. Tak postavili{" "}
                <span className="text-gradient">Mopedix</span>
              </h1>

              <div className="prose prose-invert max-w-none space-y-6 text-muted-foreground leading-relaxed text-base md:text-lg">
                <p>
                  Ve středočeských Zaječicích vznikají elektrické motorky Mopedix.
                  Stejnojmenný český start-up moderní nástupce slavných babet vyvinul
                  sám, ve spolupráci s odborníky z Liberecké technické univerzity.
                  O projektu, který dosud spolykal 6 milionů korun, v podcastu
                  Industrial mluvili „otcové zakladatelé" Jindřich Melichar a Miroslav
                  Špaček.
                </p>

                <p>
                  Úkol zněl jasně. „Chtěli jsme udělat stroj, který bude velký jako
                  motocykl. Bude mít jízdní vlastnosti podobné jako velká motorka.
                  S tím se pojí velká kola a velká světlá výška. To bylo jedno zadání,"
                  popisuje Jindřich Melichar.
                </p>

                <p>
                  Tvůrci také chtěli, aby se na stroj snadno nastupovalo, podobně jako
                  na skútr. „Třetí věc, která byla podstatná, aby to mělo šlapky.
                  A to hned z několika důvodů: ten zásadní je, že když dochází baterie,
                  tak si můžete přišlápnout a dojet k zásuvce. Navíc šlapky stroji
                  dávají úplně nový rozměr. Je tam hravost," dodává Melichar. Jinými
                  slovy: v Zaječicích začali pracovat na mopedu, na kterém i dospělý
                  chlap bude vypadat důstojně.
                </p>

                <p>
                  První prototypy byly hotové v roce 2022. Mopedix získal certifikaci,
                  tedy razítko, že může legálně vyrazit na silnici. Elektrický motocykl
                  se šlapkami uveze dva cestující.
                </p>

                <p>
                  Dojezd výrobce uvádí minimálně 75 kilometrů. Motor v zadním kole dává
                  výkon 4 kW. Rychlost je elektronicky omezená na 45 kilometrů v hodině.
                  K řízení stačí oprávnění skupiny B, tedy řidičák na osobní auta.
                  Vzhledem k homologaci nemusí malý elektrický motocykl procházet STK.
                </p>

                <p className="text-sm border-t border-border pt-6 mt-8">
                  Zdroj:{" "}
                  <a
                    href="https://www.idnes.cz/auto/zpravodajstvi/mopedix-zajecice-elektricka-motorka-start-up.A250506_104309_automoto_iape"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    iDNES.cz
                  </a>
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Mopedix;
