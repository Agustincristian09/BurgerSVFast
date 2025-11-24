import { Card } from "@/components/ui/card";
import { MapPin, Clock, Phone, Mail } from "lucide-react";

export function Location() {
  const businessInfo = {
    address: "Av. Principal 1234, Buenos Aires, Argentina",
    phone: "+54 11 1234-5678",
    email: "burguer.sv@example.com",
    hours: [
      { day: "Lunes a Viernes", time: "11:00 - 15:00 | 18:00 - 23:30" },
      { day: "Sábados", time: "11:00 - 23:30" },
      { day: "Domingos y Feriados", time: "11:00 - 23:00" },
    ],
  };

  return (
    <section id="ubicacion" className="py-16 md:py-24 bg-background" data-testid="section-location">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground" data-testid="text-location-title">
            Ubicación y Horarios
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Visitanos o pedí delivery. Estamos para servirte
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <div className="space-y-6">
            <Card className="p-6 space-y-4">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10 flex-shrink-0">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-foreground">Dirección</h3>
                  <p className="text-muted-foreground" data-testid="text-address">
                    {businessInfo.address}
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 space-y-4">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10 flex-shrink-0">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <div className="space-y-3 flex-1">
                  <h3 className="text-xl font-bold text-foreground">Horarios de atención</h3>
                  {businessInfo.hours.map((schedule, index) => (
                    <div key={index} className="flex justify-between items-center" data-testid={`text-hours-${index}`}>
                      <span className="font-medium text-foreground">{schedule.day}</span>
                      <span className="text-muted-foreground">{schedule.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Card className="p-6 hover-elevate active-elevate-2 transition-all">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-primary/10">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Teléfono</p>
                    <a
                      href={`tel:${businessInfo.phone}`}
                      className="font-semibold text-foreground hover:text-primary transition-colors"
                      data-testid="link-phone"
                    >
                      {businessInfo.phone}
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover-elevate active-elevate-2 transition-all">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-primary/10">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <a
                      href={`mailto:${businessInfo.email}`}
                      className="font-semibold text-foreground hover:text-primary transition-colors break-all"
                      data-testid="link-email"
                    >
                      {businessInfo.email}
                    </a>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          <div className="h-[500px] rounded-md overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d52563.18094069285!2d-58.445388!3d-34.603722!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcca3b4ef90cbd%3A0xa0b3812e88e88e33!2sBuenos%20Aires%2C%20Argentina!5e0!3m2!1ses!2s!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación Burguer SV"
              data-testid="map-location"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
