export function PageContainer({ children, title, action }) {
  return (
    <div className="flex-1 flex flex-col min-h-0 overflow-hidden page-transition-enter">
      <div className="p-6 pb-2">
        <div className="flex items-center justify-between mb-4">
          {title && <h2 className="text-2xl font-bold tracking-tight">{title}</h2>}
          {action && <div>{action}</div>}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-6 pb-6">
        {children}
      </div>
    </div>
  );
}
