import { Info } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const Newsletter = () => (
  <section className="py-8 px-4">
    <div className="max-w-3xl mx-auto">
      <Card variant="cyber"><CardContent className="p-5 flex items-start gap-3">
        <Info className="w-5 h-5 text-primary mt-0.5" />
        <p className="text-sm text-muted-foreground">Newsletter prijave nisu aktivne. Ova stranica ne prikazuje lažnu potvrdu prijave niti pohranjuje e-mail adrese putem nepostojećeg obrasca.</p>
      </CardContent></Card>
    </div>
  </section>
);
