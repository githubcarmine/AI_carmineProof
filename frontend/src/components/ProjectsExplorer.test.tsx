import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ProjectsExplorer from './ProjectsExplorer';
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

describe('ProjectsExplorer', () => {
  it('renders loading state', () => {
    (useQuery as any).mockReturnValue({
      isLoading: true,
    });

    const { container } = render(<ProjectsExplorer />, { wrapper });
    expect(container.querySelectorAll('.animate-pulse')).toHaveLength(2);
  });

  it('renders project cards', () => {
    const mockData = {
      content: [
        {
          id: 1,
          cup: 'CUP123',
          title: 'Explorer Project',
          sector: 'Health',
          region: 'Sicilia',
          totalFunding: 500000,
          status: 'Gara avviata',
        },
      ],
    };

    (useQuery as any).mockReturnValue({
      isLoading: false,
      data: mockData,
    });

    render(<ProjectsExplorer />, { wrapper });

    expect(screen.getByText('Explorer Project')).toBeDefined();
    expect(screen.getByText('CUP123')).toBeDefined();
    expect(screen.getAllByText('Sicilia')).toHaveLength(2); // In select and in card
    expect(screen.getByText('€500,000')).toBeDefined();
  });
});
