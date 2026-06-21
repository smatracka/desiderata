/* ============================================================
   Build produkcyjny strony Desiderata.
   - Składa pliki app/*.js(x) w jeden zminifikowany bundle (bez Babela w przeglądarce).
   - React/ReactDOM dołączane lokalnie z wersji PRODUKCYJNYCH (bez CDN dev).
   - Wynik trafia do dist/ — gotowy do serwowania przez nginx / Cloud Run.
   ============================================================ */
import { build as esbuild } from "esbuild";
import { readFile, writeFile, mkdir, cp, rm, copyFile } from "node:fs/promises";

const ROOT = new URL("./", import.meta.url);
const p = (rel) => new URL(rel, ROOT);

// Kolejność musi odpowiadać kolejności <script> w Desiderata.html.
const SOURCES = [
  "app/content.js",
  "app/tweaks-panel.jsx",
  "app/icons.jsx",
  "app/components.jsx",
  "app/home.jsx",
  "app/pages2.jsx",
  "app/pages3.jsx",
  "app/auth-ui.jsx",
  "app/admin.jsx",
  "app/main.jsx",
];

async function run() {
  // 1. wyczyść dist/
  await rm(p("dist"), { recursive: true, force: true });
  await mkdir(p("dist/vendor"), { recursive: true });

  // 2. każdy plik w osobnym IIFE (zachowuje obecną semantykę: lokalny zasięg
  //    pliku + współdzielenie tylko przez window.*), potem łączymy w całość.
  let combined = "";
  for (const rel of SOURCES) {
    const code = await readFile(p(rel), "utf8");
    combined += `\n/* ${rel} */\n(function(){\n${code}\n})();\n`;
  }

  // 3. jeden przebieg: transformacja JSX (klasyczny runtime -> globalny React) + minifikacja.
  const result = await esbuild({
    stdin: { contents: combined, loader: "jsx", resolveDir: ".", sourcefile: "app.bundle.jsx" },
    bundle: false,
    minify: true,
    target: ["es2019"],
    jsx: "transform",
    jsxFactory: "React.createElement",
    jsxFragment: "React.Fragment",
    legalComments: "none",
    write: false,
  });
  await writeFile(p("dist/app.bundle.js"), result.outputFiles[0].text);

  // 3b. bundel modułu Firebase (z importami → bundle:true)
  await esbuild({
    entryPoints: [p("app/firebase/index.js").pathname],
    bundle: true, minify: true, format: "iife", target: ["es2019"],
    outfile: p("dist/firebase.bundle.js").pathname,
    legalComments: "none", write: true,
  });

  // 4. produkcyjne UMD React/ReactDOM (lokalnie, zamiast dev z unpkg).
  //    React 18.3 blokuje deep-require ścieżki umd przez pole "exports",
  //    więc kopiujemy bezpośrednio z node_modules.
  await copyFile(
    p("node_modules/react/umd/react.production.min.js"),
    p("dist/vendor/react.production.min.js"),
  );
  await copyFile(
    p("node_modules/react-dom/umd/react-dom.production.min.js"),
    p("dist/vendor/react-dom.production.min.js"),
  );

  // 5. zasoby statyczne
  await copyFile(p("app/theme.css"), p("dist/theme.css"));
  await cp(p("app/fonts"), p("dist/fonts"), { recursive: true });
  await cp(p("img"), p("dist/img"), { recursive: true });

  // 6. produkcyjny index.html — bez Babela, z lokalnym Reactem i bundlem.
  await writeFile(p("dist/index.html"), INDEX_HTML);

  console.log("Build OK -> dist/ (app.bundle.js, index.html, theme.css, vendor/, img/)");
}

const INDEX_HTML = `<!DOCTYPE html>
<html lang="pl" data-theme="light" data-direction="editorial">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Desiderata — Klub Abstynenta w Ozimku</title>
  <meta name="description" content="Klub Abstynenta w Ozimku. Wsparcie dla osób uzależnionych, współuzależnionych i DDA. Stowarzyszenie Pomocy i Integracji Społecznej „Desiderata”." />
  <link rel="stylesheet" href="theme.css" />
</head>
<body>
  <div id="root"></div>
  <script src="vendor/react.production.min.js"></script>
  <script src="vendor/react-dom.production.min.js"></script>
  <script src="firebase.bundle.js"></script>
  <script src="app.bundle.js"></script>
</body>
</html>
`;

run().catch((e) => { console.error(e); process.exit(1); });
