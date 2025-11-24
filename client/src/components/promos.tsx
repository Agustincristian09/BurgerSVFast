import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Sparkles } from "lucide-react";
import type { Promo } from "@shared/schema";

export function Promos() {
  const { data: promos = [], isLoading } = useQuery<Promo[]>({
    queryKey: ["/api/promos"],
  });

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

  const getImagePath = (imageName: string) => {
    try {
      return new URL(`../../../attached_assets/generated_images/${imageName}`, import.meta.url).href;
    } catch {
      return "";
    }
  };

  return (
    <section id="promos" className="py-16 md:py-24 bg-accent/20" data-testid="section-promos">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 space-y-4">
          <div className="flex items-center justify-center gap-2">
            <Sparkles className="h-8 w-8 text-primary" />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground" data-testid="text-promos-title">
              Promos del día
            </h2>
            <Sparkles className="h-8 w-8 text-primary" />
          </div>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Aprovechá nuestras promociones especiales con los mejores precios
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {Array.from({ length: 4 }).map((_, i) => (
              <Card key={i} className="overflow-hidden">
                <Skeleton className="aspect-square w-full" />
                <div className="p-5 space-y-3">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                  <div className="flex items-baseline gap-2">
                    <Skeleton className="h-8 w-20" />
                    <Skeleton className="h-6 w-16" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {promos.map((promo) => (
              <Card
                key={promo.id}
                className="overflow-hidden hover-elevate active-elevate-2 transition-all duration-300 cursor-pointer group"
                data-testid={`card-promo-${promo.id}`}
              >
                <div className="relative overflow-hidden aspect-square">
                  <Badge className="absolute top-3 left-3 z-10 bg-primary text-primary-foreground font-bold text-sm px-3 py-1">
                    PROMO
                  </Badge>
                  <img
                    src={getImagePath(promo.image)}
                    alt={promo.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 space-y-3">
                  <h3 className="text-xl font-bold text-foreground" data-testid={`text-promo-title-${promo.id}`}>
                    {promo.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2" data-testid={`text-promo-description-${promo.id}`}>
                    {promo.description}
                  </p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-primary" data-testid={`text-promo-price-${promo.id}`}>
                      ${promo.price}
                    </span>
                    {promo.originalPrice && (
                      <span className="text-lg text-muted-foreground line-through">
                        ${promo.originalPrice}
                      </span>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {!isLoading && promos.length === 0 && (
          <div className="text-center py-12 mb-8">
            <p className="text-xl text-muted-foreground">
              No hay promociones disponibles en este momento
            </p>
          </div>
        )}

        <div className="text-center">
          <Button
            size="lg"
            className="text-lg font-semibold"
            onClick={() => scrollToSection("pedidos")}
            data-testid="button-promos-order"
          >
            Pedir estas promos
          </Button>
        </div>
      </div>
    </section>
  );
}
