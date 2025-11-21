import { Github } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-primary/20">
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="text-muted-foreground">
              Proyecto Final de <span className="text-primary font-semibold">Desarrollo Full Stack</span>
            </p>
            <p className="text-sm text-muted-foreground/70 mt-1">
              Ecosistema Dinky Battle © 2025
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-foreground/80 hover:text-primary transition-colors"
            >
              <Github className="w-5 h-5" />
              <span className="text-sm font-medium">GitHub Profile</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
