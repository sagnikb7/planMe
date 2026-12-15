import { Link } from 'react-router-dom';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <main className="auth-root">
      <div className="auth-card text-center">
        <Link to="/" aria-label="planMe home" className="auth-brand">
          <Logo className="text-lg" />
        </Link>
        <h1 className="auth-title">Page not found</h1>
        <p className="mb-6 text-sm text-[var(--ds-color-text-muted)]">
          This page may have moved. Open your workspace or return to the home page.
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <Button asChild variant="spark">
            <Link to="/ideas">Open workspace</Link>
          </Button>
          <Button asChild variant="ghost">
            <Link to="/">Home</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
