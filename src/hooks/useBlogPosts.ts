import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  content?: string;
  seoTitle?: string;
  seoDescription?: string;
  featuredImage?: string;
  category?: string;
  tags?: string[];
  published: boolean;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export const useBlogPosts = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const fetchPosts = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock data
      const mockPosts: BlogPost[] = [
        {
          id: '1',
          title: 'Tendências em Arquitetura Sustentável 2025',
          slug: 'tendencias-arquitetura-sustentavel-2025',
          excerpt: 'Descubra as principais tendências em arquitetura sustentável para o próximo ano.',
          category: 'sustentabilidade',
          tags: ['sustentabilidade', 'tendências', '2025'],
          published: true,
          publishedAt: new Date('2024-09-15'),
          createdAt: new Date('2024-09-10'),
          updatedAt: new Date('2024-09-15')
        },
        {
          id: '2',
          title: 'Como Escolher o Arquiteto Ideal para Seu Projeto',
          slug: 'como-escolher-arquiteto-ideal',
          excerpt: 'Dicas essenciais para escolher o profissional certo para seu projeto.',
          category: 'dicas',
          tags: ['dicas', 'contratação', 'arquiteto'],
          published: true,
          publishedAt: new Date('2024-09-20'),
          createdAt: new Date('2024-09-18'),
          updatedAt: new Date('2024-09-20')
        }
      ];
      
      setPosts(mockPosts);
    } catch (error) {
      toast({
        title: "Erro ao carregar posts",
        description: "Tente novamente mais tarde.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return {
    posts,
    isLoading,
    refetch: fetchPosts
  };
};