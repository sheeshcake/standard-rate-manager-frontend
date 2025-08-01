import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { mockRateDefinitionsApi } from 'services/mockData';

// Query keys for caching
export const RATE_DEFINITIONS_QUERY_KEYS = {
  all: ['rateDefinitions'] as const,
  lists: () => [...RATE_DEFINITIONS_QUERY_KEYS.all, 'list'] as const,
  list: (filters: Record<string, any> = {}) => [...RATE_DEFINITIONS_QUERY_KEYS.lists(), filters] as const,
  details: () => [...RATE_DEFINITIONS_QUERY_KEYS.all, 'detail'] as const,
  detail: (id: string) => [...RATE_DEFINITIONS_QUERY_KEYS.details(), id] as const,
} as const;

// ==============================|| RATE DEFINITIONS HOOKS ||============================== //

// Hook to get all rate definitions
export const useRateDefinitions = () => {
  return useQuery({
    queryKey: RATE_DEFINITIONS_QUERY_KEYS.list(),
    queryFn: async () => {
      const response = await mockRateDefinitionsApi.getAll();
      return response.data;
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

// Hook to get a single rate definition by ID
export const useRateDefinition = (id: string) => {
  return useQuery({
    queryKey: RATE_DEFINITIONS_QUERY_KEYS.detail(id),
    queryFn: async () => {
      const response = await mockRateDefinitionsApi.getById(id);
      return response.data;
    },
    enabled: !!id, // Only run query if ID is provided
  });
};

// Hook to create a new rate definition
export const useCreateRateDefinition = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: any) => {
      // Simulate create for demo
      return Promise.resolve({ data: { id: Date.now().toString(), ...data }, success: true });
    },
    onSuccess: (response) => {
      // Invalidate and refetch rate definitions list
      queryClient.invalidateQueries({ queryKey: RATE_DEFINITIONS_QUERY_KEYS.lists() });
      
      // Optionally add the new rate definition to the cache
      queryClient.setQueryData(
        RATE_DEFINITIONS_QUERY_KEYS.detail(response.data.id),
        response.data
      );
    },
    onError: (error) => {
      console.error('Error creating rate definition:', error);
    },
  });
};

// Hook to update a rate definition
export const useUpdateRateDefinition = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => {
      // Simulate update for demo
      return Promise.resolve({ data: { id, ...data }, success: true });
    },
    onSuccess: (response, variables) => {
      // Update the specific rate definition in cache
      queryClient.setQueryData(
        RATE_DEFINITIONS_QUERY_KEYS.detail(variables.id),
        response.data
      );
      
      // Invalidate the list to ensure consistency
      queryClient.invalidateQueries({ queryKey: RATE_DEFINITIONS_QUERY_KEYS.lists() });
    },
    onError: (error) => {
      console.error('Error updating rate definition:', error);
    },
  });
};

// Hook to delete a rate definition
export const useDeleteRateDefinition = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => {
      // Simulate delete for demo
      return Promise.resolve({ success: true });
    },
    onSuccess: (_, deletedId) => {
      // Remove the deleted rate definition from cache
      queryClient.removeQueries({ queryKey: RATE_DEFINITIONS_QUERY_KEYS.detail(deletedId) });
      
      // Invalidate the list to ensure consistency
      queryClient.invalidateQueries({ queryKey: RATE_DEFINITIONS_QUERY_KEYS.lists() });
    },
    onError: (error) => {
      console.error('Error deleting rate definition:', error);
    },
  });
};
