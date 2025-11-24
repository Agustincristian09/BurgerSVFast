import { Card } from "@/components/ui/card";
import { Clock, ChefHat, Scale, DollarSign } from "lucide-react";

export function WhyChooseUs() {
  const features = [
    {
      icon: Clock,
      title: "Rápido",
      description: "Delivery en 30-40 minutos. Tu comida caliente cuando la necesitás",
      color: "text-primary",
    },
    {
      icon: ChefHat,
      title: "Casero",
      description: "Recetas tradicionales preparadas como en casa, todos los días",
      color: "text-secondary",
    },
    {
      icon: Scale,
      title: "Abundante",
      description: "Porciones generosas que te dejan satisfecho. Calidad garantizada",
      color: "text-accent",
    },
    {
      icon: DollarSign,
      title: "Económico",
      description: "Los mejores precios de la zona sin sacrificar calidad",
      color: "text-primary",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-muted/30" data-testid="section-why-choose-us">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground" data-testid="text-why-title">
            ¿Por qué elegirnos?
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Más de 15 años sirviendo las mejores comidas de la zona
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="p-8 text-center space-y-4 hover-elevate active-elevate-2 transition-all duration-300"
                data-testid={`card-feature-${index}`}
              >
                <div className="flex justify-center">
                  <div className="p-4 rounded-full bg-primary/10">
                    <Icon className={`h-10 w-10 ${feature.color}`} />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-foreground" data-testid={`text-feature-title-${index}`}>
                  {feature.title}
                </h3>
                <p className="text-base text-muted-foreground" data-testid={`text-feature-description-${index}`}>
                  {feature.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
