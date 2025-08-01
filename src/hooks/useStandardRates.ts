import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { mockStandardRatesApi } from 'services/mockData';

// Query keys for caching
export const STANDARD_RATES_QUERY_KEYS = {
  all: ['standardRates'] as const,
  lists: () => [...STANDARD_RATES_QUERY_KEYS.all, 'list'] as const,
  list: (filters: Record<string, any> = {}) => [...STANDARD_RATES_QUERY_KEYS.lists(), filters] as const,
  details: () => [...STANDARD_RATES_QUERY_KEYS.all, 'detail'] as const,
  detail: (id: string) => [...STANDARD_RATES_QUERY_KEYS.details(), id] as const,
} as const;

// ==============================|| STANDARD RATES HOOKS ||============================== //

// Hook to get all standard rates
export const useStandardRates = () => {
  return useQuery({
    queryKey: STANDARD_RATES_QUERY_KEYS.list(),
    queryFn: async () => {
      const response = await mockStandardRatesApi.getAll();
      return response.data;
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

// Hook to get a single standard rate by ID
export const useStandardRate = (id: string) => {
  return useQuery({
    queryKey: STANDARD_RATES_QUERY_KEYS.detail(id),
    queryFn: async () => {
      const response = await mockStandardRatesApi.getById(id);
      return response.data;
    },
    enabled: !!id, // Only run query if ID is provided
  });
};

// Hook to create a new standard rate
export const useCreateStandardRate = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: any) => mockStandardRatesApi.create(data),
    onSuccess: (response) => {
      // Invalidate and refetch standard rates list
      queryClient.invalidateQueries({ queryKey: STANDARD_RATES_QUERY_KEYS.lists() });
      
      // Optionally add the new rate to the cache
      queryClient.setQueryData(
        STANDARD_RATES_QUERY_KEYS.detail(response.data.id),
        response.data
      );
    },
    onError: (error) => {
      console.error('Error creating standard rate:', error);
    },
  });
};

// Hook to update a standard rate
export const useUpdateStandardRate = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => {
      // Simulate update for demo
      return Promise.resolve({ data: { id, ...data }, success: true });
    },
    onSuccess: (response, variables) => {
      // Update the specific rate in cache
      queryClient.setQueryData(
        STANDARD_RATES_QUERY_KEYS.detail(variables.id),
        response.data
      );
      
      // Invalidate the list to ensure consistency
      queryClient.invalidateQueries({ queryKey: STANDARD_RATES_QUERY_KEYS.lists() });
    },
    onError: (error) => {
      console.error('Error updating standard rate:', error);
    },
  });
};

// Hook to delete a standard rate
export const useDeleteStandardRate = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => {
      // Simulate delete for demo
      return Promise.resolve({ success: true });
    },
    onSuccess: (_, deletedId) => {
      // Remove the deleted rate from cache
      queryClient.removeQueries({ queryKey: STANDARD_RATES_QUERY_KEYS.detail(deletedId) });
      
      // Invalidate the list to ensure consistency
      queryClient.invalidateQueries({ queryKey: STANDARD_RATES_QUERY_KEYS.lists() });
    },
    onError: (error) => {
      console.error('Error deleting standard rate:', error);
    },
  });
};
