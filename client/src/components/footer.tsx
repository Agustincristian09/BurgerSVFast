import { Facebook, Instagram, Twitter } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
    { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
    { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
    { icon: SiWhatsapp, href: "https://wa.me/5491112345678", label: "WhatsApp" },
  ];

  const paymentMethods = ["Efectivo", "Débito", "Crédito", "Transferencia", "MercadoPago"];

  return (
    <footer id="contacto" className="bg-card border-t border-card-border" data-testid="footer-main">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-foreground">Burguer SV</h3>
            <p className="text-muted-foreground">
              Comida casera, rápida y abundante desde 2008. 
              La mejor rotisería de la zona.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-md hover-elevate active-elevate-2 transition-all"
                    aria-label={social.label}
                    data-testid={`link-social-${social.label.toLowerCase()}`}
                  >
                    <Icon className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold text-foreground">Horarios</h3>
            <div className="space-y-2 text-sm">
              <div>
                <p className="font-medium text-foreground">Lunes a Viernes</p>
                <p className="text-muted-foreground">11:00 - 15:00 | 18:00 - 23:30</p>
              </div>
              <div>
                <p className="font-medium text-foreground">Sábados</p>
                <p className="text-muted-foreground">11:00 - 23:30</p>
              </div>
              <div>
                <p className="font-medium text-foreground">Domingos y Feriados</p>
                <p className="text-muted-foreground">11:00 - 23:00</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold text-foreground">Medios de Pago</h3>
            <div className="flex flex-wrap gap-2">
              {paymentMethods.map((method, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-muted rounded-md text-sm font-medium text-muted-foreground"
                  data-testid={`badge-payment-${index}`}
                >
                  {method}
                </span>
              ))}
            </div>
            <p className="text-sm text-muted-foreground pt-2">
              Aceptamos todos los medios de pago
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold text-foreground">Contacto</h3>
            <div className="space-y-2 text-sm">
              <div>
                <p className="font-medium text-foreground">Teléfono</p>
                <a
                  href="tel:+541112345678"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  data-testid="link-footer-phone"
                >
                  +54 11 1234-5678
                </a>
              </div>
              <div>
                <p className="font-medium text-foreground">Email</p>
                <a
                  href="mailto:burguer.sv@example.com"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  data-testid="link-footer-email"
                >
                  burguer.sv@example.com
                </a>
              </div>
              <div>
                <p className="font-medium text-foreground">Dirección</p>
                <p className="text-muted-foreground">
                  Av. Principal 1234<br />
                  Buenos Aires, Argentina
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p data-testid="text-copyright">
              © {currentYear} Burguer SV Rotisería. Todos los derechos reservados.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-primary transition-colors">
                Términos y Condiciones
              </a>
              <span>|</span>
              <a href="#" className="hover:text-primary transition-colors">
                Política de Privacidad
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
