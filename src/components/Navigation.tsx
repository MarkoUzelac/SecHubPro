import { useState } from "react";
import { Shield, Menu, X, ChevronDown, Wrench, BookOpen, Scale } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const navItems = [
  { label: "Istraživanja", icon: BookOpen, items: [{ label: "Spyware i nadzor", href: "#surveillance" }, { label: "Izvori", href: "#sources" }] },
  { label: "Alati", icon: Wrench, items: [{ label: "Defenzivni alati", href: "#tools" }, { label: "Evidencija indikatora", href: "#assessment" }] },
  { label: "Informacije", icon: Scale, items: [{ label: "Metodologija", href: "#methodology" }, { label: "Česta pitanja", href: "#faq" }] }
];

export const Navigation = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const links = [{ label: "Istraživanja", href: "#surveillance" }, { label: "Alati", href: "#tools" }, { label: "Indikatori", href: "#assessment" }, { label: "Izvori", href: "#sources" }, { label: "FAQ", href: "#faq" }];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <div className="max-w-7xl mx-auto px-3 md:px-4 py-2 md:py-3">
        <div className="flex items-center justify-between gap-3">
          <a href="#top" className="flex items-center gap-2 md:gap-3" aria-label="NetSec Violations — početna">
            <div className="p-1.5 md:p-2 rounded-lg bg-primary/10 border border-primary/20"><Shield className="w-4 h-4 md:w-5 md:h-5 text-primary" /></div>
            <span className="font-mono font-bold text-sm md:text-base text-foreground">NetSec <span className="text-primary">Violations</span></span>
          </a>
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map(item => (
              <DropdownMenu key={item.label}>
                <DropdownMenuTrigger asChild><Button variant="ghost" className="flex items-center gap-1 text-muted-foreground hover:text-foreground"><item.icon className="w-4 h-4" />{item.label}<ChevronDown className="w-3 h-3" /></Button></DropdownMenuTrigger>
                <DropdownMenuContent align="center" className="w-52 bg-popover border-border">
                  {item.items.map(sub => <DropdownMenuItem key={sub.href} asChild><a href={sub.href}>{sub.label}</a></DropdownMenuItem>)}
                </DropdownMenuContent>
              </DropdownMenu>
            ))}
          </div>
          <div className="flex items-center gap-1 md:gap-2">
            <LanguageSwitcher /><ThemeToggle />
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label={mobileMenuOpen ? "Zatvori izbornik" : "Otvori izbornik"}>
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </div>
      {mobileMenuOpen && <div className="lg:hidden border-t border-border bg-background px-4 py-3 grid grid-cols-2 gap-2">
        {links.map(link => <a key={link.href} href={link.href} onClick={() => setMobileMenuOpen(false)} className="text-sm text-muted-foreground hover:text-primary py-2">{link.label}</a>)}
      </div>}
    </nav>
  );
};
