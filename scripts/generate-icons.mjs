import fs from "fs-extra";
import fg from "fast-glob";
import path from "path";

const ICONS_DIR = "./src/icons";
const OUT_DIR = "./src/__generated__";

function pascalCase(name) {
  return name
    .replace(/\.svg$/i, "")
    .split(/[^a-zA-Z0-9]/)
    .filter(Boolean)
    .map(w => w[0].toUpperCase() + w.slice(1))
    .join("");
}

async function generate() {
  await fs.ensureDir(OUT_DIR);
  const svgFiles = await fg(`${ICONS_DIR}/*.svg`);

  for (const file of svgFiles) {
    let raw = await fs.readFile(file, "utf8");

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

    const base = path.basename(file);
    const compName = pascalCase(base);

    const component = `import React from "react";

export const ${compName} = (props: React.SVGProps<SVGSVGElement>) => (
  ${svgWithProps}
);

export default ${compName};
`;

    await fs.writeFile(path.join(OUT_DIR, `${compName}.tsx`), component, "utf8");
  }

  // create index.ts that exports all generated icons
  const generatedFiles = await fg(`${OUT_DIR}/*.tsx`);
  const exports = generatedFiles.map(f => {
    const n = path.basename(f, ".tsx");
    return `export { ${n} } from "./${n}";`;
  }).join("\n");

  await fs.writeFile("./src/__generated__/index.ts", exports, "utf8");
  console.log("Icons generated.");
}

generate().catch(err => { console.error(err); process.exit(1); });
