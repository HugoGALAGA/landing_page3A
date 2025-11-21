import { Card } from "@/components/ui/card";

const Technologies = () => {
  const techStack = [
    {
      category: "Cliente de Juego",
      technologies: ["Python", "Pygame", "Moviepy"],
      color: "primary"
    },
    {
      category: "Backend y Base de Datos",
      technologies: ["Node.js", "Supabase"],
      color: "secondary"
    },
    {
      category: "Frontend y Despliegue",
      technologies: ["HTML/CSS/JS", "Tailwind CSS", "React"],
      color: "accent"
    }
  ];

  return (
    <section id="tecnologias" className="py-24 px-6 bg-muted/20">
      <div className="container mx-auto max-w-7xl">
        <h2 className="text-5xl font-bold text-center mb-4">
          Tecnologías{" "}
          <span className="bg-gradient-neon bg-clip-text text-transparent">
            Propuestas
          </span>
        </h2>
        
        <p className="text-center text-muted-foreground mb-16 text-lg">
          Stack tecnológico moderno y eficiente
        </p>
        
        <div className="grid md:grid-cols-3 gap-8">
          {techStack.map((stack, index) => (
            <Card 
              key={index}
              className={`p-8 bg-card border-${stack.color}/30 hover:border-${stack.color} transition-all duration-300 hover:shadow-glow-${stack.color}`}
            >
              <h3 className={`text-2xl font-bold text-${stack.color} mb-6 text-center`}>
                {stack.category}
              </h3>
              
              <div className="space-y-3">
                {stack.technologies.map((tech, techIndex) => (
                  <div 
                    key={techIndex}
                    className="bg-background/50 rounded-lg px-4 py-3 text-center font-medium border border-border/50"
                  >
                    {tech}
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Technologies;
