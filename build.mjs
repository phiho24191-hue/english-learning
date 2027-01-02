import { build } from "vite";
import { readdir, mkdir, writeFile } from "node:fs/promises";

// Bundle each page separately so opening a downloaded lesson needs no server.
const pages = (await readdir(".")).filter((file) => file.endsWith(".html"));
await mkdir("dist", { recursive: true });
for (const page of pages) {
  const { output } = await build({
    build: {
      write: false,
      rollupOptions: { input: page, output: { inlineDynamicImports: true } },
    },
  });
  let html = output.find((asset) => asset.fileName === page).source;
  for (const asset of output) {
    if (asset.type === "chunk") {
      html = html.replace(
        /<script type="module"[^>]*src="[^"]+"[^>]*><\/script>/,
        () =>
          '<script type="module">' +
          asset.code.replace(/<\/script/gi, "<\\/script") +
          "</script>",
      );
    } else if (asset.fileName.endsWith(".css")) {
      html = html.replace(
        /<link rel="stylesheet"[^>]*>/,
        () => "<style>" + asset.source + "</style>",
      );
    } else if (asset.fileName !== page)
      throw Error("Unexpected external asset " + asset.fileName);
  }
  if (
    html.includes('src="/assets/') ||
    html.includes('href="/assets/') ||
    !html.includes("<style>")
  )
    throw Error("Unbundled assets for " + page);
  await writeFile("dist/" + page, html);
}
