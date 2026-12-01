import { Info, ShieldCheck, ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const ProfessionalServices = () => (
  <section id="services" className="py-12 px-4">
    <div className="max-w-4xl mx-auto">
      <Card variant="cyber">
        <CardHeader>
          <Badge variant="secondary" className="w-fit">Status usluge</Badge>
          <CardTitle className="flex items-center gap-2 text-xl"><Info className="w-5 h-5 text-primary" /> Forenzičke usluge nisu aktivirane</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <p>Ova javna verzija je istraživačka i edukativna platforma. Ne nudi plaćeni pregled uređaja, udaljenu forenziku, hitnu podršku ni formalno izvješće.</p>
          <p>Nemoj slati privatne poruke, logove, IMEI/IMSI, telefonske brojeve ili druge osjetljive podatke putem ove stranice.</p>
          <a className="inline-flex items-center gap-2 text-primary hover:underline" href="https://www.amnesty.org/en/tech/" target="_blank" rel="noopener noreferrer"><ShieldCheck className="w-4 h-4" /> Neovisni forenzički resursi <ExternalLink className="w-3 h-3" /></a>
        </CardContent>
      </Card>
    </div>
  </section>
);
