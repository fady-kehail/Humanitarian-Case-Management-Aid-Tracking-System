import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import client from './client';

export const useCases = (params: any) => {
  return useQuery({
    queryKey: ['cases', params],
    queryFn: async () => {
      const res = await client.get('/cases', { params });
      return res.data.data;
    },
  });
};

export const useCase = (id: string) => {
  return useQuery({
    queryKey: ['case', id],
    queryFn: async () => {
      const res = await client.get(`/cases/${id}`);
      return res.data.data;
    },
    enabled: !!id,
  });
};

export const useCreateCase = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: any) => {
      const res = await client.post('/cases', data);
      return res.data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cases'] });
    },
  });
};

export const useUpdateCaseStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const res = await client.patch(`/cases/${id}/status`, { status });
      return res.data.data;
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['cases'] });
      queryClient.invalidateQueries({ queryKey: ['case', id] });
    },
  });
};
