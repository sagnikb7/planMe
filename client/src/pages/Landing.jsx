import './Landing.css';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, List, LockKeyhole, Lightbulb, Pin, Search, Tags } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';

function WorkspaceExample() {
  return (
    <section className="landing-example" aria-labelledby="example-title">
      <div className="landing-example-bar">
        <h2 id="example-title">Example workspace</h2>
        <div><Search size={14} aria-hidden="true" /> <span>Search ideas</span></div>
      </div>
      <div className="landing-example-layout">
        <div className="landing-example-index">
          <p><List size={14} aria-hidden="true" /> Ideas</p>
          <ul>
            <li className="landing-example-selected"><Pin size={12} aria-hidden="true" /> A better reading corner</li>
            <li>Sunday market notes</li>
            <li>Shelf dimensions</li>
          </ul>
        </div>
        <article className="landing-example-note">
          <p className="landing-example-date">Today</p>
          <h3>A better reading corner</h3>
          <p>Try the chair by the window. Check the light before buying a floor lamp.</p>
          <ul className="landing-example-tasks">
            <li><span className="landing-example-check is-done"><Check size={11} aria-hidden="true" /></span> <span><span className="sr-only">Done: </span>Measure the alcove</span></li>
            <li><span className="landing-example-check" aria-hidden="true" /> <span><span className="sr-only">To do: </span>Look for a secondhand lamp</span></li>
          </ul>
          <div className="landing-example-tags"><span className="tag-chip">home</span><span className="tag-chip">weekend</span></div>
        </article>
      </div>
    </section>
  );
}

export default function Landing() {
  const { user } = useAuth();

  return (
    <div className="landing-root">
      <header className="landing-header landing-container">
        <Link to="/" aria-label="planMe home" className="landing-brand"><Logo /></Link>
        <nav aria-label="Account">
          {user ? (
            <Link to="/ideas">Open workspace <ArrowUpRight size={14} aria-hidden="true" /></Link>
          ) : (
            <Link to="/login">Sign in <ArrowUpRight size={14} aria-hidden="true" /></Link>
          )}
        </nav>
      </header>

      <main className="landing-container">
        <section className="landing-intro" aria-labelledby="landing-title">
          <div className="landing-hero">
            <h1 id="landing-title" className="landing-headline">
              <span>Write it down.</span>
              <span className="landing-headline-accent">Find it again.</span>
            </h1>
            <p className="landing-subhead">
              A private place for notes, links, and ideas you want to keep.
            </p>
            <Button asChild size="lg" variant="spark" className="landing-primary">
              <Link to={user ? '/ideas' : '/register'}>
                {user ? 'Open workspace' : 'Create free account'}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <WorkspaceExample />
        </section>

        <section className="landing-details" aria-label="Ways to use planMe">
          <div className="landing-details-grid">
            <article>
              <Lightbulb size={18} aria-hidden="true" />
              <h3>Capture</h3>
              <p>Notes, links, checklists</p>
            </article>
            <article>
              <Tags size={18} aria-hidden="true" />
              <h3>Organize</h3>
              <p>Tags and pins</p>
            </article>
            <article>
              <Search size={18} aria-hidden="true" />
              <h3>Revisit</h3>
              <p>Find what you saved</p>
            </article>
          </div>
        </section>
      </main>

      <footer className="landing-footer landing-container">
        <div>
          <Logo />
          <p><LockKeyhole size={12} aria-hidden="true" /> © {new Date().getFullYear()} planMe · Private to your account</p>
        </div>
        <nav aria-label="Footer">
          <Link to="/terms">Terms</Link>
          <Link to="/privacy">Privacy</Link>
          <a href="https://github.com/sagnikb7/planMe">Source code</a>
        </nav>
      </footer>
    </div>
  );
}
