import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import BookCodex from './components/BookCodex.jsx';
import { fetchGitHubRepos, MOCK_PROJECTS } from './data/githubFetcher.js';

export default function App() {
  const [username, setUsername] = useState('kuberbassi');
  const [inputVal, setInputVal] = useState('kuberbassi');
  const [repos, setRepos] = useState(MOCK_PROJECTS);
  const [loading, setLoading] = useState(false);

  // Initialize Lenis Smooth Scroll for silky smooth viewport scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 2,
    });

    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(updateLenis);
    };
  }, []);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    fetchGitHubRepos(username)
      .then(data => {
        if (isMounted) {
          setRepos(data || MOCK_PROJECTS);
        }
      })
      .catch(err => {
        console.error('Error fetching user repositories:', err);
        if (isMounted) {
          setRepos(MOCK_PROJECTS);
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });
    return () => { isMounted = false; };
  }, [username]);

  const handleFetch = (e) => {
    e.preventDefault();
    if (inputVal.trim()) {
      setUsername(inputVal.trim());
    }
  };

  return (
    <div className="demo-container">
      <header className="demo-header">
        <h1 className="demo-title">3D Book Codex</h1>
        <p className="demo-subtitle">
          An interactive page-flip book for GitHub repositories and public projects.
        </p>

        <div className="controls-bar">
          <form onSubmit={handleFetch} className="input-group">
            <label htmlFor="gh-user">GitHub User:</label>
            <input 
              id="gh-user"
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="e.g. kuberbassi"
            />
            <button type="submit" className="btn btn-primary">
              {loading ? 'Syncing...' : 'Sync Repos'}
            </button>
          </form>
        </div>
      </header>

      {/* Main 3D Book Codex Showcase */}
      <section style={{ position: 'relative', width: '100%' }}>
        <BookCodex projectData={repos} />
      </section>

      {/* Integration & Usage Guide */}
      <div className="documentation">
        <h2 className="demo-section-heading">Integration & Usage Guide</h2>
        <div className="docs-grid">
          <div className="doc-card">
            <h3>1. Installation</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', fontSize: '0.9rem' }}>
              Install dependencies required for GSAP scroll triggers and React:
            </p>
            <pre>npm install gsap @gsap/react lenis</pre>
          </div>

          <div className="doc-card">
            <h3>2. Import &amp; render</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', fontSize: '0.9rem' }}>
              Pass your array of projects or GitHub API data directly to BookCodex:
            </p>
            <pre>{`import BookCodex from './BookCodex';

<BookCodex projectData={myRepos} />`}</pre>
          </div>
        </div>

        <div className="doc-card" style={{ marginTop: '1.5rem' }}>
          <h3>Component props</h3>
          <div className="table-scroll"><table className="props-table">
            <thead>
              <tr>
                <th>Prop</th>
                <th>Type</th>
                <th>Default</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="prop-name">projectData</td>
                <td>Array</td>
                <td>[]</td>
                <td>List of project objects containing title, desc, link, github, tech.</td>
              </tr>
            </tbody>
          </table></div>
        </div>
      </div>
      <footer className="site-footer">
        <span>© {new Date().getFullYear() <= 2026 ? '2026' : `2026-${String(new Date().getFullYear()).slice(-2)}`} <a href="https://kuberbassi.com">Kuber Bassi</a></span>
        <nav aria-label="Footer links">
          <a href="https://github.com/kuberbassi/3d-book-codex" aria-label="GitHub repository" title="GitHub"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 .5a12 12 0 0 0-3.8 23.38c.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.3.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.58A12 12 0 0 0 12 .5Z" /></svg></a>
          <a href="mailto:me@kuberbassi.com" aria-label="Email Kuber Bassi" title="Email"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg></a>
        </nav>
      </footer>
    </div>
  );
}
