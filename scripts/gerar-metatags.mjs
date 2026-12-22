// Escreve no index.html as metatags usadas na prévia do link (WhatsApp, redes sociais).
// Esses serviços não executam JavaScript, por isso os dados precisam estar no HTML.
// Uso: node scripts/gerar-metatags.mjs   (a publicação no GitHub já faz isso sozinha)
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const raiz = new URL("../", import.meta.url);

export function lerConfig() {
  const contexto = { window: {} };
  vm.runInNewContext(readFileSync(new URL("config.js", raiz), "utf8"), contexto);
  return contexto.window.CONFIG;
}

const escapar = (texto) => String(texto)
  .replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function montarMetatags(config) {
  const nome = escapar(config.perfil.nome);
  const frase = escapar(config.perfil.frase);
  const url = escapar(config.urlDoSite);
  // A imagem precisa de endereço completo
  const imagem = escapar(new URL(config.imagemDeCompartilhamento, config.urlDoSite).href);

  return [
    `<title>${nome}</title>`,
    `<meta name="description" content="${frase}">`,
    `<link rel="canonical" href="${url}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:locale" content="pt_BR">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:title" content="${nome}">`,
    `<meta property="og:description" content="${frase}">`,
    `<meta property="og:image" content="${imagem}">`,
    `<meta property="og:image:alt" content="${nome}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
  ].map((linha) => "  " + linha).join("\n");
}

export function aplicarMetatags(html, config) {
  const marcadores = /(<!-- metatags:inicio[^>]*-->)[\s\S]*?([ \t]*<!-- metatags:fim -->)/;
  if (!marcadores.test(html)) throw new Error("Marcadores de metatags não encontrados no index.html");
  return html.replace(marcadores, (_, inicio, fim) => `${inicio}\n${montarMetatags(config)}\n${fim}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const arquivo = new URL("index.html", raiz);
  writeFileSync(arquivo, aplicarMetatags(readFileSync(arquivo, "utf8"), lerConfig()));
  console.log("Metatags atualizadas no index.html");
}
