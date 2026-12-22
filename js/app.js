/* Monta a página a partir de config.js. Não é preciso editar este arquivo. */
(function () {
  "use strict";

  const config = window.CONFIG;
  const $ = (id) => document.getElementById(id);

  if (!config) {
    $("nome").textContent = "Erro na configuração";
    $("frase").textContent = "Confira vírgulas e aspas no arquivo config.js.";
    return;
  }

  // ---------- Utilidades ----------

  // Cria o desenho do ícone. Nomes desconhecidos viram o ícone genérico.
  function criarIcone(nome) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const atributos = {
      viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
      "stroke-width": "1.8", "stroke-linecap": "round", "stroke-linejoin": "round",
      "aria-hidden": "true", focusable: "false",
    };
    for (const [chave, valor] of Object.entries(atributos)) svg.setAttribute(chave, valor);
    svg.innerHTML = window.ICONES[nome] || window.ICONES.link;
    return svg;
  }

  // Só aceita endereços seguros (bloqueia, por exemplo, "javascript:")
  function urlSegura(url) {
    try {
      const endereco = new URL(url, location.href);
      return ["https:", "http:", "mailto:", "tel:"].includes(endereco.protocol) || endereco.protocol === location.protocol
        ? endereco.href
        : null;
    } catch (erro) {
      return null;
    }
  }

  // Cria um <a>. Páginas abrem em outra aba; e-mail e telefone abrem o aplicativo.
  function criarAncora(item, classe) {
    const href = urlSegura(item.url);
    if (!href) return null;
    const a = document.createElement("a");
    a.className = classe;
    a.href = href;
    if (href.startsWith("http")) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    return a;
  }

  function adicionarNaLista(lista, elemento) {
    const li = document.createElement("li");
    li.append(elemento);
    lista.append(li);
  }

  function criarTexto(classe, texto) {
    const span = document.createElement("span");
    span.className = classe;
    span.textContent = texto;
    return span;
  }

  // ---------- Cores ----------

  // Transforma config.cores em variáveis CSS (textoSuave vira --cor-texto-suave)
  function aplicarCores() {
    const { claro = {}, escuro = {} } = config.cores || {};
    const variaveis = (cores) => Object.entries(cores)
      .map(([nome, valor]) => `--cor-${nome.replace(/[A-Z]/g, (l) => "-" + l.toLowerCase())}:${valor};`)
      .join("");

    const estilo = document.createElement("style");
    estilo.textContent =
      `:root{${variaveis(claro)}}` +
      `@media (prefers-color-scheme: dark){:root:not([data-tema="claro"]){${variaveis(escuro)}}}` +
      `:root[data-tema="escuro"]{${variaveis(escuro)}}`;
    document.head.append(estilo);
  }

  // ---------- Conteúdo ----------

  function montarPerfil() {
    const { nome, frase, foto, textoAlternativoFoto } = config.perfil;
    document.title = nome;
    $("nome").textContent = nome;
    $("frase").textContent = frase;
    $("foto").src = foto;
    $("foto").alt = textoAlternativoFoto || `Foto de ${nome}`;
  }

  function montarRedes() {
    for (const rede of config.redes || []) {
      const a = criarAncora(rede, "botao-redondo");
      if (!a) continue;
      a.setAttribute("aria-label", rede.titulo);
      a.title = rede.titulo;
      a.append(criarIcone(rede.icone));
      copiarAoClicarEmEmail(a);
      adicionarNaLista($("redes"), a);
    }
  }

  function montarLinks() {
    for (const link of config.links || []) {
      const a = criarAncora(link, "link");
      if (!a) continue;
      const texto = criarTexto("link-texto", "");
      texto.append(criarTexto("link-titulo", link.titulo));
      if (link.descricao) texto.append(criarTexto("link-descricao", link.descricao));
      a.append(criarIcone(link.icone), texto);
      copiarAoClicarEmEmail(a);
      adicionarNaLista($("links"), a);
    }
  }

  // ---------- Tema claro e escuro ----------

  const aparelhoEscuro = matchMedia("(prefers-color-scheme: dark)");

  function temaAtual() {
    return document.documentElement.dataset.tema || (aparelhoEscuro.matches ? "escuro" : "claro");
  }

  function atualizarBotaoTema() {
    const escuro = temaAtual() === "escuro";
    const botao = $("botao-tema");
    botao.replaceChildren(criarIcone(escuro ? "sol" : "lua"));
    botao.setAttribute("aria-label", escuro ? "Mudar para o tema claro" : "Mudar para o tema escuro");
    botao.title = botao.getAttribute("aria-label");
  }

  function alternarTema() {
    const novo = temaAtual() === "escuro" ? "claro" : "escuro";
    document.documentElement.dataset.tema = novo;
    try { localStorage.setItem("tema", novo); } catch (erro) { /* vale só nesta visita */ }
    atualizarBotaoTema();
  }

  // ---------- Copiar e compartilhar ----------

  const enderecoDaPagina = config.urlDoSite || location.href.split(/[?#]/)[0];

  function avisar(mensagem) {
    $("aviso").textContent = mensagem;
    clearTimeout(avisar.relogio);
    avisar.relogio = setTimeout(() => { $("aviso").textContent = ""; }, 4000);
  }

  async function copiarLink() {
    try {
      await navigator.clipboard.writeText(enderecoDaPagina);
      avisar("Link copiado!");
    } catch (erro) {
      // Sem permissão para a área de transferência: mostra o endereço para copiar à mão
      avisar(`Copie o endereço: ${enderecoDaPagina}`);
    }
  }

  // "mailto:" não faz nada em quem não tem programa de e-mail configurado.
  // Por isso o clique também copia o endereço e avisa.
  function copiarAoClicarEmEmail(ancora) {
    if (!ancora.href.startsWith("mailto:")) return;
    const email = decodeURIComponent(ancora.href.slice("mailto:".length).split("?")[0]);
    ancora.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(email);
        avisar(`E-mail copiado: ${email}`);
      } catch (erro) {
        avisar(`E-mail: ${email}`);
      }
    });
  }

  async function compartilhar() {
    try {
      await navigator.share({ title: config.perfil.nome, text: config.perfil.frase, url: enderecoDaPagina });
    } catch (erro) {
      // "AbortError" é só a pessoa fechando a janela de compartilhamento
      if (erro.name !== "AbortError") copiarLink();
    }
  }

  // ---------- Início ----------

  aplicarCores();
  montarPerfil();
  montarRedes();
  montarLinks();
  atualizarBotaoTema();

  $("botao-tema").addEventListener("click", alternarTema);
  $("botao-copiar").addEventListener("click", copiarLink);
  aparelhoEscuro.addEventListener("change", atualizarBotaoTema);

  if (navigator.share) {
    $("botao-compartilhar").hidden = false;
    $("botao-compartilhar").addEventListener("click", compartilhar);
  }
})();
