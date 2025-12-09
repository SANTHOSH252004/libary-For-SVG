import { readdir, writeFile } from "fs/promises";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import keyword_extractor from "keyword-extractor";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const GENERATED_DIR = join(__dirname, "../../library/__generated__");
const OUTPUT_FILE = join(__dirname, "./metadata.json");

function detectType(name: string): string {
  const lower = name.toLowerCase();
  if (lower.includes("filled")) return "filled";
  if (lower.includes("outlined")) return "outlined";
  if (lower.includes("rounded")) return "rounded";
  if (lower.includes("sharp")) return "sharp";
  if (lower.includes("twotone") || lower.includes("two-tone")) return "two-tone";
  return "filled"; // default
}

function generateKeywords(name: string, type: string): string[] {
  const base = name.replace(/(Icon|Filled|Outlined|Rounded|Sharp|TwoTone)$/i, "");
  
  // Split camelCase into words
  const words = base.split(/(?=[A-Z])/).map((s) => s.toLowerCase()).filter(s => s.length > 0);
  
  // Create a descriptive sentence for keyword extraction
  const description = `${base} icon for ${words.join(' ')} ${type} design`;
  
  // Extract keywords using the library
  const extractedKeywords = keyword_extractor.extract(description, {
    language: "english",
    remove_digits: true,
    return_changed_case: true,
    remove_duplicates: true,
  });
  
  // Create contextual keywords based on common patterns
  const contextual: string[] = [];
  const baseLower = base.toLowerCase();
  
  // Add semantic keywords based on icon name patterns
  if (baseLower.includes('arrow') || baseLower.includes('expand') || baseLower.includes('close')) {
    contextual.push('navigation', 'direction', 'ui');
  }
  if (baseLower.includes('user') || baseLower.includes('profile') || baseLower.includes('person')) {
    contextual.push('account', 'user', 'profile', 'avatar');
  }
  if (baseLower.includes('mail') || baseLower.includes('message') || baseLower.includes('sms')) {
    contextual.push('communication', 'contact', 'email', 'messaging');
  }
  if (baseLower.includes('location') || baseLower.includes('pin') || baseLower.includes('globe') || baseLower.includes('map')) {
    contextual.push('location', 'place', 'geography', 'map');
  }
  if (baseLower.includes('lock') || baseLower.includes('secure') || baseLower.includes('key')) {
    contextual.push('security', 'privacy', 'protection', 'authentication');
  }
  if (baseLower.includes('mobile') || baseLower.includes('phone') || baseLower.includes('device')) {
    contextual.push('device', 'phone', 'mobile', 'smartphone');
  }
  if (baseLower.includes('search') || baseLower.includes('find')) {
    contextual.push('search', 'find', 'lookup', 'query', 'discover');
  }
  if (baseLower.includes('edit') || baseLower.includes('view') || baseLower.includes('modify')) {
    contextual.push('action', 'modify', 'change', 'update');
  }
  if (baseLower.includes('add') || baseLower.includes('plus') || baseLower.includes('create')) {
    contextual.push('action', 'create', 'new', 'add', 'plus');
  }
  if (baseLower.includes('more') || baseLower.includes('menu') || baseLower.includes('options')) {
    contextual.push('menu', 'options', 'actions', 'settings');
  }
  if (baseLower.includes('dot') || baseLower.includes('point') || baseLower.includes('circle')) {
    contextual.push('indicator', 'status', 'point', 'marker');
  }
  
  // Combine all keywords and remove duplicates
  const allKeywords = [
    ...words,
    ...extractedKeywords,
    ...contextual,
    type,
    'icon',
    'svg',
    'react',
    'component',
  ];
  
  return Array.from(new Set(allKeywords));
}

function detectCategory(name: string): string {
  const lower = name.toLowerCase();

  // Check for illustration keywords
  if (lower.includes("illustration") || lower.includes("graphic") || lower.includes("art")) {
    return "Illustration";
  }

  // Default to Icon for all others
  return "Icon";
}

async function generateMetadata() {
  try {
    const files = await readdir(GENERATED_DIR);
    const tsxFiles = files.filter((file) => file.endsWith(".tsx") && file !== "index.ts");

    const metadata = tsxFiles.map((file) => {
      const name = file.replace(".tsx", "");
      const type = detectType(name);

      return {
        name,
        type,
        keywords: generateKeywords(name, type),
        category: detectCategory(name),
      };
    });

    const output = {
      generated: new Date().toISOString(),
      totalIcons: metadata.length,
      icons: metadata,
    };

    await writeFile(OUTPUT_FILE, JSON.stringify(output, null, 2));
    console.log(`✅ Generated metadata for ${metadata.length} icons`);
    console.log(`📄 Metadata saved to: ${OUTPUT_FILE}`);
  } catch (error) {
    console.error("❌ Error generating metadata:", error);
    process.exit(1);
  }
}

generateMetadata();
