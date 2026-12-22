// Testes rápidos da configuração. Uso: node --test tests/*.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import vm from "node:vm";
import { lerConfig, aplicarMetatags } from "../scripts/gerar-metatags.mjs";

const config = lerConfig();
const raiz = new URL("../", import.meta.url);

const contexto = { window: {} };
vm.runInNewContext(readFileSync(new URL("js/icones.js", raiz), "utf8"), contexto);
const icones = contexto.window.ICONES;

test("redes e links têm título, endereço válido e ícone existente", () => {
  for (const item of [...config.redes, ...config.links]) {
    assert.ok(item.titulo, "item sem título");
    assert.match(item.url, /^(https:\/\/|mailto:|tel:)/, `endereço inválido em ${item.titulo}`);
    assert.ok(icones[item.icone], `ícone desconhecido em ${item.titulo}: ${item.icone}`);
  }
});

test("foto e imagem de compartilhamento existem", () => {
  for (const caminho of [config.perfil.foto, config.imagemDeCompartilhamento]) {
    assert.ok(existsSync(new URL(caminho, raiz)), `arquivo não encontrado: ${caminho}`);
  }
});

// Contraste mínimo de 4,5:1 (nível AA das diretrizes de acessibilidade WCAG)
function luminancia(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

const contraste = (a, b) => {
  const [maior, menor] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (maior + 0.05) / (menor + 0.05);
};

test("as cores dos dois temas têm contraste suficiente", () => {
  for (const [tema, cores] of Object.entries(config.cores)) {
    for (const texto of ["texto", "textoSuave", "destaque"]) {
      for (const fundo of ["fundo", "superficie"]) {
        const valor = contraste(cores[texto], cores[fundo]);
        assert.ok(valor >= 4.5, `${tema}: ${texto} sobre ${fundo} = ${valor.toFixed(2)}`);
      }
    }
  }
});

test("metatags são geradas e textos especiais são escapados", () => {
  const html = "<!-- metatags:inicio -->\n  <!-- metatags:fim -->";
  const falso = { ...config, perfil: { ...config.perfil, nome: 'A "B" <C>' } };
  const saida = aplicarMetatags(html, falso);
  assert.match(saida, /og:title" content="A &quot;B&quot; &lt;C&gt;"/);
  assert.match(saida, /og:image" content="https:\/\//);
  assert.equal(aplicarMetatags(saida, falso), saida, "rodar duas vezes não pode duplicar");
});
