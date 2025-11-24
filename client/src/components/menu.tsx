import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { UtensilsCrossed } from "lucide-react";
import type { Category, Product } from "@shared/schema";
import { categories } from "@shared/schema";

export function Menu() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("Pollos");

  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products/category", selectedCategory],
  });

  const getImagePath = (imageName: string) => {
    try {
      return new URL(`../../../attached_assets/generated_images/${imageName}`, import.meta.url).href;
    } catch {
      return "";
    }
  };

  return (
    <section id="menu" className="py-16 md:py-24 bg-background" data-testid="section-menu">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 space-y-4">
          <div className="flex items-center justify-center gap-2">
            <UtensilsCrossed className="h-8 w-8 text-primary" />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground" data-testid="text-menu-title">
              Nuestro Menú
            </h2>
          </div>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Comida casera preparada con los mejores ingredientes
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="lg"
              onClick={() => setSelectedCategory(category)}
              className="text-base font-semibold min-w-[120px]"
              data-testid={`button-category-${category.toLowerCase()}`}
            >
              {category}
            </Button>
          ))}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <Card key={i} className="overflow-hidden">
                <Skeleton className="aspect-square w-full" />
                <div className="p-5 space-y-3">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-8 w-20" />
                    <Skeleton className="h-6 w-16" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((item) => (
              <Card
                key={item.id}
                className="overflow-hidden hover-elevate active-elevate-2 transition-all duration-300 group"
                data-testid={`card-menu-item-${item.id}`}
              >
                <div className="relative overflow-hidden aspect-square">
                  <img
                    src={getImagePath(item.image)}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 space-y-3">
                  <h3 className="text-xl font-bold text-foreground" data-testid={`text-item-name-${item.id}`}>
                    {item.name}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2" data-testid={`text-item-description-${item.id}`}>
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary" data-testid={`text-item-price-${item.id}`}>
                      ${item.price}
                    </span>
                    <Badge variant="secondary" className="text-xs">
                      {selectedCategory}
                    </Badge>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {!isLoading && products.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-muted-foreground">
              No hay productos disponibles en esta categoría
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
