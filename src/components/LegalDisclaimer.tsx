import { Shield, AlertTriangle, Scale } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const LegalDisclaimer = () => (
  <section className="relative py-8 px-4">
    <div className="max-w-5xl mx-auto">
      <div className="rounded-xl border border-primary/25 bg-primary/5 p-5 md:p-6">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 p-3 rounded-lg bg-primary/10 border border-primary/20">
            <AlertTriangle className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1 space-y-3">
            <div className="flex items-center gap-3 flex-wrap">
              <h2 className="text-lg font-semibold text-foreground">Opseg i pravno upozorenje</h2>
              <Badge variant="cyber">Istraživanje</Badge>
              <Badge variant="secondary">Defenzivna uporaba</Badge>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Sadržaj je edukativan i informativan. Ne predstavlja pravni savjet, certifikaciju,
              sigurnosni audit ni forenzički nalaz konkretnog uređaja. Zaključci o kompromitiranju
              zahtijevaju očuvane artefakte, dokumentiranu metodu i stručnu provjeru.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Ne testirajte tuđe uređaje, račune ili mreže bez ovlaštenja. Neovlašteni pristup,
              presretanje komunikacija i obrada tuđih podataka mogu povlačiti kaznenu ili građansku
              odgovornost; pravna kvalifikacija ovisi o činjenicama i primjenjivom zakonu.
            </p>
            <div className="flex flex-wrap gap-4 pt-1 text-xs text-muted-foreground">
              <span className="flex items-center gap-2"><Scale className="w-4 h-4 text-primary" /> Hrvatski i EU pravni izvori</span>
              <span className="flex items-center gap-2"><Shield className="w-4 h-4 text-primary" /> Bez lažnih detekcija</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);
