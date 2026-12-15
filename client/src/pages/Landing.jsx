import './Landing.css';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, List, LockKeyhole, Pin } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';

const INITIAL_TASKS = [true, false];

const EXAMPLE_IDEAS = [
  {
    id: 'reading',
    title: 'A better reading corner',
    date: 'Today',
    details: 'Move the chair by the window. Read a chapter after dinner and see if it needs a lamp.',
    done: 'Measure the alcove',
    next: 'Look for a secondhand lamp',
    tags: ['home', 'weekend'],
    pinned: true,
  },
  {
    id: 'market',
    title: 'Sunday market notes',
    date: 'Yesterday',
    details: 'The tomato stall by the bakery had the good ones. Go early next week before they sell out.',
    done: 'Find the Sunday opening time',
    next: 'Bring the blue tote',
    tags: ['food', 'weekend'],
  },
  {
    id: 'shelf',
    title: 'Shelf dimensions',
    date: 'Tuesday',
    details: 'The wall is 92 cm wide. Leave a little room on the left so the cupboard door can swing.',
    done: 'Measure the wall',
    next: 'Check where the studs are',
    tags: ['home', 'projects'],
  },
];

function WorkspaceExample() {
  const [selectedId, setSelectedId] = useState(EXAMPLE_IDEAS[0].id);
  const [sampleTasks, setSampleTasks] = useState({});
  const idea = EXAMPLE_IDEAS.find(({ id }) => id === selectedId);
  const checkedTasks = sampleTasks[idea.id] ?? INITIAL_TASKS;

  function updateTask(index, checked) {
    setSampleTasks((current) => ({
      ...current,
      [idea.id]: (current[idea.id] ?? INITIAL_TASKS).map((value, taskIndex) => (
        taskIndex === index ? checked : value
      )),
    }));
  }

  return (
    <section className="landing-example" aria-labelledby="example-title">
      <div className="landing-example-bar">
        <h2 id="example-title">Example workspace</h2>
        <span className="landing-example-caption">Pick an idea to explore</span>
        <select
          className="landing-example-picker"
          aria-label="Sample idea"
          value={selectedId}
          onChange={(event) => setSelectedId(event.target.value)}
        >
          {EXAMPLE_IDEAS.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
        </select>
      </div>
      <div className="landing-example-layout">
        <div className="landing-example-index">
          <p><List size={15} aria-hidden="true" /> Ideas</p>
          <ul>
            {EXAMPLE_IDEAS.map(({ id, title, pinned }) => (
              <li key={id}>
                <button type="button" aria-pressed={id === selectedId} onClick={() => setSelectedId(id)}>
                  {pinned && <Pin size={12} aria-hidden="true" />}
                  {title}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <article className="landing-example-note" aria-live="polite">
          <div className="landing-example-content" key={idea.id}>
            <p className="landing-example-date">{idea.date}</p>
            <h3>{idea.title}</h3>
            <p>{idea.details}</p>
            <ul className="landing-example-tasks">
              {[idea.done, idea.next].map((task, index) => (
                <li key={task}>
                  <label>
                    <input
                      type="checkbox"
                      checked={checkedTasks[index]}
                      onChange={(event) => updateTask(index, event.target.checked)}
                    />
                    <span>{task}</span>
                  </label>
                </li>
              ))}
            </ul>
            <div className="landing-example-meta">
              <div className="landing-example-tags">
                {idea.tags.map((tag) => <span className="tag-chip" key={tag}>{tag}</span>)}
              </div>
              <span className="landing-example-progress">{checkedTasks.filter(Boolean).length} of {checkedTasks.length} done</span>
            </div>
          </div>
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
            <p className="landing-subhead">A private workspace for the links you send yourself, the lists you keep, and the ideas you swear you’ll remember.</p>
            <Button asChild size="lg" variant="spark" className="landing-primary">
              <Link to={user ? '/ideas' : '/register'}>
                {user ? 'Open workspace' : 'Create free account'}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <WorkspaceExample />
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
          <Link to="/design-system">Design system</Link>
          <a href="https://github.com/sagnikb7/planMe">Source code</a>
        </nav>
      </footer>
    </div>
  );
}
