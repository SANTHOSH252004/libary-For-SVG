import { readdir, readFile, writeFile, mkdir } from "fs/promises";
import { join, basename, dirname } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const ICONS_DIR = join(__dirname, "../icons");
const OUT_DIR = join(__dirname, "../__generated__");

function pascalCase(name: string): string {
  return name
    .replace(/\.svg$/i, "")
    .split(/[^a-zA-Z0-9]/)
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join("");
}

async function generate() {
  // Ensure output directory exists
  await mkdir(OUT_DIR, { recursive: true });

  const files = await readdir(ICONS_DIR);
  const svgFiles = files.filter((f) => f.endsWith(".svg"));

  for (const file of svgFiles) {
    const filePath = join(ICONS_DIR, file);
    let raw = await readFile(filePath, "utf8");

    // Remove fill attributes globally to allow color override via props
    raw = raw.replace(/\s*fill=(["'])[^"']*\1/gi, "");

    // Ensure the <svg ...> tag allows props and removes width/height if present
    const svgWithProps = raw.replace(/<svg([^>]*)>/i, (m, attrs) => {
      // remove width/height attributes to allow props to override
      const cleaned = attrs
        .replace(/\s*(width|height)=(["'])[^"']*\2/gi, "")
        .replace(/\s*xmlns=["'][^"']*["']/, "")
        .trim();
      return `<svg ${cleaned} {...props}>`;
    });

    const compName = pascalCase(file);

    const component = `import React from "react";

export const ${compName} = (props: React.SVGProps<SVGSVGElement>) => (
  ${svgWithProps}
);

export default ${compName};
`;

    await writeFile(join(OUT_DIR, `${compName}.tsx`), component, "utf8");
  }

  // create index.ts that exports all generated icons
  const generatedFiles = await readdir(OUT_DIR);
  const tsxFiles = generatedFiles.filter((f) => f.endsWith(".tsx"));

  const exports = tsxFiles
    .map((f) => {
      const n = basename(f, ".tsx");
      return `export { ${n} } from "./${n}";`;
    })
    .join("\n");

  await writeFile(join(OUT_DIR, "index.ts"), exports, "utf8");
  console.log(`✅ Generated ${tsxFiles.length} icon components`);
}

generate().catch((err) => {
  console.error(err);
  process.exit(1);
});
