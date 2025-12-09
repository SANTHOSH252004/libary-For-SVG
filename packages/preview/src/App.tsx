import { useState, useMemo } from 'react';
import * as icons from '@berry/icon-library';
// @ts-ignore - Workspace package
import metadata from './metadata.json';
import './App.css';

interface IconMetadata {
  name: string;
  type: string;
  keywords: string[];
  category: string;
}

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [copiedIcon, setCopiedIcon] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);

  const categories = useMemo(() => {
    return ['All', ...new Set(metadata.icons.map((icon: IconMetadata) => icon.category))];
  }, []);

  const filteredIcons = useMemo(() => {
    return metadata.icons.filter((icon: IconMetadata) => {
      const matchesCategory = selectedCategory === 'All' || icon.category === selectedCategory;
      const matchesSearch = !searchTerm ||
        icon.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        icon.keywords.some(kw => kw.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [searchTerm, selectedCategory]);

  const handleCopyImport = (iconName: string) => {
    const importStatement = `import { ${iconName} } from "@berry/icon-library";`;
    navigator.clipboard.writeText(importStatement);
    setCopiedIcon(iconName);
    setTimeout(() => setCopiedIcon(null), 2000);
  };

  return (
    <div className="app">
      <header className="top-header">
        <h1 className="logo">@berry/icon-library</h1>
        <button className="info-btn" onClick={() => setShowModal(true)}>
          ℹ️ Installation & Usage
        </button>
      </header>

      <main className="main-content">
        <div className="search">
          <input
            type="text"
            className="search-input"
            placeholder="🔍 Search icons..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="categories">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category as string)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="results-count">
          {filteredIcons.length} {filteredIcons.length === 1 ? 'icon' : 'icons'}
        </div>

        <div className="icons-grid">
        {filteredIcons.length === 0 ? (
          <p className="no-results">No icons found</p>
        ) : (
          filteredIcons.map((icon: IconMetadata) => {
            const IconComponent = icons[icon.name as keyof typeof icons] as React.FC<React.SVGProps<SVGSVGElement>>;
            if (!IconComponent) return null;

            return (
              <div
                key={icon.name}
                className="icon-card"
                onClick={() => handleCopyImport(icon.name)}
                title={`${icon.name} - Click to copy import`}
              >
                <div className="icon-svg">
                  <IconComponent width={24} height={24} />
                </div>
                <div className="icon-name">{icon.name}</div>
                {copiedIcon === icon.name && (
                  <div className="copied-toast">✓</div>
                )}
              </div>
            );
          })
        )}
      </div>
      </main>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            
            <h2 className="modal-title">@berry/icon-library</h2>
            <p className="modal-subtitle">Beautiful React SVG Icons</p>

            <div className="modal-stats">
              <div className="modal-stat">
                <div className="modal-stat-number">{metadata.totalIcons}</div>
                <div className="modal-stat-label">Total Icons</div>
              </div>
              <div className="modal-stat">
                <div className="modal-stat-number">{categories.length - 1}</div>
                <div className="modal-stat-label">Categories</div>
              </div>
            </div>

            <div className="modal-section">
              <h3>📦 Installation</h3>
              <code className="modal-code">bun add @berry/icon-library</code>
              <code className="modal-code">npm install @berry/icon-library</code>
            </div>

            <div className="modal-section">
              <h3>💡 Usage</h3>
              <pre className="modal-pre">
                <code>{`import { AddIcon, SearchIcon } from "@berry/icon-library";

function MyComponent() {
  return (
    <div>
      <AddIcon width={24} height={24} fill="currentColor" />
      <SearchIcon className="icon" />
    </div>
  );
}`}</code>
              </pre>
            </div>

            <div className="modal-footer">
              <a href="https://github.com/SANTHOSH252004/libary-For-SVG" target="_blank" rel="noopener noreferrer">GitHub</a>
              {' • '}
              <a href="https://www.npmjs.com/package/@berry/icon-library" target="_blank" rel="noopener noreferrer">npm</a>
            </div>
          </div>
        </div>
      )}

      {copiedIcon && (
        <div className="toast">Copied: {copiedIcon}</div>
      )}
    </div>
  );
}

export default App;
