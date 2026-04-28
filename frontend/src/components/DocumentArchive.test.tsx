import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import DocumentArchive from './DocumentArchive';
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

describe('DocumentArchive', () => {
  it('renders documentation sections', () => {
    vi.mocked(useQuery).mockReturnValue({
      isLoading: false,
      data: [],
    } as any);

    render(<DocumentArchive />, { wrapper });
    expect(screen.getByText(/In Primo Piano/i)).toBeDefined();
    expect(screen.getByText(/Archivio Centrale Documentazione/i)).toBeDefined();
  });
});
