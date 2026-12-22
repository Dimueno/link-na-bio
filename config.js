/*
 * CONFIGURAÇÃO DA PÁGINA
 * Este é o único arquivo que você precisa editar.
 *
 * Cuidados: mantenha as aspas e as vírgulas. Se a página ficar em branco
 * ou mostrar um aviso, quase sempre é uma vírgula ou aspa faltando aqui.
 */
window.CONFIG = {
  // Endereço final da página (usado para copiar, compartilhar e na prévia do link)
  urlDoSite: "https://dimueno.github.io/link-na-bio/",

  perfil: {
    nome: "Fernando Cruz",
    frase: "Engenheiro de software · suporte, folha de pagamento e produção cultural",
    // Para usar sua foto: salve em img/foto.jpg e troque o caminho abaixo
    foto: "img/foto.jpg",
    textoAlternativoFoto: "Foto de Fernando Cruz",
  },

  // Imagem que aparece quando o link é enviado no WhatsApp (1200 x 630, PNG ou JPG)
  imagemDeCompartilhamento: "img/capa.png",

  // Ícones pequenos no topo.
  // Ícones disponíveis: github, linkedin, whatsapp, email, instagram,
  // youtube, site, codigo, calculadora, documento, grafico, predio, link
  redes: [
    { icone: "github", titulo: "GitHub", url: "https://github.com/Dimueno" },
    { icone: "linkedin", titulo: "LinkedIn", url: "https://linkedin.com/in/nanndocruz" },
    { icone: "whatsapp", titulo: "WhatsApp", url: "https://wa.me/5531999791000" },
    { icone: "email", titulo: "E-mail", url: "mailto:fernandocruzreis@gmail.com" },
    // Para adicionar o Instagram, apague as duas barras e coloque seu usuário:
    // { icone: "instagram", titulo: "Instagram", url: "https://instagram.com/SEU_USUARIO" },
  ],

  // Botões grandes, na ordem em que aparecem. "descricao" é opcional.
  links: [
    {
      icone: "documento",
      titulo: "Conferência de folha CLT",
      descricao: "Confira os cálculos da folha de pagamento",
      url: "https://dimueno.github.io/conferencia-folha-clt/",
    },
    {
      icone: "grafico",
      titulo: "Plano de negócios",
      descricao: "Monte seu plano passo a passo",
      url: "https://dimueno.github.io/plano-de-negocios/",
    },
    {
      icone: "calculadora",
      titulo: "Calculadora de sub-rede",
      descricao: "Ferramenta para redes IPv4",
      url: "https://dimueno.github.io/calculadora-subrede/",
    },
    {
      icone: "predio",
      titulo: "SIME",
      descricao: "Projeto em Python que roda no navegador",
      url: "https://dimueno.github.io/SIME/",
    },
    {
      icone: "codigo",
      titulo: "Todos os meus projetos",
      descricao: "Repositórios no GitHub",
      url: "https://github.com/Dimueno?tab=repositories",
    },
  ],

  // Cores de cada tema. Mantenha bom contraste entre "texto" e "fundo".
  cores: {
    claro: {
      fundo: "#f5f4fb",
      superficie: "#ffffff",
      texto: "#1c1a2e",
      textoSuave: "#55516e",
      destaque: "#5b3fd1",
      borda: "#dcd8ee",
    },
    escuro: {
      fundo: "#12111c",
      superficie: "#1d1b2c",
      texto: "#f1effa",
      textoSuave: "#b6b2d0",
      destaque: "#a996ff",
      borda: "#34314a",
    },
  },
};
