import { useState } from "react";
import { AlertTriangle, ClipboardCheck, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const evidenceItems = [
  {
    id: "apple",
    title: "Provjerena Appleova obavijest o prijetnji",
    detail: "Obavijest je potvrđena izravno u Apple Account računu ili službenim Apple kanalima, a ne samo na temelju proslijeđene slike."
  },
  {
    id: "forensic",
    title: "Neovisni forenzički nalaz",
    detail: "Stručnjak je dokumentirao konkretne artefakte, vremensku crtu, korištene alate i ograničenja zaključka."
  },
  {
    id: "ioc",
    title: "Korelacija s javnim indikatorom kompromitiranja",
    detail: "Artefakt ima podudarajući IOC, kontekst i vremenski raspon iz pouzdanog izvora; sama podudarnost domene nije dovoljna."
  }
];

export const ThreatAssessment = () => {
  const [selected, setSelected] = useState<string[]>([]);
  const [showResult, setShowResult] = useState(false);
  const strongCount = selected.length;

  const toggle = (id: string) => {
    setSelected(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);
    setShowResult(false);
  };

  return (
    <section id="assessment" className="py-12 md:py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <Badge variant="cyber" className="mb-4">Provjera dokaznih tragova</Badge>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">Evidencija indikatora</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base">
            Ovo nije skener i ne procjenjuje je li uređaj zaražen. Pomaže razlikovati provjerljive dokazne tragove od nespecifičnih simptoma.
          </p>
        </div>
        <Card variant="cyber">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg"><ClipboardCheck className="w-5 h-5 text-primary" /> Označi samo ono što možeš provjeriti</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {evidenceItems.map(item => (
              <label key={item.id} className="flex gap-3 rounded-lg border border-border p-4 cursor-pointer hover:bg-secondary/40">
                <input type="checkbox" className="mt-1 accent-primary" checked={selected.includes(item.id)} onChange={() => toggle(item.id)} />
                <span>
                  <span className="block font-medium text-foreground text-sm">{item.title}</span>
                  <span className="block text-xs text-muted-foreground mt-1 leading-relaxed">{item.detail}</span>
                </span>
              </label>
            ))}
            <div className="flex flex-wrap gap-3">
              <Button variant="cyber" onClick={() => setShowResult(true)}>Prikaži sažetak</Button>
              <Button variant="outline" onClick={() => { setSelected([]); setShowResult(false); }}>Očisti odabir</Button>
            </div>
            {showResult && (
              <div className="rounded-lg border border-border bg-secondary/40 p-4" aria-live="polite">
                {strongCount > 0 ? (
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">Prijavljeni su potencijalno značajni tragovi.</p>
                      <p className="text-sm text-muted-foreground mt-1">Ovaj odabir nije potvrda kompromitiranja. Sačuvaj izvorne artefakte i zatraži neovisnu stručnu provjeru.</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">Nije označen nijedan dokazni trag.</p>
                      <p className="text-sm text-muted-foreground mt-1">To ne potvrđuje da je uređaj čist. Ova provjera ne pristupa uređaju niti provodi skeniranje.</p>
                    </div>
                  </div>
                )}
              </div>
            )}
            <p className="text-xs text-muted-foreground border-t border-border pt-3">
              Baterija, zagrijavanje, spor rad, nepoznati oglasi i promjene signala sami po sebi nisu pouzdani dokazi spywarea.
              Nemoj ovdje učitavati logove, osobne podatke, telefonske brojeve ili identifikatore uređaja.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
