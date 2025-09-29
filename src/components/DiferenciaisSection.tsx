import { Award, Palette, Users, Zap, Leaf, Shield } from 'lucide-react';

const DiferenciaisSection = () => {
  const diferenciais = [
    {
      icon: Palette,
      title: "Projetos Exclusivos sob Medida",
      description: "Cada projeto é único e desenvolvido especialmente para suas necessidades e personalidade."
    },
    {
      icon: Award,
      title: "Equipe Premiada",
      description: "Arquitetos experientes com reconhecimento nacional e internacional em grandes obras."
    },
    {
      icon: Zap,
      title: "Tecnologia Avançada",
      description: "Renderizações 3D hiper-realistas e metodologia BIM para máxima precisão."
    },
    {
      icon: Users,
      title: "Atendimento Personalizado",
      description: "Acompanhamento dedicado do início ao fim, com total transparência no processo."
    },
    {
      icon: Leaf,
      title: "Sustentabilidade e Inovação",
      description: "Soluções eco-friendly que valorizam seu investimento e preservam o meio ambiente."
    },
    {
      icon: Shield,
      title: "Garantia de Qualidade",
      description: "Rigoroso controle de qualidade e pós-entrega com suporte contínuo."
    }
  ];

  return (
    <section className="section-padding bg-muted/30">
      <div className="container-custom">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-accent/10 rounded-full mb-6">
            <span className="golden-accent text-sm font-medium">Por que escolher a Arrazo?</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
            Diferenciais que fazem a <span className="golden-accent">diferença</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Nossa expertise combina criatividade, tecnologia e excelência em atendimento 
            para entregar projetos que superam expectativas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {diferenciais.map((item, index) => (
            <div 
              key={index}
              className="bg-background p-8 rounded-2xl shadow-[var(--shadow-card)] card-hover group"
            >
              <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                <item.icon className="h-8 w-8 text-accent" />
              </div>
              
              <h3 className="text-xl font-semibold mb-4 group-hover:text-accent transition-colors">
                {item.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-accent/10 to-accent/5 p-8 rounded-2xl border border-accent/20">
            <h3 className="text-2xl font-serif font-semibold mb-4">
              Pronto para transformar seu espaço?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Agende uma consulta gratuita e descubra como podemos criar o projeto dos seus sonhos.
            </p>
            <button 
              onClick={() => {
                const element = document.getElementById('contato');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="btn-hero"
            >
              Agendar Consulta Gratuita
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DiferenciaisSection;