import { formatNumber } from '../../utils/formatters';

export function StatCard({ title, value, icon: Icon, trend, trendLabel, valueColorClass = "text-foreground" }) {
  return (
    <div className="bg-card text-card-foreground border border-border rounded-xl p-6 shadow-sm flex flex-col hover:border-primary/30 transition-all duration-300 hover:shadow-md group h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{title}</h3>
        {Icon && (
          <div className={`w-10 h-10 rounded-full flex items-center justify-center bg-secondary/50 group-hover:bg-opacity-80 transition-colors duration-300`}>
            <Icon className={`w-5 h-5 ${valueColorClass === 'text-foreground' ? 'text-primary' : valueColorClass}`} />
          </div>
        )}
      </div>
      <div className="mt-auto">
        <div className={`text-4xl font-bold ${valueColorClass}`}>
          {formatNumber(value)}
        </div>
        {(trend || trendLabel) && (
          <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1 font-medium">
            {trend && (
              <span className={trend > 0 ? 'text-destructive' : 'text-success'}>
                {trend > 0 ? '+' : ''}{trend}%
              </span>
            )}
            <span>{trendLabel}</span>
          </p>
        )}
      </div>
    </div>
  );
}
