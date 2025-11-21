import { ArrowDown } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-background/70 backdrop-blur-sm"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <h1 className="text-6xl md:text-7xl font-bold mb-6 animate-float">
          <span className="bg-gradient-neon bg-clip-text text-transparent">
            Ecosistema de Juego
          </span>
          <br />
          <span className="text-foreground">
            y Ranking Full Stack
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
          Conectando un cliente de escritorio Pygame con una plataforma web moderna 
          para el análisis de datos en tiempo real.
        </p>
        
        <div className="flex items-center justify-center gap-2 text-sm text-primary animate-pulse-glow">
          <ArrowDown className="w-5 h-5" />
          <span className="font-medium">Haz scroll para explorar la arquitectura del proyecto</span>
        </div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse-glow"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse-glow"></div>
    </section>
  );
};

export default Hero;
