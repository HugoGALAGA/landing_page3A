import { Button } from "@/components/ui/button";
import { Github } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-primary/20">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold bg-gradient-neon bg-clip-text text-transparent">
            Ecosistema Dinky Battle
          </h1>
          
          <div className="flex items-center gap-8">
            <a 
              href="#arquitectura" 
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
            >
              Arquitectura
            </a>
            <a 
              href="#tecnologias" 
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
            >
              Tecnologías
            </a>
            <a 
              href="#juego" 
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
            >
              Sobre el Juego
            </a>
            
            <Button 
              variant="outline" 
              size="sm"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground shadow-glow-primary"
            >
              <Github className="w-4 h-4 mr-2" />
              Ver en GitHub
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
