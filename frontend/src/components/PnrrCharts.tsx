import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { transformDataByRegion, transformDataBySector } from '../utils/projectUtils';

interface Project {
  id: number;
  region: string;
  sector: string;
  totalFunding: number;
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

interface PnrrChartsProps {
  projects: Project[];
}

const PnrrCharts = ({ projects }: PnrrChartsProps) => {
  const regionData = transformDataByRegion(projects);
  const sectorData = transformDataBySector(projects);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Sector Distribution (Pie Chart) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-6 text-center">Funding by Sector</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={sectorData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {sectorData.map((_entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value: string | number | readonly (string | number)[] | undefined) => `€${Number(value || 0).toLocaleString()}`}
              />
              <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Regional Distribution (Bar Chart) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-6 text-center">Funding by Region</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={regionData} layout="vertical" margin={{ left: 20, right: 30 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f0f0f0" />
              <XAxis type="number" hide />
              <YAxis 
                dataKey="name" 
                type="category" 
                width={100} 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#4b5563', fontSize: 12 }}
              />
              <Tooltip 
                formatter={(value: string | number | readonly (string | number)[] | undefined) => `€${Number(value || 0).toLocaleString()}`}
                cursor={{ fill: '#f9fafb' }}
              />
              <Bar 
                dataKey="value" 
                fill="#3b82f6" 
                radius={[0, 4, 4, 0]}
                barSize={24}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default PnrrCharts;
