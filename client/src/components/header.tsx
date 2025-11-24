import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone } from "lucide-react";
import logoImage from "@assets/generated_images/burguer_sv_logo_design.png";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setIsMobileMenuOpen(false);
    }
  };

  const navItems = [
    { label: "Inicio", id: "hero" },
    { label: "Menú", id: "menu" },
    { label: "Promos", id: "promos" },
    { label: "Pedidos", id: "pedidos" },
    { label: "Ubicación", id: "ubicacion" },
    { label: "Contacto", id: "contacto" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md shadow-md" : "bg-background"
      }`}
      data-testid="header-main"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20 gap-4">
          <button
            onClick={() => scrollToSection("hero")}
            className="flex items-center gap-3 hover-elevate active-elevate-2 rounded-md p-2 -ml-2"
            data-testid="button-logo"
          >
            <img
              src={logoImage}
              alt="Burguer SV Logo"
              className="h-12 w-12 object-contain"
            />
            <div className="flex flex-col items-start">
              <span className="text-xl font-bold text-foreground">Burguer SV</span>
              <span className="text-xs text-muted-foreground">Rotisería</span>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-1" data-testid="nav-desktop">
            {navItems.map((item) => (
              <Button
                key={item.id}
                variant="ghost"
                onClick={() => scrollToSection(item.id)}
                className="text-base font-medium"
                data-testid={`link-nav-${item.id}`}
              >
                {item.label}
              </Button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Button
              size="lg"
              className="hidden sm:flex items-center gap-2 text-base font-semibold"
              onClick={() => scrollToSection("pedidos")}
              data-testid="button-order-header"
            >
              <Phone className="h-5 w-5" />
              PEDIR AHORA
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <nav
            className="lg:hidden border-t border-border py-4 animate-fade-in"
            data-testid="nav-mobile"
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Button
                  key={item.id}
                  variant="ghost"
                  onClick={() => scrollToSection(item.id)}
                  className="justify-start text-base font-medium"
                  data-testid={`link-nav-mobile-${item.id}`}
                >
                  {item.label}
                </Button>
              ))}
              <Button
                size="lg"
                className="sm:hidden mt-2 text-base font-semibold"
                onClick={() => scrollToSection("pedidos")}
                data-testid="button-order-mobile"
              >
                <Phone className="h-5 w-5 mr-2" />
                PEDIR AHORA
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
