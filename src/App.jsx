import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { GithubLogo, EnvelopeSimple } from '@phosphor-icons/react';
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
          <a href="https://github.com/kuberbassi/3d-book-codex" aria-label="GitHub repository" title="GitHub"><GithubLogo size={20} aria-hidden="true" /></a>
          <a href="mailto:me@kuberbassi.com" aria-label="Email Kuber Bassi" title="Email"><EnvelopeSimple size={20} aria-hidden="true" /></a>
        </nav>
      </footer>
    </div>
  );
}
