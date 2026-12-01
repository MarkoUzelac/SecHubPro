import { ShieldCheck, Search, FileSearch, Smartphone, Lock, ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const tools = [
  { icon: ShieldCheck, name: "Mobile Verification Toolkit (MVT)", type: "Forenzička analiza", text: "Open-source alati za obradu određenih Android/iOS artefakata i poznatih indikatora. Zahtijeva odgovarajuće prikupljanje podataka i stručno tumačenje.", url: "https://github.com/mvt-project/mvt" },
  { icon: Smartphone, name: "AndroidQF", type: "Prikupljanje artefakata", text: "Alat za prikupljanje forenzičkih podataka s Android uređaja. Rezultati nisu automatska potvrda infekcije.", url: "https://github.com/AndroidQF/AndroidQF" },
  { icon: ShieldCheck, name: "EFF Rayhunter", type: "Mobilna mrežna privatnost", text: "Open-source projekt za istraživanje cell-site simulatora uz podržani hardver; nije univerzalna aplikacija za svaki telefon.", url: "https://github.com/EFForg/rayhunter" },
  { icon: Search, name: "ExifTool", type: "Metapodaci", text: "Pregled i izdvajanje metapodataka iz datoteka. Radite na kopijama i pazite da javno ne objavite osobne identifikatore.", url: "https://exiftool.org/" },
  { icon: Lock, name: "EFF Surveillance Self-Defense", type: "Digitalna higijena", text: "Praktični vodiči za zaštitu računa, komunikacija i uređaja od digitalnog nadzora.", url: "https://ssd.eff.org/" },
  { icon: FileSearch, name: "Coalition Against Stalkerware", type: "Stalkerware i sigurnost osobe", text: "Resursi za sigurno prepoznavanje i reagiranje na stalkerware, uz upozorenje da nagle promjene mogu povećati rizik za žrtvu.", url: "https://stopstalkerware.org/" }
];

export const ToolCategories = () => (
  <section id="tools" className="py-12 md:py-16 px-4">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-8 md:mb-12">
        <Badge variant="cyber" className="mb-4">Defenzivni resursi</Badge>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">Alati za obrambenu provjeru</h2>
        <p className="text-sm md:text-base text-muted-foreground max-w-3xl mx-auto">
          Službeni projekti i dokumentacija. Popis nije tvrdnja da NetSec Violations automatski izvodi ove alate na vašem uređaju.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
        {tools.map(tool => (
          <Card key={tool.name} variant="cyber" className="h-full">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-lg bg-primary/10 border border-primary/20"><tool.icon className="w-5 h-5 text-primary" /></div>
                <div><CardTitle className="text-base">{tool.name}</CardTitle><CardDescription className="text-xs">{tool.type}</CardDescription></div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground leading-relaxed">{tool.text}</p>
              <a href={tool.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs text-primary hover:underline">Službena stranica <ExternalLink className="w-3 h-3" /></a>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);
