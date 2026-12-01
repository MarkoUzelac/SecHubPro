import { Eye, Smartphone, Radio, Network, ShieldAlert, Fingerprint, ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const topics = [
  {
    icon: Smartphone,
    category: "Komercijalni spyware",
    name: "Pegasus — NSO Group",
    status: "Dokumentirane ciljane kampanje",
    summary: "Pegasus je komercijalni nadzorni softver koji je u neovisnim forenzičkim istragama povezan s kompromitiranjem uređaja novinara, aktivista i drugih ciljanih osoba. Nije ispravno tvrditi da se njegova uporaba može svesti na jednu vrstu kupca ili da svaki simptom znači infekciju.",
    sources: [{ label: "Citizen Lab — Srbija, 2026.", url: "https://citizenlab.ca/research/pegasus-spyware-infection-of-serbian-activist/" }, { label: "Amnesty Security Lab — Inside Pegasus, 2026.", url: "https://securitylab.amnesty.org/latest/2026/07/inside-pegasus-the-evolution-of-the-worlds-most-notorious-spyware/" }]
  },
  {
    icon: ShieldAlert,
    category: "Komercijalni spyware",
    name: "Predator — Intellexa / Cytrox",
    status: "Istraživanja i sankcijske mjere",
    summary: "Predator je povezan s komercijalnim nadzornim ekosustavom Intellexa/Cytrox. Način isporuke i tehnički indikatori ovise o kampanji; ne postoji univerzalna korisnička aplikacija koja može pouzdano potvrditi ili isključiti Predator.",
    sources: [{ label: "Citizen Lab — Targeted Surveillance", url: "https://citizenlab.ca/focus-area/targeted-surveillance/" }, { label: "U.S. Treasury — Intellexa sanctions", url: "https://home.treasury.gov/news/press-releases" }]
  },
  {
    icon: Eye,
    category: "Komercijalni spyware",
    name: "Candiru / Integrity Labs",
    status: "Forenzički dokumentirani slučajevi",
    summary: "Citizen Lab je 2026. objavio tehničke nalaze o spywareu povezanom s Candiruom i njegovoj isporuci kroz ekosustav ciljanja oglasa. Naziv dobavljača i promjene brenda treba provjeravati prema datumu izvješća.",
    sources: [{ label: "Citizen Lab — Exposing AdFection, 2026.", url: "https://citizenlab.ca/research/how-discover-tech-turned-targeted-ads-into-a-pipeline-for-spyware/" }, { label: "Citizen Lab Report 195 (PDF)", url: "https://citizenlab.ca/wp-content/uploads/2026/11/195_Exposing_AdFection.pdf" }]
  },
  {
    icon: Fingerprint,
    category: "AdTech / ADINT",
    name: "AdFection — ciljano oglašavanje kao vektor",
    status: "Novo istraživanje · 15. 10. 2026.",
    summary: "Citizen Lab opisuje kako se podaci iz oglasnih aukcija, fingerprinting i ciljani oglasi mogu zloupotrijebiti za profiliranje i isporuku zero-click spywarea. U izvješću se navode približno četiri milijarde bidding zapisa i oglasi prikazani na gotovo 200.000 web-stranica i aplikacija. Broj prikaza nije broj zaraženih uređaja.",
    sources: [{ label: "Citizen Lab — Executive Summary", url: "https://citizenlab.ca/research/exposing-adfection-executive-summary/" }, { label: "CERT-EU Cyber Brief, 6. 11. 2026.", url: "https://www.cert.europa.eu/publications/threat-intelligence/cb26-11/pdf" }, { label: "MyCERT Advisory, 22. 10. 2026.", url: "https://www.mycert.org.my/portal/advisory?id=MA-1485.102026" }]
  },
  {
    icon: Network,
    category: "Mrežni i telekomunikacijski rizici",
    name: "SS7 / Diameter i cell-site simulatori",
    status: "Tehnički rizik · ovisi o mreži i uređaju",
    summary: "Slabosti signalizacijskih sustava i lažne bazne stanice mogu stvarati rizike praćenja ili presretanja. Vidljivost mobilnog telefona ograničena je; promjena Cell ID-a, 2G registracija ili slabljenje signala nisu sami po sebi potvrda IMSI catchera.",
    sources: [{ label: "ENISA — Telecom security", url: "https://www.enisa.europa.eu/topics/secure-infrastructures/electronic-communications" }, { label: "EFF — Rayhunter", url: "https://www.eff.org/deeplinks/2025/03/meet-rayhunter-new-open-source-tool-eff-detect-cellular-spying" }]
  },
  {
    icon: Radio,
    category: "Stalkerware i aplikacijski nadzor",
    name: "Stalkerware",
    status: "Rizik privatnosti i sigurnosti",
    summary: "Stalkerware se može koristiti za tajno praćenje osobe putem fizičkog pristupa uređaju, zlouporabe računa ili pretjeranih dopuštenja. Procjena mora uzeti u obzir sigurnost osobe; naglo uklanjanje aplikacije može upozoriti počinitelja.",
    sources: [{ label: "Coalition Against Stalkerware", url: "https://stopstalkerware.org/" }, { label: "FTC — SpyFone action", url: "https://www.ftc.gov/news-events/news/press-releases" }]
  }
];

export const SurveillanceSources = () => (
  <section id="surveillance" className="py-12 md:py-16 px-4">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-8 md:mb-12">
        <Badge variant="cyber" className="mb-4">Istraživački pregled</Badge>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">Spyware, nadzor i privatnost</h2>
        <p className="text-sm md:text-base text-muted-foreground max-w-3xl mx-auto">
          Pregled poznatih kategorija i javno dokumentiranih istraživanja. Tvrdnje su ograničene na navedene izvore i ne predstavljaju procjenu konkretnog uređaja.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
        {topics.map(topic => (
          <Card key={topic.name} variant="cyber" className="h-full">
            <CardHeader>
              <div className="flex items-start justify-between gap-3">
                <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                  <topic.icon className="w-5 h-5 text-primary" />
                </div>
                <Badge variant="secondary" className="text-[10px]">{topic.category}</Badge>
              </div>
              <CardTitle className="text-lg mt-3">{topic.name}</CardTitle>
              <CardDescription className="text-xs text-primary">{topic.status}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">{topic.summary}</p>
              <div className="border-t border-border pt-3 space-y-2">
                {topic.sources.map(source => (
                  <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-2 text-xs text-primary hover:underline">
                    <span>{source.label}</span><ExternalLink className="w-3 h-3 flex-shrink-0" />
                  </a>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-8 rounded-xl border border-primary/20 bg-primary/5 p-4 md:p-5">
        <p className="text-sm text-foreground font-semibold mb-1">Korelacija metapodataka nije dokaz infekcije</p>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Vremenske oznake, IP adrese, identifikatori oglasa, nazivi domena i otisci preglednika mogu pomoći u rekonstrukciji događaja samo kada su sačuvani s izvorom, vremenskom zonom i kontekstom.
          Pojedinačni zapis ili podudaranje s javnom listom ne dokazuje da je uređaj kompromitiran niti otkriva počinitelja.
        </p>
      </div>
    </div>
  </section>
);
