const fs = require('fs');
const path = require('path');

const DIRECTORIES = ['app', 'components', 'lib'];

const REPLACEMENTS = [
  // AI Terminology
  { regex: /\bMCD Executive Commissioner\b/g, replacement: 'City Engineer (God eye view)' },
  { regex: /\bMCD\b/g, replacement: 'City' },
  { regex: /\bNGOs\b/g, replacement: 'Responsible Stakeholders' },
  { regex: /\bNGO\b/g, replacement: 'Responsible Stakeholder' },
  { regex: /\bAI Model\b/gi, replacement: 'AI Engine' },
  { regex: /\bAI bot\b/gi, replacement: 'WhatsApp Engine' },
  { regex: /\bWhatsApp Bot\b/gi, replacement: 'WhatsApp Engine' },
  { regex: /\bWhatsApp bot\b/gi, replacement: 'WhatsApp Engine' },
  { regex: /\bWhatsapp bot\b/gi, replacement: 'WhatsApp Engine' },
];

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    const dirPath = path.join(dir, f);
    const isDirectory = fs.statSync(dirPath).isDirectory();
    if (isDirectory) {
      walkDir(dirPath, callback);
    } else {
      if (dirPath.endsWith('.ts') || dirPath.endsWith('.tsx') || dirPath.endsWith('.js') || dirPath.endsWith('.jsx')) {
        callback(dirPath);
      }
    }
  });
}

let modifiedFiles = 0;

DIRECTORIES.forEach(dir => {
  const fullPath = path.join(process.cwd(), dir);
  if (!fs.existsSync(fullPath)) return;
  
  walkDir(fullPath, (filePath) => {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;
    
    // Safety check: Avoid replacing inside specific variable declarations or known system paths if needed.
    // For now, case-sensitive exact match for NGO and MCD protects lowercase variables like `ngo_dashboard`.
    // However, if there are strings like "NGO" in a DB path (e.g. `collection('NGO')`), it would change. 
    // Luckily Firebase collections are usually lowercase 'needs', 'users'.
    // Just run replacements:
    
    REPLACEMENTS.forEach(({ regex, replacement }) => {
      content = content.replace(regex, replacement);
    });

    if (content !== original) {
      fs.writeFileSync(filePath, content, 'utf8');
      modifiedFiles++;
      console.log(`Updated: ${filePath}`);
    }
  });
});

console.log(`Done. Modified ${modifiedFiles} files.`);
