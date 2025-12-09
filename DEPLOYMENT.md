# @berry/icon-library

## Publishing to npm

To publish the library package to npm:

```bash
# 1. Navigate to library package
cd packages/library

# 2. Build the package
bun run build

# 3. Login to npm (first time only)
npm login

# 4. Publish to npm
npm publish --access public

# Or using Bun
bun publish --access public
```

### Before Publishing Checklist

- [ ] Update version in `package.json`
- [ ] Build the package: `bun run build`
- [ ] Test the package locally
- [ ] Update README with any new features
- [ ] Commit all changes to git

### Version Management

```bash
# Patch release (1.0.0 -> 1.0.1)
npm version patch

# Minor release (1.0.0 -> 1.1.0)
npm version minor

# Major release (1.0.0 -> 2.0.0)
npm version major
```

## Deploying Preview to Netlify

### Option 1: Deploy via Netlify CLI

```bash
# Install Netlify CLI (first time only)
npm install -g netlify-cli

# Login to Netlify
netlify login

# Build the preview
cd packages/preview
bun run build

# Deploy
netlify deploy --prod
```

### Option 2: Deploy via Git (Recommended)

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Add preview site"
   git push origin main
   ```

2. **Connect to Netlify:**
   - Go to [Netlify](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect your GitHub repository
   - Configure build settings (already in `netlify.toml`):
     - Base directory: `packages/preview`
     - Build command: `bun run build`
     - Publish directory: `dist`

3. **Deploy!**
   - Netlify will automatically build and deploy
   - Get your live URL: `https://your-site.netlify.app`

### Build Settings (netlify.toml)

The `netlify.toml` file is already configured:

```toml
[build]
  base = "packages/preview"
  publish = "dist"
  command = "bun run build"
```

## Testing Locally

### Test Preview Build

```bash
cd packages/preview
bun run build

# Serve the dist folder
bunx serve dist
# Or use any static file server
```

### Test Library Package

```bash
cd packages/library
bun run build

# Link locally
bun link

# In another project
bun link @berry/icon-library
```

## Automation

### GitHub Actions (Optional)

Create `.github/workflows/publish.yml`:

```yaml
name: Publish to npm

on:
  push:
    tags:
      - 'v*'

jobs:
  publish:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: oven-sh/setup-bun@v1
      
      - name: Install dependencies
        run: bun install
      
      - name: Build library
        run: bun run build
      
      - name: Publish to npm
        run: |
          cd packages/library
          npm config set //registry.npmjs.org/:_authToken ${{ secrets.NPM_TOKEN }}
          npm publish --access public
```

## Post-Deployment

### Update Documentation

After deploying, update:
- README with live preview URL
- npm package page
- GitHub repository description

### Monitor

- **npm stats:** https://www.npmjs.com/package/@berry/icon-library
- **Netlify dashboard:** https://app.netlify.com
- **Bundle size:** Check on [bundlephobia](https://bundlephobia.com)

## Troubleshooting

### npm publish fails

```bash
# Check if logged in
npm whoami

# Check package name availability
npm search @berry/icon-library

# Verify package.json is correct
cat packages/library/package.json
```

### Netlify build fails

```bash
# Test build locally first
cd packages/preview
bun run build

# Check netlify.toml configuration
# Ensure Bun is available in Netlify environment
```

### Build errors

```bash
# Clean and rebuild
rm -rf packages/library/dist
rm -rf packages/preview/dist
bun install
bun run generate
bun run build
```
