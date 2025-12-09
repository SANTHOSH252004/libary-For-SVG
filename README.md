# @berry/icon-library

[![npm version](https://badge.fury.io/js/@berry%2Ficon-library.svg)](https://www.npmjs.com/package/@berry/icon-library)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Bundle Size](https://img.shields.io/bundlephobia/minzip/@berry/icon-library)](https://bundlephobia.com/package/@berry/icon-library)

A modern monorepo for managing beautiful React SVG icons with automatic component generation and live preview.

🌐 **[Live Preview](https://berry-icons.netlify.app)** | 📦 **[npm Package](https://www.npmjs.com/package/@berry/icon-library)**

## 📦 Packages

### `@berry/icon-library`
The core library containing all SVG icons as React components. Published on npm for easy installation.

### `@libary/svg-preview`
Preview and metadata generation tool. Live demo site built with **React + Vite** and deployed on Netlify showcasing all icons.

## 🚀 Getting Started

### Prerequisites
- [Bun](https://bun.sh) >= 1.0.0

### Installation

```bash
# Install all dependencies
bun install
```

## 📖 Usage

### Generate Icon Components

```bash
# Generate React components from SVG files
bun run generate
```

This will:
1. Read all SVG files from `packages/library/icons/`
2. Generate React component files in `packages/library/__generated__/`
3. Create an index file with all exports

### Build the Library

```bash
# Build the library package
bun run build
```

### Generate Metadata

```bash
# Generate metadata JSON for all icons
cd packages/preview
bun run generate-meta
```

This creates a `metadata.json` file with:
- Icon names
- Categories
- Keywords for search
- Type classification

### Preview Icons

```bash
# Run the preview tool
bun run preview
```

## 🏗️ Project Structure

```
libary-For-SVG/
├── packages/
│   ├── library/              # Icon library package
│   │   ├── icons/            # Source SVG files
│   │   ├── __generated__/    # Generated React components
│   │   ├── src/              # Library source
│   │   ├── scripts/          # Build scripts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   └── preview/              # Preview & metadata package
│       ├── src/
│       │   ├── index.ts              # Preview tool
│       │   ├── generate-metadata.ts  # Metadata generator
│       │   └── metadata.json         # Generated metadata
│       ├── package.json
│       └── tsconfig.json
│
├── package.json              # Root workspace config
└── README.md
```

## 🔧 Adding New Icons

1. Add your SVG file to `packages/library/icons/`
2. Run `bun run generate` to create the React component
3. Run `bun run build` to build the library
4. Run metadata generation to update the catalog

## 💻 Using the Library

```tsx
import { AddIcon, SearchIcon, ProfileIcon } from "@berry/icon-library";

function MyComponent() {
  return (
    <div>
      <AddIcon width={24} height={24} fill="currentColor" />
      <SearchIcon className="icon" />
      <ProfileIcon style={{ color: 'blue' }} />
    </div>
  );
}
```

## 📝 Metadata Format

```json
{
  "generated": "2025-12-09T...",
  "totalIcons": 18,
  "icons": [
    {
      "name": "AddIcon",
      "type": "filled",
      "keywords": ["add", "icon", "actions", "plus"],
      "category": "Actions"
    }
  ]
}
```

## 🛠️ Development

```bash
# Install dependencies
bun install

# Generate icons
bun run generate

# Build library
bun run build

# Run preview
bun run preview

# Generate metadata
cd packages/preview && bun run generate-meta
```

## 📜 Scripts Reference

| Command | Description |
|---------|-------------|
| `bun run generate` | Generate React components from SVGs |
| `bun run build` | Build the library package |
| `bun run preview` | Run the preview tool |
| `bun run dev` | Same as preview |

## 🤝 Contributing

1. Add SVG files to `packages/library/icons/`
2. Follow the naming convention: `IconName.svg`
3. Run generation and build scripts
4. Update metadata

## 📄 License

MIT
