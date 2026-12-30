// Writes the rendered page into build/index.html so crawlers can read it without JavaScript.
process.env.NODE_ENV = "production";

const fs = require("fs");
const path = require("path");
const ts = require("typescript");

const root = path.join(__dirname, "..");
const indexPath = path.join(root, "build", "index.html");
const { files } = JSON.parse(
  fs.readFileSync(path.join(root, "build", "asset-manifest.json"), "utf8")
);

const compile = (module, filename) => {
  const { outputText } = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    fileName: filename,
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2019,
      jsx: ts.JsxEmit.ReactJSX,
      esModuleInterop: true,
    },
  });
  module._compile(outputText, filename);
};

require.extensions[".ts"] = compile;
require.extensions[".tsx"] = compile;
require.extensions[".css"] = () => {};
require.extensions[".webp"] = (module, filename) => {
  const key = `static/media/${path.basename(filename)}`;
  if (!files[key]) {
    throw new Error(`${key} is missing from asset-manifest.json`);
  }
  module.exports = files[key];
};

const { createElement } = require("react");
const { renderToString } = require("react-dom/server");
const App = require("../src/App.tsx").default;

const placeholder = '<div id="root"></div>';
const html = fs.readFileSync(indexPath, "utf8");
if (!html.includes(placeholder)) {
  throw new Error("Empty root element not found in build/index.html");
}

const markup = renderToString(createElement(App));
fs.writeFileSync(
  indexPath,
  html.replace(placeholder, () => `<div id="root">${markup}</div>`)
);
console.log(`Prerendered build/index.html (${markup.length} characters)`);
