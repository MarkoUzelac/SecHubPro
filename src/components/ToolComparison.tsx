import { ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const tools = [
  { name: "MVT", category: "Mobilna forenzika", use: "Analiza podržanih artefakata i poznatih indikatora; nije potvrda da je uređaj čist.", url: "https://docs.mvt.re/en/latest/" },
  { name: "AndroidQF", category: "Android prikupljanje", use: "Prikupljanje forenzičkih podataka s Android uređaja za stručnu analizu.", url: "https://github.com/AndroidQF/AndroidQF" },
  { name: "Rayhunter", category: "Cell-site simulator research", use: "Istraživanje određenih mobilnih mrežnih anomalija uz podržani hardver.", url: "https://github.com/EFForg/rayhunter" },
  { name: "ExifTool", category: "Metapodaci", use: "Pregled metapodataka lokalnih datoteka; pazi da ne izlažeš osobne identifikatore.", url: "https://exiftool.org/" }
];

export const ToolComparison = () => (
  <section id="comparison" className="py-12 px-4">
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-8"><Badge variant="cyber" className="mb-4">Usporedba</Badge><h2 className="text-2xl sm:text-3xl font-bold text-foreground">Odabrani obrambeni alati</h2></div>
      <div className="overflow-x-auto rounded-xl border border-border bg-card">
        <table className="w-full min-w-[620px] text-left">
          <thead><tr className="border-b border-border bg-secondary/50 text-xs uppercase text-muted-foreground"><th className="p-4">Alat</th><th className="p-4">Namjena</th><th className="p-4">Ograničenje</th><th className="p-4">Dokumentacija</th></tr></thead>
          <tbody>{tools.map(tool=><tr key={tool.name} className="border-b border-border/50 align-top"><td className="p-4 font-mono text-sm text-foreground">{tool.name}</td><td className="p-4 text-sm text-muted-foreground">{tool.category}</td><td className="p-4 text-sm text-muted-foreground">{tool.use}</td><td className="p-4"><a href={tool.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs text-primary hover:underline">Izvor <ExternalLink className="w-3 h-3"/></a></td></tr>)}</tbody>
        </table>
      </div>
    </div>
  </section>
);
