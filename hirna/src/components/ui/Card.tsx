import * as React from 'react';

export function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={[
      'rounded-lg border border-slate-300 bg-white shadow-soft',
      className,
    ].join(' ')}>
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={["px-5 py-4 border-b border-slate-300", className].join(' ')}>{children}</div>;
}

export function CardContent({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={["px-5 py-4", className].join(' ')}>{children}</div>;
}

