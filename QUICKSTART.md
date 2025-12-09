# Quick Start Guide

## 🎯 Getting Started in 5 Minutes

### 1. Install Dependencies (30 seconds)
```bash
bun install
```

### 2. Generate Icon Components (10 seconds)
```bash
bun run generate
```
✅ Converts 18 SVG files → React components

### 3. Generate Metadata (5 seconds)
```bash
cd packages/preview
bun run generate-meta
cd ../..
```
✅ Creates searchable metadata with categories & keywords

### 4. Build the Library (10 seconds)
```bash
bun run build
```
✅ Creates distributable bundle

### 5. Preview Icons (5 seconds)
```bash
bun run preview
```
✅ Shows all available icons with categories

## 🎨 Using Icons in Your Project

### Installation
```bash
# In your project
bun add /path/to/libary-For-SVG/packages/library
```

### Usage
```tsx
import { AddIcon, SearchIcon, MailIcon } from "@libary/svg-library";

function App() {
  return (
    <div>
      <AddIcon width={24} height={24} fill="blue" />
      <SearchIcon className="search-icon" />
      <MailIcon style={{ color: 'red' }} />
    </div>
  );
}
```

## 📝 Adding Your Own Icons

### Step-by-Step

1. **Add SVG file** to `packages/library/icons/`
2. **Run:** `bun run generate`
3. **Run:** `bun run build`
4. **Done!** Your icon is now available

### Example
```bash
# 1. Add your icon
cp ~/MyIcon.svg packages/library/icons/

# 2. Generate component
bun run generate

# 3. Build
bun run build

# 4. Use it!
# import { MyIcon } from "@libary/svg-library";
```

## 🔍 What You Get

### Library Package (`@libary/svg-library`)
- 18 React icon components
- TypeScript support
- Fully customizable via props
- ESM bundle (127KB)

### Preview Package (`@libary/svg-preview`)
- Metadata generator
- Icon catalog viewer
- Category organization
- Search keywords

## 📦 Available Icons (18)

### Actions (2)
- AddIcon
- ViewEditIcon

### Arrows (3)
- ExpandArrowIcon
- LeftArrowIcon
- RightArrowIcon

### Communication (3)
- MailIcon
- MobileFilledIcon
- SMSIcon

### Location (2)
- GlobeFilledIcon
- LocationPinFilledIcon

### Security (2)
- DeactivateIcon
- LockFilledIcon

### User (2)
- ProfileIcon
- UserCircleFilledIcon

### UI Elements (2)
- Dot
- MoreVerticalIcon

### Search (1)
- Search

### General (1)
- ExpandCloseIcon

## 🚀 Common Tasks

### Rebuild Everything
```bash
bun install
bun run generate
bun run build
```

### Update Metadata
```bash
cd packages/preview
bun run generate-meta
```

### Clean Build
```bash
rm -rf packages/library/dist
bun run build
```

### Preview All Icons
```bash
bun run preview
```

## 💡 Pro Tips

1. **Always generate before building**
   ```bash
   bun run generate && bun run build
   ```

2. **Use Bun for speed**
   - Bun is 10x faster than npm/yarn
   - All scripts optimized for Bun

3. **Customize icons via props**
   ```tsx
   <AddIcon 
     width={32} 
     height={32} 
     fill="currentColor"
     className="my-icon"
   />
   ```

4. **Check metadata for search**
   ```bash
   cat packages/preview/src/metadata.json
   ```

## 📚 More Information

- **Full docs:** See `README.md`
- **Development guide:** See `DEVELOPMENT.md`
- **Setup details:** See `SETUP_SUMMARY.md`

## ✅ Verification Checklist

- [ ] Bun installed
- [ ] Dependencies installed (`bun install`)
- [ ] Icons generated (18 components in `__generated__/`)
- [ ] Library built (`dist/index.js` exists)
- [ ] Metadata created (`metadata.json` exists)
- [ ] Preview works (`bun run preview`)

## 🆘 Need Help?

### Icons not generating?
```bash
ls packages/library/icons/*.svg
# Should show 18 SVG files
```

### Build failing?
```bash
rm -rf node_modules
bun install
bun run generate
bun run build
```

### TypeScript errors?
```bash
# Check tsconfig.json files
# Ensure all packages have correct config
```

## 🎉 You're Ready!

Your monorepo is fully configured and ready to use. Start by:
1. Adding more SVG icons
2. Building your preview UI
3. Publishing to npm
4. Using in production apps

Happy coding! 🚀
