# 📖 3D Book Codex

[![React](https://img.shields.io/badge/React-19-blue.svg?logo=react)](https://react.dev/)
[![GSAP](https://img.shields.io/badge/GSAP-3.14-green.svg?logo=greensock)](https://greensock.com/gsap/)
[![Vite](https://img.shields.io/badge/Vite-6.0-purple.svg?logo=vite)](https://vitejs.dev/)
[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-yellow.svg)](LICENSE)

An interactive, **3D page-flip book component for React** powered by **GSAP**. Designed for showcasing GitHub repositories, digital archives, project portfolios, or interactive documentation with a realistic leather & parchment codex experience.

---

## ✨ Features

- **Realistic 3D Page Flip**: Physics-inspired 180° page rotation with dynamic 3D depth and z-index stack reordering.
- **Leather & Parchment Aesthetics**: Rich crimson leather outer cover, brass endcaps, sewn spine binding, and aged parchment pages.
- **GitHub Sync Integration**: Auto-fetches user public repositories directly from the GitHub REST API with graceful fallback to mock projects.
- **Interactive & Accessible Controls**:
  - Top corner interactive turn zones (click left/right page corners)
  - Keyboard shortcuts (`←` Previous / `→` Next)
  - Bottom floating navigation bar with sheet count indicators
- **Smooth Viewport Scrolling**: Integrated with [Lenis](https://lenis.darkroom.engineering/) smooth scroll for silky page interactions.
- **Fully Responsive**: Adapts seamlessly across desktop, tablet, and mobile screens.

---

## Rendering and integration

`BookCodex` accepts a `projectData` array. It groups projects into chapters of two, creates index pages in groups of ten, and pairs pages into front/back sheets. CSS supplies the perspective and page surfaces; GSAP rotates the cover and sheets while adjusting depth and stacking. When project data changes, the component closes the existing book before replacing its pages. Corner controls and arrow keys navigate the sheets.

The example below imports the component from this repository; it is not presented as a published npm package. The GitHub fetcher maps repositories into project records and provides mock data when fetching fails. Supply your own project data and test behavior for your target screen sizes and reduced-motion needs.

## 📁 Directory Structure

```
3d-book-codex/
├── public/
│   └── favicon.svg           # Application favicon icon
├── src/
│   ├── components/
│   │   ├── BookCodex.jsx     # Main 3D Book Codex React component
│   │   └── BookCodex.css     # 3D perspective, cover, spine & page styles
│   ├── data/
│   │   └── githubFetcher.js  # GitHub REST API fetcher & fallback mock data
│   ├── App.jsx               # Demo showcase & interactive GitHub sync form
│   ├── index.css             # Global dark theme tokens & documentation layout
│   └── main.jsx              # React app mounting point
├── index.html                # Main HTML entry with Google Fonts
├── package.json              # Project dependencies & scripts
└── vite.config.js            # Vite configuration
```

---

## 🚀 Quick Start

### 1. Prerequisites
- Node.js (v18+ recommended)
- npm or yarn

### 2. Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/kuberbassi/3d-book-codex.git
cd 3d-book-codex
npm install
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 💻 Component Usage

### Basic Example

```jsx
import BookCodex from './components/BookCodex';

const myProjects = [
  {
    id: "proj-1",
    title: "Zenith OS",
    desc: "Next-generation spatial workspace and web desktop environment.",
    tech: ["React", "WebGL", "TypeScript"],
    link: "https://github.com/user/zenith-os",
    github: "https://github.com/user/zenith-os"
  },
  {
    id: "proj-2",
    title: "Chrono Trace",
    desc: "High-frequency distributed trace visualizer for microservices.",
    tech: ["Go", "WebAssembly"],
    link: "https://github.com/user/chrono-trace",
    github: "https://github.com/user/chrono-trace"
  }
];

export default function App() {
  return <BookCodex projectData={myProjects} />;
}
```

### Fetching from GitHub API

```jsx
import { useEffect, useState } from 'react';
import BookCodex from './components/BookCodex';
import { fetchGitHubRepos } from './data/githubFetcher';

export default function App() {
  const [repos, setRepos] = useState([]);

  useEffect(() => {
    fetchGitHubRepos('kuberbassi').then(setRepos);
  }, []);

  return <BookCodex projectData={repos} />;
}
```

---

## ⚙️ Component API (`BookCodex`)

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `projectData` | `Array<Project>` | `[]` | Array of project objects to display in the inventory and ledger spreads. |

### `Project` Object Schema

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `id` | `string \| number` | No | Unique identifier for key mapping. |
| `title` | `string` | **Yes** | Project title shown on ledger pages and table of contents. |
| `desc` | `string` | No | Short project description. |
| `tech` | `Array<string>` | No | List of technology tags (e.g. `["React", "WebGL"]`). |
| `link` | `string` | No | External URL for the live project demo. |
| `github` | `string` | No | URL to the source repository. |

---

## 🎨 Customization

The book aesthetic can be customized using CSS custom properties in `src/components/BookCodex.css`:

```css
:root {
  --book-gold: #e8c76a;           /* Accent gold highlights & borders */
  --book-gold-dark: #b8862e;      /* Dark gold filigree & spine bands */
  --book-crimson: #5c1818;        /* Outer leather cover background */
  --book-parchment-bg: #e8dbb5;   /* Inner page parchment base color */
  --book-ink-color: #2b1f13;      /* Primary text ink color */
  --book-ink-muted: #4a3625;      /* Secondary text ink color */
}
```

---

## 🛠 Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite 6](https://vitejs.dev/)
- **Animations**: [GSAP 3](https://greensock.com/gsap/) with [@gsap/react](https://gsap.com/resources/React/)
- **Smooth Scroll**: [Lenis](https://lenis.darkroom.engineering/)
- **Typography**: Anton, Inter, JetBrains Mono (Google Fonts)

---

## 📜 License

Apache-2.0 © [Kuber Bassi](https://github.com/kuberbassi)

Copyright © 2026 Kuber Bassi. Original project source code is licensed under the [Apache License 2.0](LICENSE). Third-party components and assets retain their own licenses and notices.
