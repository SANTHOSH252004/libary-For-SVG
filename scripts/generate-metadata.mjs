// import fs from "fs";
// import path from "path";

// const GENERATED_DIR = "./src/__generated__";
// const OUTPUT_FILE = "./src/metadata.ts";

// function detectType(name) {
//   const lower = name.toLowerCase();
//   if (lower.includes("filled")) return "filled";
//   if (lower.includes("outlined")) return "outlined";
//   if (lower.includes("rounded")) return "rounded";
//   if (lower.includes("sharp")) return "sharp";
//   if (lower.includes("twotone") || lower.includes("two-tone")) return "two-tone";
//   return "filled"; // default
// }

// function generateKeywords(name, type) {
//   const base = name.replace(/(Filled|Outlined|Rounded|Sharp|TwoTone)$/i, "");
//   return [
//     base.toLowerCase(),
//     ...base.split(/(?=[A-Z])/).map((s) => s.toLowerCase()),
//     type,
//     "ui-icon",
//   ];
// }

// function detectCategory(name) {
//   const lower = name.toLowerCase();

//   if (lower.startsWith("home")) return "Navigation";

//   if (lower.startsWith("add") || lower.startsWith("plus")) return "Actions";

//   if (lower.startsWith("arrow") || lower.startsWith("chevron")) return "Arrows";

//   if (lower.startsWith("dot") || lower.startsWith("circle") || lower.startsWith("square"))
//     return "Shapes";

//   return "UI / Symbols";
// }

// function generateMetadata() {
//   const files = fs
//     .readdirSync(GENERATED_DIR)
//     .filter((file) => file.endsWith(".tsx") && file !== "index.ts");

//   const metadata = files.map((file) => {
//     const name = path.basename(file).replace(".tsx", "");
//     const type = detectType(name);

//     return {
//       name,
//       type,
//       keywords: generateKeywords(name, type),
//       category: detectCategory(name),
//     };
//   });

//   const output = `
// export const iconMetadata = ${JSON.stringify(metadata, null, 2)} as const;
// `;
//   fs.writeFileSync(OUTPUT_FILE, output);
//   console.log("metadata.ts generated successfully!");
// }

// generateMetadata();
