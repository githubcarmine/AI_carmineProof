import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import PerformanceAnalysis from './PerformanceAnalysis';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Mock TanStack Query's useQuery
vi.mock('@tanstack/react-query', async () => {
  const actual = await vi.importActual('@tanstack/react-query');
  return {
    ...actual,
    useQuery: vi.fn(),
  };
});

import { useQuery } from '@tanstack/react-query';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
});

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
);

describe('PerformanceAnalysis', () => {
  it('renders performance metrics and charts', () => {
    const mockData = {
      content: [
        {
          id: 1,
          cup: 'CUP123',
          title: 'Explorer Project',
          sector: 'Health',
          region: 'Sicilia',
          totalFunding: 500000000,
          status: 'Gara avviata',
        },
      ],
      totalElements: 1,
    };

    (useQuery as any).mockReturnValue({
      isLoading: false,
      data: mockData,
    });

    render(<PerformanceAnalysis />, { wrapper });
    expect(screen.getByText(/Progetti Totali/i)).toBeDefined();
    expect(screen.getByText(/Totale Impegnato/i)).toBeDefined();
    expect(screen.getByText(/Sicilia/i)).toBeDefined();
  });
});
