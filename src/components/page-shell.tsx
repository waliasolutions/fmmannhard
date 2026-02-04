import { ReactNode } from 'react';

type PageShellProps = {
  title: string;
  description?: string;
  children?: ReactNode;
};

export function PageShell({ title, description, children }: PageShellProps) {
  return (
    <div className="section-spacing">
      <div className="container-shell">
        <h1 className="text-4xl font-semibold">{title}</h1>
        {description ? <p className="mt-3 text-text-secondary">{description}</p> : null}
        <div className="mt-8">{children}</div>
      </div>
    </div>
  );
}
