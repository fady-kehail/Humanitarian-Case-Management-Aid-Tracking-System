import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import client from './client';

export const useBeneficiaries = (params: any) => {
  return useQuery({
    queryKey: ['beneficiaries', params],
    queryFn: async () => {
      const res = await client.get('/beneficiaries', { params });
      return res.data.data;
    },
  });
};

export const useBeneficiary = (id: string) => {
  return useQuery({
    queryKey: ['beneficiary', id],
    queryFn: async () => {
      const res = await client.get(`/beneficiaries/${id}`);
      return res.data.data;
    },
    enabled: !!id,
  });
};

export const useCreateBeneficiary = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: any) => {
      const res = await client.post('/beneficiaries', data);
      return res.data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['beneficiaries'] });
    },
  });
};

export const useUpdateBeneficiary = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      const res = await client.patch(`/beneficiaries/${id}`, data);
      return res.data.data;
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['beneficiaries'] });
      queryClient.invalidateQueries({ queryKey: ['beneficiary', id] });
    },
  });
};
