import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

const PROTOCOL_COLORS = {
  'TCP': 'hsl(var(--primary))',
  'UDP': 'hsl(var(--warning))',
  'ICMP': 'hsl(var(--muted-foreground))',
  'DNS': 'hsl(var(--primary))', // Or another shade if preferred, but primary is fine
};

const DEFAULT_COLORS = [
  'hsl(var(--primary))',
  'hsl(var(--accent))',
  'hsl(var(--warning))',
  'hsl(var(--destructive))',
  'hsl(var(--success))',
];

const getColorForProtocol = (name, index) => {
  if (PROTOCOL_COLORS[name]) return PROTOCOL_COLORS[name];
  return DEFAULT_COLORS[index % DEFAULT_COLORS.length];
};

export function ProtocolChart({ data = {} }) {
  const chartData = Object.entries(data).map(([name, value]) => ({ name, value })).filter(d => d.value > 0);

  if (!chartData || chartData.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-muted-foreground bg-secondary/10 rounded-lg border border-dashed border-border">
        <span className="text-xs font-medium">No protocol data available.</span>
      </div>
    );
  }

  return (
    <div className="h-full w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="45%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getColorForProtocol(entry.name, index)} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ backgroundColor: 'hsl(var(--popover))', borderColor: 'hsl(var(--border))', color: 'hsl(var(--popover-foreground))', borderRadius: '0.5rem' }}
            itemStyle={{ color: 'hsl(var(--popover-foreground))' }}
          />
          <Legend verticalAlign="bottom" height={36} iconType="circle" />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
