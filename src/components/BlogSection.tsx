import { Calendar, ArrowRight, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useBlogPosts } from '@/hooks/useBlogPosts';

const BlogSection = () => {
  const { posts, isLoading } = useBlogPosts();
  const articles = [
    {
      id: 1,
      title: "Tendências de Arquitetura Residencial em 2025",
      excerpt: "Descubra as principais tendências que vão dominar os projetos residenciais no próximo ano, desde sustentabilidade até tecnologia smart home.",
      category: "Tendências",
      author: "Marina Arrazo",
      date: "15 de Dezembro, 2024",
      readTime: "5 min",
      image: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=400&h=250&fit=crop",
      featured: true
    },
    {
      id: 2,
      title: "Como otimizar espaços pequenos com design inteligente",
      excerpt: "Soluções criativas e funcionais para maximizar cada metro quadrado do seu lar, criando ambientes amplos e organizados.",
      category: "Design",
      author: "Carlos Arrazo", 
      date: "10 de Dezembro, 2024",
      readTime: "7 min",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=250&fit=crop",
      featured: false
    },
    {
      id: 3,
      title: "Arquitetura sustentável: soluções que valorizam seu imóvel",
      excerpt: "Como implementar práticas sustentáveis em projetos arquitetônicos, reduzindo custos e aumentando o valor do imóvel.",
      category: "Sustentabilidade",
      author: "Ana Arrazo",
      date: "5 de Dezembro, 2024", 
      readTime: "6 min",
      image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=400&h=250&fit=crop",
      featured: false
    }
  ];

  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-accent/10 rounded-full mb-6">
            <span className="golden-accent text-sm font-medium">Blog & Insights</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
            Conhecimento que <span className="golden-accent">transforma espaços</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Mantenha-se atualizado com as últimas tendências, dicas e insights 
            do mundo da arquitetura e design de interiores.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Featured Article */}
          <div className="lg:col-span-2">
            <article className="bg-background rounded-2xl overflow-hidden shadow-[var(--shadow-card)] card-hover group">
              <div className="relative overflow-hidden">
                <img 
                  src={articles[0].image} 
                  alt={articles[0].title}
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium">
                    ✨ Em Destaque
                  </span>
                </div>
                <div className="absolute bottom-4 left-4">
                  <span className="bg-background/90 backdrop-blur-sm text-foreground px-3 py-1 rounded-full text-sm font-medium">
                    {articles[0].category}
                  </span>
                </div>
              </div>
              
              <div className="p-8">
                <h3 className="text-2xl font-serif font-semibold mb-4 group-hover:text-accent transition-colors">
                  {articles[0].title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {articles[0].excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <User className="h-4 w-4" />
                      <span>{articles[0].author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{articles[0].date}</span>
                    </div>
                    <span>{articles[0].readTime} de leitura</span>
                  </div>
                  
                  <button 
                    onClick={() => {
                      // Scroll to contact section to access full articles
                      const element = document.getElementById('contato');
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="text-accent hover:text-accent/80 font-medium group-hover:underline"
                  >
                    Ler artigo →
                  </button>
                </div>
              </div>
            </article>
          </div>

          {/* Other Articles */}
          <div className="space-y-8">
            {articles.slice(1).map((article) => (
              <article key={article.id} className="bg-background rounded-2xl overflow-hidden shadow-[var(--shadow-card)] card-hover group">
                <div className="relative overflow-hidden">
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-background/90 backdrop-blur-sm text-foreground px-3 py-1 rounded-full text-sm font-medium">
                      {article.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-3 group-hover:text-accent transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-muted-foreground">
                      <div className="flex items-center space-x-1 mb-1">
                        <User className="h-3 w-3" />
                        <span>{article.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3" />
                        <span>{article.date}</span>
                      </div>
                    </div>
                    
                    <span className="text-xs text-accent">{article.readTime}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Newsletter CTA */}
        <div className="bg-gradient-to-r from-accent/10 to-accent/5 p-8 rounded-2xl border border-accent/20 mt-16">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-serif font-semibold mb-4">
                Receba insights exclusivos
              </h3>
              <p className="text-muted-foreground">
                Assine nossa newsletter e seja o primeiro a conhecer as tendências 
                de arquitetura, dicas de design e nossos projetos mais recentes.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Seu melhor e-mail"
                className="flex-1 px-4 py-3 rounded-lg border border-border bg-background focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
              />
              <Button 
                onClick={(e) => {
                  e.preventDefault();
                  const emailInput = (e.target as HTMLElement).parentElement?.querySelector('input[type="email"]') as HTMLInputElement;
                  if (emailInput?.value) {
                    alert(`Obrigado! Em breve você receberá nossos insights no e-mail: ${emailInput.value}`);
                    emailInput.value = '';
                  } else {
                    alert('Por favor, insira um e-mail válido.');
                  }
                }}
                className="btn-hero whitespace-nowrap"
              >
                Assinar Newsletter
              </Button>
            </div>
          </div>
        </div>

        {/* View All */}
        <div className="text-center mt-12">
          <Button 
            onClick={() => {
              // Scroll to contact section to access blog
              const element = document.getElementById('contato');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="btn-outline-elegant group"
          >
            Ver Todos os Artigos
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
