const fs = require("fs");
const path = require("path");
const ts = require("typescript");

const root = process.cwd();

const skip = new Set([
  "node_modules",
  ".next",
  ".git",
]);

function shouldSkip(filePath) {
  return filePath.split(path.sep).some((part) => skip.has(part));
}

function convertFile(filePath) {
  const ext = path.extname(filePath);

  if (ext !== ".ts" && ext !== ".tsx") {
    return;
  }

  // Don't convert Next.js generated type declaration
  if (filePath.endsWith("next-env.d.ts")) {
    return;
  }

  const source = fs.readFileSync(filePath, "utf8");

  const isTsx = ext === ".tsx";

  const result = ts.transpileModule(source, {
    compilerOptions: {
      target: ts.ScriptTarget.ES2017,
      module: ts.ModuleKind.ESNext,
      jsx: ts.JsxEmit.ReactJSX,
      esModuleInterop: true,
      skipLibCheck: true,
    },
    fileName: filePath,
  });

  const newExt = isTsx ? ".jsx" : ".js";
  const newPath = filePath.slice(0, -ext.length) + newExt;

  fs.writeFileSync(newPath, result.outputText, "utf8");

  console.log(
    `${path.relative(root, filePath)} -> ${path.relative(root, newPath)}`
  );
}

function walk(dir) {
  if (shouldSkip(dir)) {
    return;
  }

  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, item.name);

    if (item.isDirectory()) {
      walk(fullPath);
    } else {
      convertFile(fullPath);
    }
  }
}

walk(root);

console.log("\nConversion completed.");