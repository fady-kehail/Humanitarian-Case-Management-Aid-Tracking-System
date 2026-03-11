import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import client from './client';

export const useDistributions = (params: any) => {
  return useQuery({
    queryKey: ['distributions', params],
    queryFn: async () => {
      const res = await client.get('/aid', { params });
      return res.data.data;
    },
  });
};

export const useBeneficiaryHistory = (id: string) => {
  return useQuery({
    queryKey: ['aid-history', id],
    queryFn: async () => {
      const res = await client.get(`/aid/beneficiary/${id}`);
      return res.data.data;
    },
    enabled: !!id,
  });
};

export const useCreateDistribution = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: any) => {
      const res = await client.post('/aid', data);
      return res.data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['distributions'] });
    },
  });
};

export const useUpdateDistributionStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const res = await client.patch(`/aid/${id}/status`, { status });
      return res.data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['distributions'] });
    },
  });
};
