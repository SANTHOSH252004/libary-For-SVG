# 🚀 Deployment Guide

## Prerequisites

- [x] Bun installed
- [x] npm account (for publishing)
- [x] Netlify account (for preview site)
- [x] GitHub repository connected

## Part 1: Publish Library to npm

### Step 1: Prepare the Package

```bash
cd packages/library

# Build the package
bun run build

# Verify build output
ls dist/
# Should see: index.js, index.js.map
```

### Step 2: Test the Package Locally

```bash
# Check what will be published
npm pack --dry-run

# Or actually create a tarball to inspect
npm pack
# Creates: berry-icon-library-1.0.0.tgz
```

### Step 3: Login to npm

```bash
# First time only
npm login
# Enter your npm username, password, and email
```

### Step 4: Publish

```bash
# Publish to npm (make sure you're in packages/library)
npm publish --access public

# Success! Package is now at:
# https://www.npmjs.com/package/@berry/icon-library
```

### Step 5: Verify Publication

```bash
# Install your published package in a test project
mkdir test-project
cd test-project
npm init -y
npm install @berry/icon-library react

# Test it works
cat > test.jsx << 'EOF'
import { AddIcon } from "@berry/icon-library";
console.log(AddIcon);
EOF
```

## Part 2: Deploy Preview to Netlify

### Option A: Deploy via Netlify UI (Recommended)

1. **Push to GitHub:**
   ```bash
   cd ../../..  # Back to root
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Connect to Netlify:**
   - Go to https://app.netlify.com
   - Click **"Add new site"** → **"Import an existing project"**
   - Choose **GitHub** and authorize
   - Select your repository: `SANTHOSH252004/libary-For-SVG`

3. **Configure Build Settings:**
   Netlify will auto-detect settings from `netlify.toml`:
   - **Base directory:** `packages/preview`
   - **Build command:** `bun run build`
   - **Publish directory:** `dist`
   
   Click **"Deploy site"**

4. **Wait for Deploy:**
   - First build takes 2-3 minutes
   - You'll get a URL like: `https://rainbow-unicorn-123456.netlify.app`

5. **Custom Domain (Optional):**
   - Go to **Site settings** → **Domain management**
   - Click **"Add custom domain"**
   - Suggested: `berry-icons.netlify.app`

### Option B: Deploy via Netlify CLI

```bash
# Install Netlify CLI (first time only)
npm install -g netlify-cli

# Login to Netlify
netlify login

# Navigate to preview package
cd packages/preview

# Build the site
bun run build

# Deploy to production
netlify deploy --prod --dir=dist

# Follow prompts to:
# 1. Create a new site OR select existing
# 2. Confirm deploy directory: dist
# 3. Get your live URL!
```

## Part 3: Update Documentation

After deployment, update these files:

### Update README.md

```bash
cd ../..  # Back to root
```

Update the homepage URL in `packages/library/package.json`:
```json
"homepage": "https://your-actual-site.netlify.app"
```

### Update Library Package

```bash
cd packages/library

# Update version
npm version patch  # 1.0.0 -> 1.0.1

# Republish with updated homepage
npm publish
```

## Part 4: Set Up Continuous Deployment

### GitHub Actions for npm (Optional)

Create `.github/workflows/publish-npm.yml`:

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
        working-directory: packages/library
        run: bun run build
      
      - name: Publish to npm
        working-directory: packages/library
        run: |
          npm config set //registry.npmjs.org/:_authToken ${{ secrets.NPM_TOKEN }}
          npm publish --access public
        env:
          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}
```

### Add npm Token to GitHub Secrets

1. Get npm token: https://www.npmjs.com/settings/YOUR_USERNAME/tokens
2. Create **Automation** token
3. Add to GitHub: Settings → Secrets → New repository secret
4. Name: `NPM_TOKEN`, Value: `your_token_here`

### Netlify Auto-Deploy

Already configured! Every push to `main` will auto-deploy to Netlify.

To disable auto-deploy:
- Go to Netlify dashboard
- Site settings → Build & deploy
- Turn off "Auto publishing"

## Quick Commands Reference

```bash
# Publish library to npm
cd packages/library
bun run build
npm publish --access public

# Deploy preview to Netlify
cd packages/preview
bun run build
netlify deploy --prod --dir=dist

# Update version
cd packages/library
npm version patch  # or minor, major
npm publish

# Test locally
cd packages/preview
bun run build
bunx serve dist
```

## Post-Deployment Checklist

- [ ] Library published to npm
- [ ] Preview site live on Netlify
- [ ] Custom domain configured (optional)
- [ ] README updated with live URLs
- [ ] GitHub repository description updated
- [ ] Social media announcement (optional)

## Monitoring

### npm Package Stats
- Dashboard: https://www.npmjs.com/package/@berry/icon-library
- Downloads: https://npm-stat.com/charts.html?package=@berry/icon-library

### Netlify Analytics
- Dashboard: https://app.netlify.com
- View deploys, bandwidth, errors

### Bundle Size
- Check: https://bundlephobia.com/package/@berry/icon-library

## Troubleshooting

### npm publish fails with "package already exists"
```bash
# Update version first
npm version patch
npm publish --access public
```

### Netlify build fails
```bash
# Test build locally
cd packages/preview
bun run build

# Check logs in Netlify dashboard
# Ensure Bun is available (set in netlify.toml)
```

### Icons not showing on preview site
```bash
# Regenerate metadata
cd packages/preview
bun run generate-meta

# Rebuild
bun run build
```

### Module not found errors
```bash
# Reinstall dependencies
rm -rf node_modules bun.lock
bun install
```

## Success!

Your icon library is now:
- ✅ Published on npm
- ✅ Live preview site
- ✅ Ready for production use

Share your package:
- npm: `https://www.npmjs.com/package/@berry/icon-library`
- Preview: `https://your-site.netlify.app`
- GitHub: `https://github.com/SANTHOSH252004/libary-For-SVG`
