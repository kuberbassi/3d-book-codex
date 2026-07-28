/**
 * GitHub Fetcher & Fallback Mock Repositories
 */

export const MOCK_PROJECTS = [
  {
    id: "mock-1",
    title: "Zenith OS",
    desc: "Next-generation spatial workspace and web desktop environment built with WebGL and React.",
    tech: ["React", "WebGL", "TypeScript"],
    language: "TypeScript",
    stars: 42,
    link: "https://github.com/kuberbassi",
    github: "https://github.com/kuberbassi"
  },
  {
    id: "mock-2",
    title: "Adhikar AI",
    desc: "AI-driven legal assistance and civic awareness engine trained on constitutional frameworks.",
    tech: ["Python", "PyTorch", "FastAPI"],
    language: "Python",
    stars: 28,
    link: "https://github.com/kuberbassi",
    github: "https://github.com/kuberbassi"
  },
  {
    id: "mock-3",
    title: "Chrono-Trace",
    desc: "High-frequency distributed trace visualizer for microservice telemetry architectures.",
    tech: ["Go", "WebAssembly", "Rust"],
    language: "Go",
    stars: 19,
    link: "https://github.com/kuberbassi",
    github: "https://github.com/kuberbassi"
  },
  {
    id: "mock-4",
    title: "Resonance Engine",
    desc: "Real-time browser audio synthesis & spatial audio reverb engine.",
    tech: ["WebAudio", "JavaScript", "DSP"],
    language: "JavaScript",
    stars: 35,
    link: "https://github.com/kuberbassi",
    github: "https://github.com/kuberbassi"
  },
  {
    id: "mock-5",
    title: "Aether UI",
    desc: "Futuristic dark-mode UI component system designed for dense analytical applications.",
    tech: ["CSS", "React", "Framer"],
    language: "TypeScript",
    stars: 54,
    link: "https://github.com/kuberbassi",
    github: "https://github.com/kuberbassi"
  },
  {
    id: "mock-6",
    title: "Hyper-Grid DB",
    desc: "Embedded in-memory column storage engine optimized for telemetry indexing.",
    tech: ["C++", "SIMD", "CMake"],
    language: "C++",
    stars: 61,
    link: "https://github.com/kuberbassi",
    github: "https://github.com/kuberbassi"
  }
];

export async function fetchGitHubRepos(username = 'kuberbassi') {
  try {
    const res = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=12`);
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    const data = await res.json();
    
    if (Array.isArray(data) && data.length > 0) {
      return data.map(repo => ({
        id: repo.id || repo.name,
        // GitHub repository names are case-sensitive display data. Preserve the
        // exact spelling, separators, and capitalization returned by the API.
        title: repo.name,
        desc: repo.description || 'Public GitHub repository auto-synced to book codex.',
        tech: [repo.language || 'Code', `★ ${repo.stargazers_count}`].filter(Boolean),
        language: repo.language || 'Code',
        stars: repo.stargazers_count,
        link: repo.homepage || repo.html_url,
        github: repo.html_url
      }));
    }
  } catch (err) {
    console.warn(`[GitHubFetcher] Fetch failed for ${username}, using mock projects:`, err);
  }
  return MOCK_PROJECTS;
}
