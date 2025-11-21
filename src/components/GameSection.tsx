import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import gameplayImage from "@/assets/vv2.png";

const GameSection = () => {
  return (
    <section id="juego" className="py-24 px-6">
      <div className="container mx-auto max-w-7xl">
        <h2 className="text-5xl font-bold text-center mb-4">
          Acerca de{" "}
          <span className="bg-gradient-accent bg-clip-text text-transparent">
            'Dinky Battle'
          </span>
        </h2>
        
        <p className="text-center text-muted-foreground mb-16 text-lg">
          Un juego de lucha 2D con sistema ELO integrado
        </p>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Gameplay Image */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-neon rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-300"></div>
            <img 
              src={gameplayImage}
              alt="Dinky Battle Gameplay"
              className="relative rounded-lg w-full shadow-2xl"
            />
          </div>
          
          {/* Description */}
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              <span className="text-primary font-semibold">Dinky Battle</span> es un juego 
              de lucha 2D donde cada victoria y derrota cuenta. El sistema ELO integrado 
              analiza tu rendimiento en cada partida para ofrecer un ranking justo y competitivo.
            </p>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              Desarrollado en <span className="text-accent font-semibold">Pygame</span>, 
              el juego combina mecánicas de combate clásicas con un sistema moderno de 
              estadísticas que conecta directamente con nuestra infraestructura web.
            </p>
            
            <div className="pt-4">
              <Button 
                size="lg"
                className="bg-gradient-neon hover:opacity-90 text-background font-bold shadow-glow-primary"
              >
                <Download className="w-5 h-5 mr-2" />
                Descargar Demo (.exe)
              </Button>
            </div>
            
            <div className="pt-6 border-t border-border/50">
              <h4 className="font-semibold text-lg mb-3 text-primary">Características:</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-accent">▸</span>
                  Combate 1v1 en tiempo real
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent">▸</span>
                  Sistema ELO automático
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent">▸</span>
                  Sincronización instantánea con el ranking web
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GameSection;
