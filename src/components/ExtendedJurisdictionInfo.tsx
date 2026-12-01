import { Scale, ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const instruments = [
  { title: "Kazneni zakon Republike Hrvatske", note: "Za pristup, presretanje i postupanje s računalnim podacima potrebno je provjeriti važeći tekst i konkretna zakonska obilježja.", url: "https://narodne-novine.nn.hr/" },
  { title: "Opća uredba o zaštiti podataka (GDPR)", note: "Uređuje obradu osobnih podataka, prava ispitanika, odgovornosti voditelja obrade i pravne lijekove.", url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj" },
  { title: "NIS2 — Direktiva (EU) 2022/2555", note: "Utvrđuje mjere za visoku zajedničku razinu kibersigurnosti za obuhvaćene subjekte; obveze ovise o području primjene i nacionalnom prijenosu.", url: "https://eur-lex.europa.eu/eli/dir/2022/2555/oj" },
  { title: "Europski akt o slobodi medija", note: "Uredba (EU) 2024/1083 sadrži posebne zaštite novinarskih izvora i ograničenja određenih oblika nadzora u propisanim okolnostima.", url: "https://eur-lex.europa.eu/eli/reg/2024/1083/oj" }
];

export const ExtendedJurisdictionInfo = () => (
  <section id="laws" className="py-12 md:py-16 px-4">
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-8">
        <Badge variant="cyber" className="mb-4">Primarni pravni izvori</Badge>
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">Hrvatska i Europska unija</h2>
        <p className="text-sm text-muted-foreground">Poveznice služe za samostalnu provjeru važećeg teksta. Ovdje se ne daju individualna pravna mišljenja ni automatske procjene kazni.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {instruments.map(item => (
          <Card key={item.title} variant="cyber">
            <CardHeader><CardTitle className="flex items-center gap-2 text-base"><Scale className="w-4 h-4 text-primary" />{item.title}</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">{item.note}</p>
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs text-primary hover:underline">Otvori službeni izvor <ExternalLink className="w-3 h-3" /></a>
            </CardContent>
          </Card>
        ))}
      </div>
      <p className="text-xs text-muted-foreground mt-5">Za Hrvatsku provjeri službeno objavljeni tekst u Narodnim novinama. Sama sumnja na nadzor ne znači da je ispunjeno obilježje kaznenog djela niti automatski stvara pravo na naknadu štete.</p>
    </div>
  </section>
);
