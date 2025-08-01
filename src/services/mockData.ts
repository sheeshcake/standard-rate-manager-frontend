import { StandardRate, RateDefinition } from 'services/ratesApi';

// Demo data for testing TanStack Query without a real backend
export const demoStandardRates: StandardRate[] = [
  {
    id: '1',
    name: 'Basic Hourly Rate',
    currency: 'USD',
    amount: 75.00,
    effective_date: '2024-01-01',
    expiry_date: '2024-12-31',
    status: 'active',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    name: 'Premium Consulting Rate',
    currency: 'USD',
    amount: 150.00,
    effective_date: '2024-01-01',
    status: 'active',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
  {
    id: '3',
    name: 'Emergency Response Rate',
    currency: 'USD',
    amount: 200.00,
    effective_date: '2024-06-01',
    status: 'draft',
    created_at: '2024-05-15T00:00:00Z',
    updated_at: '2024-05-15T00:00:00Z',
  },
];

export const demoRateDefinitions: RateDefinition[] = [
  {
    id: '1',
    name: 'Standard Hourly Billing',
    description: 'Fixed hourly rate for standard services',
    rate_type: 'fixed',
    calculation_method: 'hourly',
    parameters: {
      minimum_hours: 1,
      rounding: 'quarter_hour',
    },
    status: 'active',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    name: 'Tiered Project Rate',
    description: 'Variable rate based on project complexity',
    rate_type: 'tiered',
    calculation_method: 'project_based',
    parameters: {
      tier_1: { hours: 40, rate: 100 },
      tier_2: { hours: 80, rate: 120 },
      tier_3: { hours: 120, rate: 150 },
    },
    status: 'active',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
];

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock API functions that simulate real API calls
export const mockStandardRatesApi = {
  getAll: async () => {
    await delay(800); // Simulate network delay
    return {
      data: demoStandardRates,
      message: 'Standard rates retrieved successfully',
      success: true,
    };
  },

  getById: async (id: string) => {
    await delay(500);
    const rate = demoStandardRates.find(r => r.id === id);
    if (!rate) {
      throw new Error(`Standard rate with ID ${id} not found`);
    }
    return {
      data: rate,
      message: 'Standard rate retrieved successfully',
      success: true,
    };
  },

  create: async (data: any) => {
    await delay(1000);
    const newRate: StandardRate = {
      id: Date.now().toString(),
      ...data,
      status: 'draft' as const,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    
    // Add to demo data (in memory only)
    demoStandardRates.push(newRate);
    
    return {
      data: newRate,
      message: 'Standard rate created successfully',
      success: true,
    };
  },
};

export const mockRateDefinitionsApi = {
  getAll: async () => {
    await delay(600);
    return {
      data: demoRateDefinitions,
      message: 'Rate definitions retrieved successfully',
      success: true,
    };
  },

  getById: async (id: string) => {
    await delay(400);
    const definition = demoRateDefinitions.find(d => d.id === id);
    if (!definition) {
      throw new Error(`Rate definition with ID ${id} not found`);
    }
    return {
      data: definition,
      message: 'Rate definition retrieved successfully',
      success: true,
    };
  },
};
