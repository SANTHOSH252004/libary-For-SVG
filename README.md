# my-icons-lib

Production-ready React SVG icons library (example).

## Usage

1. Install peer dependency `react`.
2. Build the library: `npm run build`
3. Import icons:

```tsx
import { ExampleHome } from "my-icons-lib";
<ExampleHome width={24} height={24} fill="currentColor" />
```

## Development

- Put your SVG files in `src/icons/`
- Run `npm run icons` to generate React components in `src/__generated__/`
- Then run `npm run build` to produce `dist/`
