import { useState } from 'react';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useProjects } from '@/hooks/useProjects';
import projectResidential from '@/assets/project-residential-1.jpg';
import projectCommercial from '@/assets/project-commercial-1.jpg';

const PortfolioSection = () => {
  const [activeCategory, setActiveCategory] = useState('todos');
  const { projects, isLoading } = useProjects();

  const categories = [
    { id: 'todos', name: 'Todos os Projetos' },
    { id: 'residencial', name: 'Residencial' },
    { id: 'comercial', name: 'Comercial' },
    { id: 'interiores', name: 'Interiores' }
  ];

  const mockProjects = [
    {
      id: 1,
      title: "Casa Moderna Alphaville",
      category: "residencial",
      type: "Residencial de Luxo",
      area: "450m²",
      year: "2024",
      image: projectResidential,
      description: "Projeto residencial com conceito minimalista e sustentável"
    },
    {
      id: 2,
      title: "Edifício Corporativo Central",
      category: "comercial", 
      type: "Comercial",
      area: "2.800m²",
      year: "2024",
      image: projectCommercial,
      description: "Complexo comercial com foco em eficiência energética"
    },
    {
      id: 3,
      title: "Loft Industrial Chic",
      category: "interiores",
      type: "Design de Interiores",
      area: "180m²", 
      year: "2023",
      image: projectResidential,
      description: "Transformação de galpão industrial em loft moderno"
    },
    {
      id: 4,
      title: "Residência Sustentável",
      category: "residencial",
      type: "Eco-Architecture",
      area: "320m²",
      year: "2023", 
      image: projectResidential,
      description: "Casa 100% sustentável com energia solar e captação de água"
    },
    {
      id: 5,
      title: "Shopping Premium",
      category: "comercial",
      type: "Varejo",
      area: "15.000m²",
      year: "2023",
      image: projectCommercial,
      description: "Centro comercial com arquitetura contemporânea"
    },
    {
      id: 6,
      title: "Penthouse Luxo",
      category: "interiores",
      type: "Alto Padrão",
      area: "400m²",
      year: "2024",
      image: projectResidential,
      description: "Design exclusivo para cobertura com vista panorâmica"
    }
  ];

  const filteredProjects = activeCategory === 'todos' 
    ? mockProjects 
    : mockProjects.filter(project => project.category === activeCategory);

  return (
    <section id="projetos" className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-accent/10 rounded-full mb-6">
            <span className="golden-accent text-sm font-medium">Nosso Portfólio</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
            Projetos que <span className="golden-accent">inspiram</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Conheça alguns dos nossos trabalhos mais marcantes, onde cada detalhe 
            foi pensado para criar espaços únicos e funcionais.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                activeCategory === category.id
                  ? 'bg-accent text-accent-foreground shadow-[var(--shadow-golden)]'
                  : 'bg-muted hover:bg-accent/20 text-muted-foreground hover:text-accent'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredProjects.map((project) => (
            <div 
              key={project.id}
              className="group bg-background rounded-2xl overflow-hidden shadow-[var(--shadow-card)] card-hover"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-4 right-4">
                    <div className="w-12 h-12 bg-background/90 rounded-full flex items-center justify-center">
                      <ExternalLink className="h-5 w-5 text-accent" />
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm golden-accent font-medium">{project.type}</span>
                  <span className="text-sm text-muted-foreground">{project.year}</span>
                </div>
                
                <h3 className="text-xl font-semibold mb-2 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-accent">{project.area}</span>
                  <button 
                    onClick={() => {
                      // Scroll to contact section for more details
                      const element = document.getElementById('contato');
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="text-sm text-accent hover:text-accent/80 font-medium group-hover:underline"
                  >
                    Ver detalhes →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button 
            onClick={() => {
              // Scroll to contact section to request portfolio
              const element = document.getElementById('contato');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="btn-outline-elegant group"
          >
            Ver Todos os Projetos
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;