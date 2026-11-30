import { ShieldCheck, BookOpen, Globe, FileSearch, ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const references = [
  { icon: FileSearch, name: "The Citizen Lab", role: "Neovisna tehnička istraživanja targeted surveillance i spyware kampanja.", url: "https://citizenlab.ca/focus-area/targeted-surveillance/" },
  { icon: ShieldCheck, name: "Amnesty Security Lab", role: "Mobilna forenzika, MVT i tehničke analize komercijalnog spywarea.", url: "https://securitylab.amnesty.org/" },
  { icon: Globe, name: "CERT-EU", role: "Javna upozorenja i cyber briefovi za institucije Europske unije.", url: "https://www.cert.europa.eu/" },
  { icon: BookOpen, name: "Nacionalni CERT (HR)", role: "Prijava i obrada sigurnosnih incidenata u hrvatskom kontekstu.", url: "https://cert.hr/" },
  { icon: BookOpen, name: "EUR-Lex", role: "Službeni tekstovi propisa i uredbi Europske unije.", url: "https://eur-lex.europa.eu/" },
  { icon: BookOpen, name: "EFF", role: "Istraživanje digitalnih prava i obrambeni alati za privatnost.", url: "https://www.eff.org/" }
];

export const AboutProviders = () => (
  <section id="sources" className="py-12 md:py-16 px-4">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-8 md:mb-12">
        <Badge variant="cyber" className="mb-4">Izvori i metodologija</Badge>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">Odakle dolaze informacije</h2>
        <p className="text-sm md:text-base text-muted-foreground max-w-3xl mx-auto">
          Ovo su javni izvori koje urednički pregledavamo. Nisu integracije senzora, partnerstva ni tvrdnja da platforma ima pristup njihovim internim sustavima.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {references.map(ref => (
          <Card key={ref.name} variant="cyber">
            <CardHeader>
              <div className="w-11 h-11 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-2">
                <ref.icon className="w-5 h-5 text-primary" />
              </div>
              <CardTitle className="text-base">{ref.name}</CardTitle>
              <CardDescription className="text-sm">{ref.role}</CardDescription>
            </CardHeader>
            <CardContent>
              <a href={ref.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs text-primary hover:underline">
                Otvori izvor <ExternalLink className="w-3 h-3" />
              </a>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);
