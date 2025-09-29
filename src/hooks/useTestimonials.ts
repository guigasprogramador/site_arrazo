import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

export interface Testimonial {
  id: string;
  clientName: string;
  clientTitle?: string;
  clientCompany?: string;
  content: string;
  rating: number;
  imageUrl?: string;
  approved: boolean;
  featured: boolean;
  projectId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export const useTestimonials = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const fetchTestimonials = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock data
      const mockTestimonials: Testimonial[] = [
        {
          id: '1',
          clientName: 'Maria Silva',
          clientTitle: 'CEO',
          clientCompany: 'Tech Solutions',
          content: 'Trabalho excepcional! A Arrazo superou todas as nossas expectativas.',
          rating: 5,
          approved: true,
          featured: true,
          projectId: '1',
          createdAt: new Date('2024-08-15'),
          updatedAt: new Date('2024-08-15')
        },
        {
          id: '2',
          clientName: 'João Santos',
          clientTitle: 'Diretor',
          clientCompany: 'Construtora ABC',
          content: 'Profissionais competentes e projeto impecável. Recomendo sem reservas.',
          rating: 5,
          approved: true,
          featured: false,
          projectId: '2',
          createdAt: new Date('2024-09-10'),
          updatedAt: new Date('2024-09-10')
        }
      ];
      
      setTestimonials(mockTestimonials);
    } catch (error) {
      toast({
        title: "Erro ao carregar depoimentos",
        description: "Tente novamente mais tarde.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  return {
    testimonials,
    isLoading,
    refetch: fetchTestimonials
  };
};