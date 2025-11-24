import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import heroImage from "@assets/generated_images/hero_rotisserie_chicken_image.png";

export function Hero() {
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
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      data-testid="section-hero"
    >
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.4)), url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight"
            data-testid="text-hero-title"
          >
            Comida casera, rápida y abundante
          </h1>
          
          <p
            className="text-xl sm:text-2xl md:text-3xl text-white/90 font-medium"
            data-testid="text-hero-subtitle"
          >
            Delivery y take away todo el día
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button
              size="lg"
              className="text-lg h-14 px-8 font-semibold text-white bg-primary border-2 border-primary-border shadow-lg"
              onClick={() => scrollToSection("pedidos")}
              data-testid="button-hero-order"
            >
              Hacer pedido
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg h-14 px-8 font-semibold text-white border-2 border-white/80 bg-white/10 backdrop-blur-sm"
              onClick={() => scrollToSection("menu")}
              data-testid="button-hero-menu"
            >
              Ver menú
            </Button>
          </div>
        </div>

        <button
          onClick={() => scrollToSection("promos")}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/80 hover:text-white transition-colors animate-bounce"
          data-testid="button-scroll-down"
        >
          <ChevronDown className="h-10 w-10" />
        </button>
      </div>
    </section>
  );
}
