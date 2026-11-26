import { cn } from '@/utils/helpers';

export default function Card({ children, className = '', hover = true }) {
  return (
    <div
      className={cn(
        'bg-white rounded-xl border border-slate-200/80 shadow-sm p-5',
        hover && 'hover:shadow-md hover:border-slate-300 transition-all duration-200',
        className
      )}
    >
      {children}
    </div>
  );
}

Card.Header = function CardHeader({ title, subtitle, action, className = '' }) {
  return (
    <div className={cn('flex items-start justify-between pb-4 border-b border-slate-100 mb-4', className)}>
      <div>
        <h3 className="font-semibold text-slate-900 text-lg">{title}</h3>
        {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
};

Card.Body = function CardBody({ children, className = '' }) {
  return <div className={cn('text-sm text-slate-600', className)}>{children}</div>;
};

Card.Footer = function CardFooter({ children, className = '' }) {
  return (
    <div className={cn('pt-4 border-t border-slate-100 mt-4 flex items-center justify-between', className)}>
      {children}
    </div>
  );
};
