import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MessageCircle, Phone, MapPin } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

export function OrderSection() {
  const phoneNumber = "5491112345678";
  const whatsappMessage = encodeURIComponent(
    "Hola! Me gustaría hacer un pedido de Burguer SV. ¿Qué tienen disponible hoy?"
  );

  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${phoneNumber}?text=${whatsappMessage}`, "_blank");
  };

  const handlePhoneClick = () => {
    window.location.href = `tel:${phoneNumber}`;
  };

  return (
    <section id="pedidos" className="py-16 md:py-24 bg-primary/5" data-testid="section-orders">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground" data-testid="text-orders-title">
            Hacé tu pedido
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Elegí tu plato favorito y escribinos. ¡Es súper fácil!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <Card className="p-8 space-y-6 hover-elevate active-elevate-2 transition-all">
            <div className="flex justify-center">
              <div className="p-4 rounded-full bg-green-500/10">
                <SiWhatsapp className="h-12 w-12 text-green-600" />
              </div>
            </div>
            <div className="text-center space-y-2">
              <h3 className="text-2xl font-bold text-foreground">WhatsApp</h3>
              <p className="text-muted-foreground">
                La forma más rápida de hacer tu pedido
              </p>
            </div>
            <Button
              size="lg"
              className="w-full text-lg font-semibold bg-green-600 text-white border-green-600"
              onClick={handleWhatsAppClick}
              data-testid="button-whatsapp-order"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Pedir por WhatsApp
            </Button>
          </Card>

          <Card className="p-8 space-y-6 hover-elevate active-elevate-2 transition-all">
            <div className="flex justify-center">
              <div className="p-4 rounded-full bg-primary/10">
                <Phone className="h-12 w-12 text-primary" />
              </div>
            </div>
            <div className="text-center space-y-2">
              <h3 className="text-2xl font-bold text-foreground">Teléfono</h3>
              <p className="text-muted-foreground">
                Llamanos y te atendemos al instante
              </p>
            </div>
            <Button
              size="lg"
              variant="outline"
              className="w-full text-lg font-semibold"
              onClick={handlePhoneClick}
              data-testid="button-phone-order"
            >
              <Phone className="mr-2 h-5 w-5" />
              Llamar ahora
            </Button>
          </Card>
        </div>

        <div className="mt-12 text-center">
          <Card className="max-w-2xl mx-auto p-6 bg-accent/20">
            <div className="flex items-start gap-4">
              <MapPin className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
              <div className="text-left space-y-2">
                <h4 className="text-lg font-semibold text-foreground">
                  También hacemos take away
                </h4>
                <p className="text-muted-foreground">
                  Retirá tu pedido en nuestro local y ahorrá el costo de envío. 
                  Preparamos todo en 15-20 minutos.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
