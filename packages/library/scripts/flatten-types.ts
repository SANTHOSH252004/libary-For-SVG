import { readdir, readFile, writeFile, rm } from "fs/promises";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const DIST_DIR = join(__dirname, "../dist");
const GENERATED_DIR = join(DIST_DIR, "__generated__");

async function flattenTypes() {
  try {
    // Read all .d.ts files from __generated__ folder
    const files = await readdir(GENERATED_DIR);
    const dtsFiles = files.filter((file) => file.endsWith(".d.ts") && file !== "index.d.ts");

    // Read the content of each icon's .d.ts file and combine them
    const declarations: string[] = ['import React from "react";', ""];

    for (const file of dtsFiles) {
      const content = await readFile(join(GENERATED_DIR, file), "utf-8");
      
      // Extract the export declaration (skip import statements)
      const lines = content.split("\n");
      const exportLine = lines.find((line) => line.startsWith("export declare"));
      
      if (exportLine) {
        declarations.push(exportLine);
      }
    }

    // Write flattened types to dist/index.d.ts
    const flattenedContent = declarations.join("\n");
    await writeFile(join(DIST_DIR, "index.d.ts"), flattenedContent);

    // Remove __generated__ folder from dist
    await rm(GENERATED_DIR, { recursive: true, force: true });

    // Clean up extra files
    await rm(join(DIST_DIR, "src"), { recursive: true, force: true }).catch(() => {});
    await rm(join(DIST_DIR, "tsconfig.tsbuildinfo"), { force: true }).catch(() => {});

    console.log("✅ Flattened type definitions");
    console.log(`📄 Published package will only include: index.js, index.js.map, index.d.ts`);
  } catch (error) {
    console.error("❌ Error flattening types:", error);
    process.exit(1);
  }
}

flattenTypes();
