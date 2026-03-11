import { useQuery } from '@tanstack/react-query';
import client from './client';

export const useDashboardSummary = () => {
  return useQuery({
    queryKey: ['dashboard-summary'],
    queryFn: async () => {
      const res = await client.get('/dashboard/summary');
      return res.data.data;
    },
  });
};

export const useDashboardTrends = () => {
  return useQuery({
    queryKey: ['dashboard-trends'],
    queryFn: async () => {
      const res = await client.get('/dashboard/trends');
      return res.data.data;
    },
  });
};

export const useDashboardPriority = () => {
  return useQuery({
    queryKey: ['dashboard-priority'],
    queryFn: async () => {
      const res = await client.get('/dashboard/priority-distribution');
      return res.data.data;
    },
  });
};

export const useDashboardAidType = () => {
  return useQuery({
    queryKey: ['dashboard-aid-type'],
    queryFn: async () => {
      const res = await client.get('/dashboard/aid-by-type');
      return res.data.data;
    },
  });
};
