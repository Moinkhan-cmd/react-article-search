import { useMemo, useState } from 'react';
import { articles } from './data';

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function highlight(text, query) {
  if (!query) return text;

  const safeQuery = escapeRegExp(query);
  const pattern = new RegExp(`(${safeQuery})`, 'gi');
  const parts = String(text).split(pattern);

  if (parts.length === 1) return text;

  return parts.map((part, index) => {
    const isMatch = pattern.test(part);
    pattern.lastIndex = 0;

    return isMatch ? <mark key={index}>{part}</mark> : <span key={index}>{part}</span>;
  });
}

export default function App() {
  const [query, setQuery] = useState('');

  const trimmed = query.trim();

  const filtered = useMemo(() => {
    if (!trimmed) return articles;

    const q = trimmed.toLowerCase();
    return articles.filter((a) => {
      return (
        a.title.toLowerCase().includes(q) ||
        a.content.toLowerCase().includes(q)
      );
    });
  }, [trimmed]);

  return (
    <div className="page">
      <div className="container">
        <header className="header">
          <h1 className="title">Article Search</h1>
          <p className="subtitle">Type to filter by title or content.</p>

          <input
            className="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            aria-label="Search articles"
          />
        </header>

        <main className="results">
          <div className="meta">
            <span>
              {filtered.length} result{filtered.length === 1 ? '' : 's'}
              {trimmed ? ' for ' : ''}
              {trimmed ? <strong>“{trimmed}”</strong> : null}
            </span>
          </div>

          {filtered.length === 0 ? (
            <div className="empty">No matches found.</div>
          ) : (
            filtered.map((a) => (
              <article className="card" key={a.id}>
                <h2 className="cardTitle">{highlight(a.title, trimmed)}</h2>
                <p className="cardBody">{highlight(a.content, trimmed)}</p>
              </article>
            ))
          )}
        </main>
      </div>
    </div>
  );
}
