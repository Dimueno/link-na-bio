[![English](https://img.shields.io/badge/Read_in-English-009C3B?style=flat)](README.en.md)

# 🔗 Link na bio

![Página no tema claro e no tema escuro](docs/img/01-temas.png)

## Contexto

Página de links pessoal, no estilo "link na bio", para colocar no perfil das redes sociais. Reúne contatos e projetos em um só endereço, é pensada primeiro para o celular e pode ser atualizada editando um único arquivo.

**Tecnologias:** HTML, CSS e JavaScript puros, sem framework nem bibliotecas, publicada no GitHub Pages com GitHub Actions.

**Limites:** é uma página estática, sem painel de edição, login ou estatísticas de cliques. O botão "Compartilhar" só aparece em navegadores com Web Share API.

## Teste online

**https://dimueno.github.io/link-na-bio/**

## Como usar

### 1. Abrir a página

Acesse o link acima ou baixe o projeto e dê dois cliques no `index.html`. Não há instalação.

### 2. Escolher o tema

O tema segue o aparelho. O botão no canto superior alterna entre claro e escuro, e a escolha fica salva (imagem no topo).

### 3. Entrar em contato ou compartilhar

Os ícones abrem as redes. O ícone de e-mail também copia o endereço, para quem não tem programa de e-mail configurado. Os botões no fim da página copiam ou compartilham o link.

![Aviso de e-mail copiado](docs/img/02-email-copiado.png)

### 4. Editar o conteúdo

Tudo fica em [`config.js`](config.js): nome, frase, foto, redes, links e cores. Exemplo de um link novo, dentro de `links`:

```js
{
  icone: "site",
  titulo: "Meu novo link",
  descricao: "Opcional",
  url: "https://exemplo.com",
},
```

Ícones disponíveis: `github`, `linkedin`, `whatsapp`, `email`, `instagram`, `youtube`, `site`, `codigo`, `calculadora`, `documento`, `grafico`, `predio`, `link`.

Para trocar a foto, substitua `img/foto.jpg` (quadrada, cerca de 400 x 400). A imagem da prévia no WhatsApp é `img/capa.png` (1200 x 630).

### 5. Publicar a sua cópia

1. Crie um repositório público e envie os arquivos.
2. Em **Settings > Pages**, no campo **Source**, escolha **GitHub Actions**.
3. Ajuste `urlDoSite` em `config.js`.

A cada alteração na branch `main`, o fluxo roda os testes, gera as metatags de compartilhamento e publica. Se um teste falhar, a versão anterior continua no ar.

## Arquitetura e testes

```text
config.js                  dados e cores (o que você edita)
index.html                 estrutura da página
css/tema.css               variáveis visuais, para reaproveitar na plataforma
css/estilos.css            layout e componentes
js/app.js                  monta a página a partir da configuração
js/icones.js               ícones em SVG
scripts/gerar-metatags.mjs metatags de compartilhamento (Open Graph)
tests/                     testes da configuração
img/                       foto, capa e favicon
```

```bash
node --test tests/*.test.mjs
```

Os testes conferem endereços, ícones, arquivos de imagem, contraste das cores (WCAG AA) e as metatags.

## Licença

[MIT](LICENSE)

## Desenvolvedor

Projeto desenvolvido por **Fernando Cruz**.

### Contato do desenvolvedor
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=flat&logo=whatsapp&logoColor=white)](https://wa.me/5531999791000)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat&logo=linkedin&logoColor=white)](https://linkedin.com/in/nanndocruz)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=flat&logo=gmail&logoColor=white)](mailto:fernandocruzreis@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat&logo=github&logoColor=white)](https://github.com/Dimueno)

---
© 2026 Fernando Cruz · [GitHub](https://github.com/Dimueno)
