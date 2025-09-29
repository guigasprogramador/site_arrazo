import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

export interface Project {
  id: string;
  title: string;
  description?: string;
  category: string;
  status: string;
  imageUrl?: string;
  gallery?: string[];
  budget?: number;
  startDate?: Date;
  endDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export const useProjects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const fetchProjects = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock data
      const mockProjects: Project[] = [
        {
          id: '1',
          title: 'Casa Moderna Alphaville',
          description: 'Residência contemporânea com linhas clean',
          category: 'residencial',
          status: 'completed',
          imageUrl: '/assets/project-residential-1.jpg',
          budget: 850000,
          createdAt: new Date('2024-01-15'),
          updatedAt: new Date('2024-03-20')
        },
        {
          id: '2',
          title: 'Escritório Corporativo',
          description: 'Projeto comercial sustentável',
          category: 'comercial',
          status: 'in_progress',
          imageUrl: '/assets/project-commercial-1.jpg',
          budget: 1200000,
          createdAt: new Date('2024-02-10'),
          updatedAt: new Date('2024-09-15')
        }
      ];
      
      setProjects(mockProjects);
    } catch (error) {
      toast({
        title: "Erro ao carregar projetos",
        description: "Tente novamente mais tarde.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return {
    projects,
    isLoading,
    refetch: fetchProjects
  };
};