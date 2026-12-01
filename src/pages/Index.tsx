import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { LegalDisclaimer } from "@/components/LegalDisclaimer";
import { ToolCategories } from "@/components/ToolCategories";
import { ToolComparison } from "@/components/ToolComparison";
import { ThreatAssessment } from "@/components/ThreatAssessment";
import { ExtendedJurisdictionInfo } from "@/components/ExtendedJurisdictionInfo";
import { FAQ } from "@/components/FAQ";
import { AboutProviders } from "@/components/AboutProviders";
import { SurveillanceSources } from "@/components/SurveillanceSources";
import { Shield, ExternalLink, BookOpen } from "lucide-react";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navigation />
    <main className="pt-16">
      <HeroSection />
      <LegalDisclaimer />
      <SurveillanceSources />
      <AboutProviders />
      <ToolCategories />
      <ToolComparison />
      <ThreatAssessment />
      <ExtendedJurisdictionInfo />
      <FAQ />
    </main>
    <footer id="contact" className="border-t border-border bg-card/50 py-10 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-primary/10 border border-primary/20"><Shield className="w-5 h-5 text-primary" /></div>
              <span className="font-mono font-bold text-foreground">NetSec Violations</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-2xl">
              Neovisni javni pregled digitalne sigurnosti, komercijalnog spywarea i privatnosti.
              Sadržaj je zasnovan na navedenim javnim izvorima; funkcije koje nisu implementirane nisu predstavljene kao aktivne.
            </p>
          </div>
          <div className="space-y-3">
            <a href="https://research.markouzelacuzy.com/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary" target="_blank" rel="noopener noreferrer">
              <BookOpen className="w-4 h-4" /> Sentinel Shield Research <ExternalLink className="w-3 h-3" />
            </a>
            <a href="https://markouzelacuzy.com/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary" target="_blank" rel="noopener noreferrer">
              <Shield className="w-4 h-4" /> UZY Labs <ExternalLink className="w-3 h-3" />
            </a>
            <a href="https://github.com/MarkoUzelac/SecHubPro" className="text-sm text-muted-foreground hover:text-primary" target="_blank" rel="noopener noreferrer">
              GitHub source repository ↗
            </a>
          </div>
        </div>
        <div className="pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">© 2026 NetSec Violations · UZY Labs</p>
          <p className="text-xs text-muted-foreground">Javno istraživanje · HR / EN · Bez automatizirane dijagnoze uređaja</p>
        </div>
      </div>
    </footer>
  </div>
);

export default Index;
