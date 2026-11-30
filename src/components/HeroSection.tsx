import { Shield, BookOpen, Search, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const HeroSection = () => (
  <section id="top" className="relative min-h-[78vh] flex items-center justify-center px-4 overflow-hidden">
    <div className="absolute inset-0 bg-grid opacity-40" aria-hidden="true" />
    <div className="absolute inset-0 bg-noise" aria-hidden="true" />
    <div className="relative z-10 max-w-4xl mx-auto text-center py-24">
      <Badge variant="cyber" className="mb-5 text-xs">
        <Shield className="w-3 h-3 mr-1" />
        Neovisno istraživanje · Digitalna sigurnost
      </Badge>
      <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight">
        NetSec <span className="text-gradient-primary glow-text">Violations</span>
      </h1>
      <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
        Istraživanje komercijalnog spywarea, mobilne privatnosti, digitalnog nadzora i
        tehničkih dokaza — uz provjerljive izvore i jasno označene granice zaključivanja.
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-3">
        <Button variant="cyber" size="lg" asChild>
          <a href="#surveillance"><BookOpen className="w-4 h-4 mr-2" /> Istraživanja</a>
        </Button>
        <Button variant="outline" size="lg" asChild>
          <a href="#tools"><Search className="w-4 h-4 mr-2" /> Obrambeni alati</a>
        </Button>
      </div>
      <p className="mt-8 text-xs sm:text-sm text-muted-foreground">
        Javna istraživačka platforma. Ne provodi automatsko skeniranje uređaja i ne izdaje forenzičke nalaze.
      </p>
    </div>
  </section>
);
