import { describe, it, expect } from 'vitest';
import { transformDataByRegion, transformDataBySector } from '../utils/projectUtils';

const mockProjects = [
  { id: 1, region: 'Lazio', sector: 'Digital', totalFunding: 1000 },
  { id: 2, region: 'Lazio', sector: 'Green', totalFunding: 2000 },
  { id: 3, region: 'Lombardy', sector: 'Digital', totalFunding: 500 },
];

describe('PnrrCharts Data Transformation', () => {
  it('aggregates funding by region correctly', () => {
    const result = transformDataByRegion(mockProjects);
    expect(result).toHaveLength(2);
    expect(result.find(r => r.name === 'Lazio')?.value).toBe(3000);
    expect(result.find(r => r.name === 'Lombardy')?.value).toBe(500);
  });

  it('aggregates funding by sector correctly', () => {
    const result = transformDataBySector(mockProjects);
    expect(result).toHaveLength(2);
    expect(result.find(s => s.name === 'Digital')?.value).toBe(1500);
    expect(result.find(s => s.name === 'Green')?.value).toBe(2000);
  });
});
