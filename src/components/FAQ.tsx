import { HelpCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "Znači li brzo pražnjenje baterije da imam spyware?",
    answer: "Ne. Baterija, zagrijavanje, spor rad, potrošnja podataka i šumovi u pozivima nespecifični su simptomi. Mogu imati mnogo uobičajenih uzroka i sami po sebi nisu dokaz kompromitiranja."
  },
  {
    question: "Može li Pegasus zaraziti uređaj bez klika?",
    answer: "Da, neke dokumentirane kampanje koristile su zero-click ranjivosti. To ne znači da je svaki uređaj izložen ili zaražen. Najbolji javni dokaz dolazi iz neovisnih forenzičkih izvješća i konkretnih artefakata."
  },
  {
    question: "Može li MVT potvrditi da je moj telefon čist?",
    answer: "Ne. Mobile Verification Toolkit analizira određene podatke i poznate indikatore. Negativan rezultat ne dokazuje da je uređaj čist, a alat zahtijeva pravilno prikupljanje podataka i stručno tumačenje."
  },
  {
    question: "Što je AdFection?",
    answer: "AdFection je naziv koji je Citizen Lab dao tehnici isporuke komercijalnog spywarea putem ciljanih oglasa. U izvješću iz listopada 2026. dokumentirani su slučajevi povezani s Candiruom i Discover-Techom. Prikaz oglasa sam po sebi nije dokaz infekcije."
  },
  {
    question: "Može li aplikacija prepoznati IMSI catcher?",
    answer: "Nijedna obična aplikacija ne može pouzdano potvrditi prisutnost svih cell-site simulatora. Dostupni indikatori ovise o uređaju, modemskom čipu, operateru i mrežnim uvjetima. Ne interpretirajte promjenu bazne stanice kao dokaz presretanja."
  },
  {
    question: "Što trebam napraviti ako imam ozbiljan indikator?",
    answer: "Sačuvajte izvorne zapise i obavijesti, zabilježite datum, vrijeme, model uređaja i sigurnosnu zakrpu te izbjegnite tvornički reset ili čišćenje logova ako je važna dokazna vrijednost. Zatražite neovisnu mobilnu forenziku."
  },
  {
    question: "Jesu li usluge forenzičkog pregleda dostupne na ovoj stranici?",
    answer: "Ne. Ovo izdanje je javna istraživačka i edukativna platforma. Ne prodaje pretplate, ne prima zahtjeve za pregled uređaja i ne izdaje formalna izvješća."
  }
];

export const FAQ = () => (
  <section id="faq" className="py-12 md:py-16 px-4">
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-8 md:mb-12">
        <Badge variant="cyber" className="mb-4">FAQ</Badge>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">Česta pitanja</h2>
        <p className="text-sm md:text-base text-muted-foreground">Razlikovanje indikatora, dokaza i ograničenja alata.</p>
      </div>
      <Accordion type="single" collapsible className="w-full space-y-3">
        {faqs.map((faq, index) => (
          <AccordionItem key={index} value={`item-${index}`} className="border border-border rounded-lg bg-card px-4 md:px-6">
            <AccordionTrigger className="hover:no-underline py-4">
              <div className="flex items-center gap-3 text-left">
                <HelpCircle className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="font-medium text-sm md:text-base text-foreground">{faq.question}</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="text-sm text-muted-foreground pb-4 pl-7">{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);
