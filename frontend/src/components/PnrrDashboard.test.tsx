import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import PnrrDashboard from './PnrrDashboard';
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

describe('PnrrDashboard', () => {
  it('renders loading state', () => {
    (useQuery as any).mockReturnValue({
      isLoading: true,
    });

    render(<PnrrDashboard />, { wrapper });
    expect(screen.getByText(/Sincronizzazione Dati/i)).toBeDefined();
  });

  it('renders dashboard with project data', () => {
    const mockData = {
      content: [
        {
          id: 1,
          cup: 'CUP123',
          title: 'Project Alpha',
          sector: 'Digital',
          region: 'Lazio',
          totalFunding: 1000000,
          status: 'Active',
        },
      ],
      totalElements: 1,
    };

    (useQuery as any).mockReturnValue({
      isLoading: false,
      data: mockData,
    });

    render(<PnrrDashboard />, { wrapper });

    // Check KPIs
    expect(screen.getByText(/Progetti Monitorati/i)).toBeDefined();
    expect(screen.getAllByText('1')).toHaveLength(2); // Progetti Monitorati and Investimento Totale (1.0M)

    // Check Table
    expect(screen.getByText('Project Alpha')).toBeDefined();
    expect(screen.getByText('CUP123')).toBeDefined();
    expect(screen.getByText('Lazio')).toBeDefined();
  });
});
