import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import client from './client';

export const useUsers = () => {
  return useQuery({
    queryKey: ['users'],
    queryFn: async () => {
      const res = await client.get('/admin/users');
      return res.data.data;
    },
  });
};

export const useCreateUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: any) => {
      const res = await client.post('/admin/users', data);
      return res.data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
};

export const useAuditLogs = (params: any) => {
  return useQuery({
    queryKey: ['audit-logs', params],
    queryFn: async () => {
      const res = await client.get('/admin/audit-logs', { params });
      return res.data.data;
    },
  });
};
