import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { previewLocale } from "./scripts/preview-locale";
import tailwindcss from "@tailwindcss/vite";
import typegpuPlugin from "unplugin-typegpu/vite";
import { fileURLToPath, URL } from "node:url";

/** Vite's preload helper keeps `import.meta.url` even after inlining. Classic scripts cannot parse it. */
function stripImportMetaUrl(): Plugin {
  return {
    name: "strip-import-meta-url",
    renderChunk(code) {
      if (!code.includes("import.meta")) return null;
      return { code: code.replace(/(?<![\w$.])import\.meta\.url/g, '""'), map: null };
    },
  };
}

/** Classic deferred script so the offline bundle can run from file://. */
function plainScriptForFileProtocol(): Plugin {
  return {
    name: "plain-script-for-file-protocol",
    enforce: "post",
    transformIndexHtml: {
      order: "post",
      handler(html, ctx) {
        if (ctx.server) return html;
        html = html.replace(
          /<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/g,
          '<script defer src="$1"></script>',
        );
        html = html.replace(/<link rel="stylesheet" crossorigin href="/g, '<link rel="stylesheet" href="');
        html = html.replace(/<link rel="modulepreload"[^>]*>/g, "");
        return html;
      },
    },
  };
}

/**
 * GitHub Pages loads the code-split module graph.
 * file:// swaps in the single classic bundle and its stylesheet. No fetch either way
 * for the offline build; payloads are already inside app.file.js.
 */
function pagesBootstrap(): Plugin {
  return {
    name: "pages-bootstrap",
    enforce: "post",
    transformIndexHtml: {
      order: "post",
      handler(html, ctx) {
        const filename = ctx.filename || ctx.path || "";
        if (ctx.server || !filename.endsWith("index.html")) return html;
        html = html.replace(/<script type="module"[^>]*src="[^"]+"[^>]*><\/script>/g, "");
        html = html.replace(/<link rel="modulepreload"[^>]*>/g, "");
        html = html.replace(/<link rel="stylesheet" crossorigin href="\.\/assets\//g, '<link rel="stylesheet" href="./assets/');
        const boot = `<script>
(function () {
  var file = location.protocol === "file:";
  if (file) {
    var links = document.querySelectorAll('link[rel="stylesheet"]');
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute("href") || "";
      if (href.indexOf("./assets/") === 0 && href.slice(-4) === ".css") {
        links[i].setAttribute("href", "./assets/style.file.css");
      }
    }
  }
  var s = document.createElement("script");
  if (file) {
    s.defer = true;
    s.src = "./assets/app.file.js";
  } else {
    s.type = "module";
    s.src = "./assets/app.js";
  }
  document.head.appendChild(s);
})();
</script>`;
        return html.replace("</body>", `${boot}\n  </body>`);
      },
    },
  };
}

const srcDir = fileURLToPath(new URL("./src", import.meta.url));

export default defineConfig(({ mode }) => {
  const file = mode === "file";
  return {
    base: "./",
    plugins: [
      previewLocale(),
      react(),
      tailwindcss(),
      ...(!file ? [typegpuPlugin({ include: [/shadercn-src\/.*\.ts$/] })] : []),
      ...(file ? [plainScriptForFileProtocol(), stripImportMetaUrl()] : [pagesBootstrap()]),
    ],
    resolve: {
      alias: [
        ...(file
          ? [
              {
                find: "@/data/load-source",
                replacement: fileURLToPath(new URL("./src/data/load-source.file.ts", import.meta.url)),
              },
              {
                find: "@/data/load-catalog",
                replacement: fileURLToPath(new URL("./src/data/load-catalog.file.ts", import.meta.url)),
              },
            ]
          : []),
        { find: "@", replacement: srcDir },
      ],
    },
    server: { host: "127.0.0.1", port: 5173 },
    preview: { host: "127.0.0.1", port: 4173 },
    build: {
      outDir: file ? "dist-file" : "dist",
      emptyOutDir: true,
      sourcemap: false,
      reportCompressedSize: false,
      chunkSizeWarningLimit: 1600,
      cssCodeSplit: !file,
      modulePreload: false,
      rollupOptions: {
        input: file
          ? fileURLToPath(new URL("./index.html", import.meta.url))
          : {
              main: fileURLToPath(new URL("./index.html", import.meta.url)),
              nsui: fileURLToPath(new URL("./nsui-stage.html", import.meta.url)),
              cybr: fileURLToPath(new URL("./cybr-stage.html", import.meta.url)),
              furin: fileURLToPath(new URL("./furin-stage.html", import.meta.url)),
              affect: fileURLToPath(new URL("./affect-stage.html", import.meta.url)),
              eased: fileURLToPath(new URL("./eased-stage.html", import.meta.url)),
              keyframery: fileURLToPath(new URL("./keyframery-stage.html", import.meta.url)),
              asciicn: fileURLToPath(new URL("./asciicn-stage.html", import.meta.url)),
              republic: fileURLToPath(new URL("./republic-stage.html", import.meta.url)),
              arc: fileURLToPath(new URL("./arc-stage.html", import.meta.url)),
              peel: fileURLToPath(new URL("./peel-stage.html", import.meta.url)),
              mekai: fileURLToPath(new URL("./mekai-stage.html", import.meta.url)),
              crucible: fileURLToPath(new URL("./crucible-stage.html", import.meta.url)),
              cuekit: fileURLToPath(new URL("./cuekit-stage.html", import.meta.url)),
              voiceorbs: fileURLToPath(new URL("./voiceorbs-stage.html", import.meta.url)),
              liquidglass: fileURLToPath(new URL("./liquidglass-stage.html", import.meta.url)),
              spimi: fileURLToPath(new URL("./spimi-stage.html", import.meta.url)),
              shadercn: fileURLToPath(new URL("./shadercn-stage.html", import.meta.url)),
              islandcn: fileURLToPath(new URL("./islandcn-stage.html", import.meta.url)),
              fabrickit: fileURLToPath(new URL("./fabrickit-stage.html", import.meta.url)),
              synthkit: fileURLToPath(new URL("./synthkit-stage.html", import.meta.url)),
              gallium: fileURLToPath(new URL("./gallium-stage.html", import.meta.url)),
              clackables: fileURLToPath(new URL("./clackables-stage.html", import.meta.url)),
              wizardcn: fileURLToPath(new URL("./wizardcn-stage.html", import.meta.url)),
              threeui: fileURLToPath(new URL("./threeui-stage.html", import.meta.url)),
              interior: fileURLToPath(new URL("./interior-stage.html", import.meta.url)),
              fluidui: fileURLToPath(new URL("./fluidui-stage.html", import.meta.url)),
              sakugavfx: fileURLToPath(new URL("./sakugavfx-stage.html", import.meta.url)),
              liquidesign: fileURLToPath(new URL("./liquidesign-stage.html", import.meta.url)),
              wobnimo: fileURLToPath(new URL("./wobnimo-stage.html", import.meta.url)),
              jellyui: fileURLToPath(new URL("./jellyui-stage.html", import.meta.url)),
              plopui: fileURLToPath(new URL("./plopui-stage.html", import.meta.url)),
              monohud: fileURLToPath(new URL("./monohud-stage.html", import.meta.url)),
              auraclash: fileURLToPath(new URL("./auraclash-stage.html", import.meta.url)),
              mose: fileURLToPath(new URL("./mose-stage.html", import.meta.url)),
              firstpouf: fileURLToPath(new URL("./firstpouf-stage.html", import.meta.url)),
              spec01: fileURLToPath(new URL("./spec01-stage.html", import.meta.url)),
              skinsui: fileURLToPath(new URL("./skinsui-stage.html", import.meta.url)),
              tweenui: fileURLToPath(new URL("./tweenui-stage.html", import.meta.url)),
            },
        output: {
          inlineDynamicImports: file,
          entryFileNames(chunk) {
            if (chunk.name === "nsui" || chunk.name === "cybr" || chunk.name === "furin" || chunk.name === "affect" || chunk.name === "eased" || chunk.name === "keyframery" || chunk.name === "asciicn" || chunk.name === "republic" || chunk.name === "arc" || chunk.name === "peel" || chunk.name === "mekai" || chunk.name === "crucible" || chunk.name === "cuekit" || chunk.name === "voiceorbs" || chunk.name === "liquidglass" || chunk.name === "spimi" || chunk.name === "shadercn" || chunk.name === "islandcn" || chunk.name === "fabrickit" || chunk.name === "synthkit" || chunk.name === "gallium" || chunk.name === "clackables" || chunk.name === "wizardcn" || chunk.name === "threeui" || chunk.name === "interior" || chunk.name === "fluidui" || chunk.name === "sakugavfx" || chunk.name === "liquidesign" || chunk.name === "wobnimo" || chunk.name === "jellyui" || chunk.name === "plopui" || chunk.name === "monohud" || chunk.name === "auraclash" || chunk.name === "mose" || chunk.name === "firstpouf" || chunk.name === "spec01" || chunk.name === "skinsui" || chunk.name === "tweenui") {
              return `assets/${chunk.name}.js`;
            }
            return file ? "assets/app.file.js" : "assets/app.js";
          },
          chunkFileNames: "assets/chunks/[name]-[hash].js",
          assetFileNames: "assets/[name][extname]",
        },
      },
    },
  };
});
