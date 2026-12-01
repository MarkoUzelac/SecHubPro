import { Info } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const SubscriptionPlans = () => (
  <section id="pricing" className="py-12 px-4">
    <div className="max-w-3xl mx-auto">
      <Card variant="cyber">
        <CardHeader><Badge variant="secondary" className="w-fit">Pretplate</Badge><CardTitle className="flex items-center gap-2"><Info className="w-5 h-5 text-primary" /> Nema aktivnih planova ni naplate</CardTitle></CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          U ovom izdanju nema komercijalnih pretplata, checkouta, API paketa ni automatskog izvještavanja. Ne prikazujemo cijene dok usluga, uvjeti i naplata nisu stvarno postavljeni.
        </CardContent>
      </Card>
    </div>
  </section>
);
