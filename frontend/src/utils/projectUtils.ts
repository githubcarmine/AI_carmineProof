interface Project {
  id: number;
  region: string;
  sector: string;
  totalFunding: number;
}

export const transformDataByRegion = (projects: Project[]) => {
  const map = projects.reduce((acc, project) => {
    acc[project.region] = (acc[project.region] || 0) + project.totalFunding;
    return acc;
  }, {} as Record<string, number>);

  return Object.entries(map).map(([name, value]) => ({ name, value }));
};

export const transformDataBySector = (projects: Project[]) => {
  const map = projects.reduce((acc, project) => {
    acc[project.sector] = (acc[project.sector] || 0) + project.totalFunding;
    return acc;
  }, {} as Record<string, number>);

  return Object.entries(map).map(([name, value]) => ({ name, value }));
};
