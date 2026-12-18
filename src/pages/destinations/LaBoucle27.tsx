import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle, ChevronDown, Heart, Plane, Route, Tent, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { usePageTitle } from "../../hooks/usePageTitle";
import { useScrollToTop } from "../../hooks/useScrollToTop";
import { useIsMobile } from "../../hooks/use-mobile";
import CallMeBackCTA from "../../components/CallMeBackCTA";
import CallMeBackPopup from "../../components/CallMeBackPopup";
import LaBoucle27Itinerary from "../../components/destinations/la-boucle27/LaBoucle27Itinerary";
import LaBoucle27WaitlistForm from "../../components/destinations/la-boucle27/LaBoucle27WaitlistForm";
import ShakeoutRunBanner from "../../components/home/ShakeoutRunBanner";
import Footer from "../../components/Footer";
import heroAsset from "@/assets/la-boucle27-desert.jpg.asset.json";
import teamAsset from "@/assets/patrick-katrine-la-boucle.png.asset.json";

const DESTINATION_NAME = "La Boucle de l'Étoile 2027";
const HERO_IMAGE = "/lovable-uploads/la-boucle-hero.jpg";
const BIVOUAC_IMAGE = "/lovable-uploads/la-boucle-bivouac.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: index * 0.08, duration: 0.5, ease: "easeOut" },
  }),
};

const distances = [
  {
    name: "84 km",
    label: "Trek & Trail",
    level: "Tilgængelig · du må gå hele vejen",
    stages: "32 km · 20 km · 32 km",
    elevation: "463 hm",
    text: "To maratoner på tre dage i dit eget tempo. Til dig, der vil opleve ørkenen for første gang.",
  },
  {
    name: "104 km",
    label: "Trail",
    level: "Øvet",
    stages: "32 km · 40 km · 32 km",
    elevation: "692 hm",
    text: "Til dig, der løber trail jævnligt og vil længere ud. Dagen på 40 km er løbets hjerte.",
  },
  {
    name: "126 km",
    label: "Long-Distance Trail",
    level: "Krævende",
    stages: "32 km · 62 km · 32 km",
    elevation: "693 hm",
    text: "Tre maratoner på tre dage — med en etape på 62 km, der tester hovedet lige så meget som benene.",
  },
];

const faqs = [
  {
    q: "Hvilken distance skal jeg vælge, hvis jeg aldrig har løbet i ørkenen?",
    a: "84 km. Den kan gås eller løbes og giver i snit 28 km om dagen. 104 km passer til dig, der allerede er vant til lange ture, og 126 km er til løbere med et ultraløb i benene. Du kan skifte distance helt frem til dagen før start.",
  },
  {
    q: "Skal jeg bære min bagage under løbet?",
    a: "Nej. Lejren ligger fast hele ugen. Du løber ud hver morgen med en let løbevest (vand, madpakke og obligatorisk udstyr) og finder dine ting i teltet om aftenen.",
  },
  {
    q: "Hvordan bor vi?",
    a: "I telt i arrangørens bivouac: to-personers telte eller store caidal-telte til 4–6 personer, alle med madrasser. Solotelt kan tilkøbes. Der er brusere, toiletter, lægetelt og vagt døgnet rundt.",
  },
  {
    q: "Hvordan er vejret i begyndelsen af november?",
    a: "Typisk 18–23 °C om dagen og 13–16 °C om natten — varmt nok til shorts, og køligt nok til at sove godt.",
  },
  {
    q: "Giver løbet ITRA-point?",
    a: "Ja. Alle tre distancer giver ITRA-point (1, 2 og 3 point) og tæller med i UTMB Index.",
  },
  {
    q: "Hvad koster turen, og hvornår åbner den?",
    a: "Pris og åbningsdato er ikke lagt fast endnu. Skriv dig på ventelisten, så hører du fra os før alle andre.",
  },
];

const LaBoucle27 = () => {
  const isMobile = useIsMobile();
  usePageTitle("La Boucle de l'Étoile 2027 – Trail Squad");
  useScrollToTop();

  const scrollToWaitlist = () => document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" });
  const scrollToDetails = () => document.getElementById("what-you-get")?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="min-h-screen bg-stone">
      <CallMeBackPopup destinationName={DESTINATION_NAME} />

      <section className="relative min-h-screen flex items-end md:items-center justify-center overflow-hidden pb-16 md:pb-0">
        <img src={heroAsset.url} alt="Løbere i ørkenen ved La Boucle de l'Étoile i Marokko" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/40 to-charcoal/80" />

        <div className="absolute top-6 left-6 z-20">
          <Link to="/" className="flex items-center gap-2 text-on-dark/80 hover:text-on-dark transition-colors text-sm">
            <ArrowLeft className="w-4 h-4" />
            Trail Squad
          </Link>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center mt-24 md:mt-0">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-yellow font-cabinet font-semibold text-sm uppercase mb-4">
            3.–7. november 2027 · Oriental-ørkenen, Marokko
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.6 }} className="font-cabinet text-4xl md:text-6xl lg:text-7xl font-bold text-on-dark leading-[1.1] mb-6">
            La Boucle de l'Étoile
            <br />
            <span className="text-yellow">tre dage i ørkenen</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="text-on-dark/80 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed">
            Et etapeløb i tre loops fra den samme lejr. Du løber let om dagen og sover under stjernerne om natten — sammen med en lille dansk squad.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }} className="grid grid-cols-2 md:grid-cols-4 gap-3 text-on-dark/90 text-sm mb-10 max-w-3xl mx-auto">
            {[
              { icon: Route, text: "84, 104 eller 126 km over 3 dage" },
              { icon: Tent, text: "Fast lejr — ingen tung rygsæk" },
              { icon: Plane, text: "Rejse og logistik håndteret" },
              { icon: Users, text: "Lille dansk gruppe" },
            ].map((item) => (
              <div key={item.text} className="flex flex-col items-center gap-2 bg-on-dark/10 backdrop-blur-sm rounded-xl px-3 py-4">
                <item.icon className="w-5 h-5 text-yellow" />
                <span className="text-center leading-snug">{item.text}</span>
              </div>
            ))}
          </motion.div>

          {!isMobile && (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85 }} className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button onClick={scrollToDetails} size="lg" className="rounded-full bg-yellow text-charcoal hover:bg-yellow/90 font-cabinet font-bold text-lg px-8">Se hvad du får</Button>
              <Button onClick={scrollToWaitlist} variant="outline" size="lg" className="rounded-full border-on-dark/40 bg-transparent text-on-dark hover:bg-on-dark/10 hover:text-on-dark font-cabinet px-8">Skriv dig på ventelisten</Button>
            </motion.div>
          )}
        </div>
        <ChevronDown className="absolute bottom-8 left-1/2 -translate-x-1/2 w-6 h-6 text-on-dark/50 animate-bounce hidden md:block" />
      </section>

      {isMobile && (
        <div className="bg-charcoal px-6 py-6 flex flex-col gap-3">
          <Button onClick={scrollToDetails} size="lg" className="rounded-full bg-yellow text-charcoal hover:bg-yellow/90 font-cabinet font-bold">Se hvad du får</Button>
          <Button onClick={scrollToWaitlist} variant="outline" size="lg" className="rounded-full border-on-dark/40 bg-transparent text-on-dark hover:bg-on-dark/10 hover:text-on-dark">Skriv dig på ventelisten</Button>
        </div>
      )}

      <section className="py-16 md:py-24 bg-stone">
        <div className="container mx-auto px-6 max-w-3xl text-center">
          <p className="font-cabinet font-bold text-orange uppercase text-sm mb-3">For dig der vil på ørkeneventyr</p>
          <h2 className="font-cabinet text-3xl md:text-5xl font-bold text-charcoal mb-4">Er La Boucle noget for dig?</h2>
          <p className="text-charcoal/60 text-lg mb-12">Fra 84 km, som du kan gå hele vejen, til 126 km for den erfarne ultraløber.</p>
          <div className="grid sm:grid-cols-2 gap-4 text-left max-w-2xl mx-auto">
            {[
              "Du drømmer om at løbe i ørkenen — uden at bære din egen mad",
              "Du vil prøve et etapeløb over flere dage",
              "Du vil kunne gå, løbe eller blande de to",
              "Du foretrækker fællesskab frem for at stå alene",
              "Du er frisk på fire nætter i telt under stjernerne",
              "Du vil have en oplevelse, du husker resten af livet",
            ].map((item, index) => (
              <motion.div key={item} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={index * 0.5} className="flex items-start gap-3 bg-background rounded-xl p-4 shadow-sm">
                <CheckCircle className="w-5 h-5 text-sage mt-0.5 shrink-0" />
                <span className="text-charcoal">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CallMeBackCTA variant="banner" destinationName={DESTINATION_NAME} teamNames="Patrick eller Katrine" teamImage={teamAsset.url} />

      <section id="what-you-get" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="font-cabinet text-3xl md:text-5xl font-bold text-charcoal mb-4">Hvad du får med Trail Squad</h2>
            <p className="text-charcoal/60 text-lg max-w-xl mx-auto">Vi sørger for alt det praktiske. Du skal bare fokusere på at løbe.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Route, title: "Løb & forberedelse", items: ["Officiel løbstilmelding", "Sparring om distance og udstyr", "Tidtagning og satellit-tracker", "Finisher-medalje og T-shirt"] },
              { icon: Plane, title: "Rejse & ophold", items: ["Fly tur/retur fra København", "Transfer fra Oujda lufthavn", "4 nætter i telt i lejren", "Fuld forplejning alle løbsdage"] },
              { icon: Heart, title: "Tryghed & fællesskab", items: ["Lille dansk løbegruppe", "Læger i lejren døgnet rundt", "Fys, osteopat og fodterapeut", "Fejring efter sidste loop"] },
            ].map((card, index) => (
              <motion.div key={card.title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={index} className="bg-stone rounded-xl p-8">
                <div className="w-12 h-12 rounded-full bg-yellow/20 flex items-center justify-center mb-6"><card.icon className="w-6 h-6 text-charcoal" /></div>
                <h3 className="font-cabinet text-xl font-bold text-charcoal mb-4">{card.title}</h3>
                <ul className="space-y-3">
                  {card.items.map((item) => <li key={item} className="flex items-start gap-2 text-charcoal/70"><CheckCircle className="w-4 h-4 text-sage mt-0.5 shrink-0" /><span>{item}</span></li>)}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20 md:py-32 overflow-hidden">
        <img src={HERO_IMAGE} alt="Ørkenlandskabet omkring La Boucle de l'Étoile" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-charcoal/75" />
        <div className="relative z-10 container mx-auto px-6 max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="font-cabinet text-3xl md:text-5xl font-bold text-on-dark mb-6">Tre distancer. Én lejr.</h2>
            <p className="text-on-dark/80 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">Loop 1 og 3 er ens for alle. Det er kun dag to, der er forskellig — og du kan skifte distance helt frem til dagen før start.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {distances.map((distance, index) => (
              <motion.div key={distance.name} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={index} className="rounded-xl border border-on-dark/20 bg-on-dark/10 backdrop-blur-md p-6 md:p-8 text-left">
                <p className="text-yellow text-xs font-cabinet font-bold uppercase mb-3">{distance.level}</p>
                <h3 className="font-cabinet text-4xl font-bold text-on-dark leading-none">{distance.name}</h3>
                <p className="font-cabinet text-on-dark/70 mb-5">{distance.label}</p>
                <p className="text-on-dark/85 mb-6">{distance.text}</p>
                <dl className="space-y-2 text-sm border-t border-on-dark/20 pt-4">
                  <div className="flex justify-between gap-4"><dt className="text-on-dark/60">Etaper</dt><dd className="text-on-dark font-medium text-right">{distance.stages}</dd></div>
                  <div className="flex justify-between gap-4"><dt className="text-on-dark/60">Stigning</dt><dd className="text-on-dark font-medium">{distance.elevation}</dd></div>
                </dl>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-charcoal">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-10">
            <h2 className="font-cabinet text-3xl md:text-5xl font-bold text-on-dark mb-4">Se løbet fra arrangøren</h2>
            <p className="text-on-dark/60 text-lg">Sandet, lejren og stemningen i Marokkos østlige ørken.</p>
          </div>
          <div className="rounded-xl overflow-hidden aspect-video shadow-lg">
            <iframe src="https://www.youtube.com/embed/7HWXDI4TWB0" title="La Boucle de l'Étoile" className="w-full h-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen loading="lazy" />
          </div>
        </div>
      </section>

      <section id="bivouac" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-center">
            <img src={BIVOUAC_IMAGE} alt="Teltlejren ved La Boucle de l'Étoile" className="w-full aspect-[4/3] object-cover rounded-xl shadow-lg" loading="lazy" />
            <div>
              <p className="font-cabinet font-bold text-orange uppercase text-sm mb-3">Overnatning</p>
              <h2 className="font-cabinet text-3xl md:text-4xl font-bold text-charcoal mb-4">Bivouac under stjernerne</h2>
              <p className="text-charcoal/70 text-lg mb-6">Vi bor alle fire nætter i den samme lejr midt i ørkenen. Du løber ud om morgenen med let oppakning og kommer hjem til mad, bad og dine egne ting.</p>
              <ul className="space-y-3">
                {[
                  "To-personers telte eller caidal-telte til 4–6 — solotelt kan tilkøbes",
                  "Madrasser i memory foam i alle telte",
                  "Morgenmad, madpakke, buffet efter løbet og middag hver løbsdag",
                  "Brusere og toiletter, adskilt for kvinder og mænd",
                  "Lægetelt og vagt døgnet rundt",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-charcoal/80"><CheckCircle className="w-4 h-4 text-sage mt-1 shrink-0" /><span>{item}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full relative overflow-hidden">
        <div className="absolute inset-0 w-full h-full bg-cover bg-center bg-fixed" style={{ backgroundImage: `url(${BIVOUAC_IMAGE})` }} />
        <div className="absolute inset-0 bg-charcoal/75" />
        <div className="relative z-10 container mx-auto px-4 md:px-6 py-16 md:py-24"><LaBoucle27Itinerary /></div>
      </section>

      <section className="py-16 md:py-24 bg-stone">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-cabinet text-3xl md:text-5xl font-bold text-charcoal text-center mb-10">Ofte stillede spørgsmål</h2>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.q} value={`faq-${index}`} className="bg-background rounded-xl border-none px-6 shadow-sm">
                <AccordionTrigger className="font-cabinet font-semibold text-charcoal text-left hover:no-underline">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-charcoal/70 text-base">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <ShakeoutRunBanner />

      <section id="waitlist" className="py-16 md:py-24 bg-charcoal">
        <div className="container mx-auto px-6 max-w-xl text-center">
          <div className="inline-flex items-center bg-orange text-orange-foreground px-4 py-2 rounded-full text-sm font-cabinet font-bold mb-6 shadow-md">TUREN ER ENDNU IKKE ÅBEN</div>
          <h2 className="font-cabinet text-3xl md:text-5xl font-bold text-on-dark mb-4">Kom først på listen</h2>
          <p className="text-on-dark/70 text-lg mb-10">Vi er ved at lægge sidste hånd på turen. Skriv dig op, så kontakter vi dig, så snart pris og pladser er klar.</p>
          <div className="bg-background rounded-xl p-8 shadow-xl text-left"><LaBoucle27WaitlistForm /></div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LaBoucle27;
