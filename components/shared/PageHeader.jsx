import Link from 'next/link';

export default function PageHeader({ title, subtitle, breadcrumbs }) {
  return (
    <div className="bg-primary text-white py-12 md:py-16">
      <div className="container mx-auto px-4 text-center md:text-left">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">{title}</h1>
        {subtitle && <p className="text-primary-foreground/80 max-w-2xl text-lg mb-6">{subtitle}</p>}
        
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="flex items-center justify-center md:justify-start gap-2 text-sm text-primary-foreground/80">
            {breadcrumbs.map((bc, idx) => (
              <span key={idx} className="flex items-center gap-2">
                {bc.href ? (
                  <Link href={bc.href} className="hover:text-white transition-colors">
                    {bc.label}
                  </Link>
                ) : (
                  <span className="text-white font-medium">{bc.label}</span>
                )}
                {idx < breadcrumbs.length - 1 && <span>/</span>}
              </span>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
}
