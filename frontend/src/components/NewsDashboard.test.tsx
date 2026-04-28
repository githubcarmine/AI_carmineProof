import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import NewsDashboard from './NewsDashboard';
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

describe('NewsDashboard', () => {
  it('renders loading state placeholders', () => {
    (useQuery as any).mockReturnValue({
      isLoading: true,
    });

    const { container } = render(<NewsDashboard />, { wrapper });
    expect(container.querySelectorAll('.animate-pulse')).toHaveLength(4);
  });

  it('renders news articles', () => {
    const mockData = {
      content: [
        {
          id: 1,
          title: 'Official PNRR Update',
          summary: 'Latest government measures announced.',
          url: 'https://example.com/news1',
          source: 'Gov Agency',
          publishedAt: '2024-03-24T10:00:00Z',
        },
      ],
    };

    (useQuery as any).mockReturnValue({
      isLoading: false,
      data: mockData,
    });

    render(<NewsDashboard />, { wrapper });

    expect(screen.getByText('Official PNRR Update')).toBeDefined();
    expect(screen.getByText('Latest government measures announced.')).toBeDefined();
    expect(screen.getByText('Gov Agency')).toBeDefined();
    const link = screen.getByRole('link', { name: /Continua a leggere/i });
    expect(link.getAttribute('href')).toBe('https://example.com/news1');
  });
});
