# Development Workflow

## Daily Development Tasks

### Adding New Icons

1. **Add SVG file** to `packages/library/icons/`
   ```bash
   # Example: NewIcon.svg
   ```

2. **Generate React components**
   ```bash
   bun run generate
   ```
   This creates `packages/library/__generated__/NewIcon.tsx`

3. **Update metadata**
   ```bash
   cd packages/preview
   bun run generate-meta
   ```

4. **Test the icon**
   ```bash
   bun run preview
   ```

5. **Build the library**
   ```bash
   cd ../..
   bun run build
   ```

### Modifying Icon Generation

Edit `packages/library/scripts/generate-icons.ts` to change:
- SVG processing logic
- Component template
- Fill/stroke handling
- Export format

### Customizing Metadata

Edit `packages/preview/src/generate-metadata.ts` to:
- Add new categories
- Improve keyword detection
- Add custom metadata fields
- Change categorization logic

## Testing Locally

### Test in Another Project

1. **Build the library**
   ```bash
   bun run build
   ```

2. **Link locally** (in another project)
   ```bash
   bun link @libary/svg-library
   ```

3. **Use in your project**
   ```tsx
   import { AddIcon } from "@libary/svg-library";
   ```

## Common Commands

```bash
# Install all dependencies
bun install

# Generate icons
bun run generate

# Build library
bun run build

# Generate metadata
cd packages/preview && bun run generate-meta

# Preview icons
bun run preview

# Clean build artifacts
rm -rf packages/library/dist
rm -rf packages/library/__generated__

# Clean and rebuild
rm -rf packages/library/dist packages/library/__generated__ && bun run generate && bun run build
```

## Project Scripts Reference

### Root Level (`package.json`)

| Script | Command | Description |
|--------|---------|-------------|
| `build` | `bun run --filter '@libary/svg-library' build` | Build the library package |
| `preview` | `bun run --filter '@libary/svg-preview' dev` | Run preview tool |
| `generate` | `bun run --filter '@libary/svg-library' generate` | Generate React components |
| `dev` | `bun run --filter '@libary/svg-preview' dev` | Same as preview |

### Library Package (`packages/library/package.json`)

| Script | Command | Description |
|--------|---------|-------------|
| `generate` | `bun run scripts/generate-icons.ts` | Generate components from SVGs |
| `build` | `bun run generate && bun build src/index.ts...` | Generate and build |
| `build:types` | `bun run build && tsc --emitDeclarationOnly...` | Build with TypeScript declarations |

### Preview Package (`packages/preview/package.json`)

| Script | Command | Description |
|--------|---------|-------------|
| `dev` | `bun run src/index.ts` | Run preview CLI |
| `generate-meta` | `bun run src/generate-metadata.ts` | Generate metadata.json |

## File Naming Conventions

### SVG Files
- Use PascalCase or kebab-case: `AddIcon.svg` or `add-icon.svg`
- The script converts to PascalCase for component names
- Avoid spaces in filenames

### Generated Components
- Always PascalCase: `AddIcon.tsx`
- Matches icon name from SVG filename

## Troubleshooting

### Icons not generating
```bash
# Check SVG files exist
ls packages/library/icons/

# Re-run generation with verbose output
cd packages/library
bun run scripts/generate-icons.ts
```

### Build fails
```bash
# Clean and rebuild
rm -rf dist
bun run build
```

### Metadata not updating
```bash
# Make sure icons are generated first
cd packages/library
bun run generate

# Then generate metadata
cd ../preview
bun run generate-meta
```

### TypeScript errors
```bash
# Check tsconfig.json files
# Ensure composite: true in package tsconfigs
# Remove noEmit from library if building
```

## Publishing (Future)

```bash
# Build library
cd packages/library
bun run build

# Publish to npm
npm publish --access public

# Or using Bun
bun publish
```

## CI/CD Considerations

Example GitHub Actions workflow:

```yaml
name: Build and Test
on: [push, pull_request]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: oven-sh/setup-bun@v1
      - run: bun install
      - run: bun run generate
      - run: bun run build
      - run: cd packages/preview && bun run generate-meta
```

## Performance Tips

- Use `bun run` instead of `npm run` for faster execution
- Generate icons once, build multiple times
- Use `--filter` flag to run scripts in specific packages
- Leverage Bun's fast module resolution

## Best Practices

1. **Always generate before building**
   - `bun run generate && bun run build`

2. **Update metadata after adding icons**
   - Keep metadata in sync with components

3. **Version control**
   - Commit source SVGs
   - Optionally commit generated files
   - Always commit metadata.json

4. **Documentation**
   - Update README when adding major features
   - Document custom categories in metadata generator

5. **Testing**
   - Test icons in a real React app
   - Verify TypeScript types work correctly
   - Check bundle size impact
