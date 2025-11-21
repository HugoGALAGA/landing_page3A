import { Card } from "@/components/ui/card";
import { Gamepad2, Server, Globe, ArrowRight } from "lucide-react";

const Architecture = () => {
  return (
    <section id="arquitectura" className="py-24 px-6">
      <div className="container mx-auto max-w-7xl">
        <h2 className="text-5xl font-bold text-center mb-4">
          <span className="bg-gradient-accent bg-clip-text text-transparent">
            Flujo de Datos
          </span>
          {" "}y Arquitectura
        </h2>
        
        <p className="text-center text-muted-foreground mb-16 text-lg">
          Un sistema completo de tres capas interconectadas
        </p>
        
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Cliente Card */}
          <Card className="p-8 bg-card border-primary/30 hover:border-primary transition-all duration-300 hover:shadow-glow-primary">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center shadow-glow-primary">
                <Gamepad2 className="w-10 h-10 text-primary" />
              </div>
            </div>
            
            <h3 className="text-2xl font-bold text-primary mb-4 text-center">
              1. Generador de Datos
            </h3>
            
            <p className="text-center text-sm mb-4 font-semibold text-accent">
              (Pygame)
            </p>
            
            <p className="text-muted-foreground text-center leading-relaxed">
              Un cliente (videojuego 1v1) recopila las estadísticas 
              de cada partida y las envía a una base de datos.
            </p>
          </Card>
          
          {/* Arrow 1 */}
          <div className="hidden md:flex justify-center items-center">
            <div className="flex flex-col items-center gap-2 -mx-16">
              <ArrowRight className="w-12 h-12 text-primary animate-pulse-glow" />
              <span className="text-xs font-mono text-primary bg-primary/10 px-3 py-1 rounded-full">
                POST /matches
              </span>
            </div>
          </div>
          
          {/* Backend Card */}
          <Card className="p-8 bg-card border-secondary/30 hover:border-secondary transition-all duration-300 hover:shadow-glow-secondary md:col-start-2">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full bg-secondary/20 flex items-center justify-center shadow-glow-secondary">
                <Server className="w-10 h-10 text-secondary" />
              </div>
            </div>
            
            <h3 className="text-2xl font-bold text-secondary mb-4 text-center">
              2. Servidor de Lógica
            </h3>
            
            <p className="text-center text-sm mb-4 font-semibold text-accent">
              y Datos
            </p>
            
            <p className="text-muted-foreground text-center leading-relaxed">
              Se calcula las estadisticas y se obtine la informacion necesaria de los jugadores, se 
              procesa las estadísticas y actualiza la base de datos.
            </p>
          </Card>
          
          {/* Arrow 2 */}
          <div className="hidden md:flex justify-center items-center md:col-start-2">
            <div className="flex flex-col items-center gap-2 -mx-16">
              <ArrowRight className="w-12 h-12 text-secondary animate-pulse-glow" />
              <span className="text-xs font-mono text-secondary bg-secondary/10 px-3 py-1 rounded-full">
                GET /ranking
              </span>
            </div>
          </div>
          
          {/* Frontend Card */}
          <Card className="p-8 bg-card border-accent/30 hover:border-accent transition-all duration-300 hover:shadow-glow-accent md:col-start-3 md:row-start-1">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center shadow-glow-accent">
                <Globe className="w-10 h-10 text-accent" />
              </div>
            </div>
            
            <h3 className="text-2xl font-bold text-accent mb-4 text-center">
              3. Visualizador
            </h3>
            
            <p className="text-center text-sm mb-4 font-semibold text-primary">
              de Datos
            </p>
            
            <p className="text-muted-foreground text-center leading-relaxed">
              Una aplicación web recibe la informacion de la base de datos para mostrar un ranking de jugadores 
              en tiempo real, completando el ciclo de datos.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Architecture;
