import { apiClient, ApiResponse } from './apiClient';

// Types for Rate entities
export interface StandardRate {
  id: string;
  name: string;
  currency: string;
  amount: number;
  effective_date: string;
  expiry_date?: string;
  status: 'active' | 'inactive' | 'draft';
  created_at: string;
  updated_at: string;
}

export interface RateDefinition {
  id: string;
  name: string;
  description: string;
  rate_type: 'fixed' | 'variable' | 'tiered';
  calculation_method: string;
  parameters: Record<string, any>;
  status: 'active' | 'inactive' | 'draft';
  created_at: string;
  updated_at: string;
}

export interface CreateStandardRateInput {
  name: string;
  currency: string;
  amount: number;
  effective_date: string;
  expiry_date?: string;
}

export interface CreateRateDefinitionInput {
  name: string;
  description: string;
  rate_type: 'fixed' | 'variable' | 'tiered';
  calculation_method: string;
  parameters: Record<string, any>;
}

// API endpoints
const ENDPOINTS = {
  STANDARD_RATES: '/standard-rates',
  RATE_DEFINITIONS: '/rate-definitions',
} as const;

// Standard Rates API
export const standardRatesApi = {
  // Get all standard rates
  getAll: (): Promise<ApiResponse<StandardRate[]>> =>
    apiClient.get(ENDPOINTS.STANDARD_RATES),

  // Get standard rate by ID
  getById: (id: string): Promise<ApiResponse<StandardRate>> =>
    apiClient.get(`${ENDPOINTS.STANDARD_RATES}/${id}`),

  // Create new standard rate
  create: (data: CreateStandardRateInput): Promise<ApiResponse<StandardRate>> =>
    apiClient.post(ENDPOINTS.STANDARD_RATES, data),

  // Update standard rate
  update: (id: string, data: Partial<CreateStandardRateInput>): Promise<ApiResponse<StandardRate>> =>
    apiClient.put(`${ENDPOINTS.STANDARD_RATES}/${id}`, data),

  // Delete standard rate
  delete: (id: string): Promise<ApiResponse<void>> =>
    apiClient.delete(`${ENDPOINTS.STANDARD_RATES}/${id}`),
};

// Rate Definitions API
export const rateDefinitionsApi = {
  // Get all rate definitions
  getAll: (): Promise<ApiResponse<RateDefinition[]>> =>
    apiClient.get(ENDPOINTS.RATE_DEFINITIONS),

  // Get rate definition by ID
  getById: (id: string): Promise<ApiResponse<RateDefinition>> =>
    apiClient.get(`${ENDPOINTS.RATE_DEFINITIONS}/${id}`),

  // Create new rate definition
  create: (data: CreateRateDefinitionInput): Promise<ApiResponse<RateDefinition>> =>
    apiClient.post(ENDPOINTS.RATE_DEFINITIONS, data),

  // Update rate definition
  update: (id: string, data: Partial<CreateRateDefinitionInput>): Promise<ApiResponse<RateDefinition>> =>
    apiClient.put(`${ENDPOINTS.RATE_DEFINITIONS}/${id}`, data),

  // Delete rate definition
  delete: (id: string): Promise<ApiResponse<void>> =>
    apiClient.delete(`${ENDPOINTS.RATE_DEFINITIONS}/${id}`),
};
