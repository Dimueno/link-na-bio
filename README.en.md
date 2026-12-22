[![Português](https://img.shields.io/badge/Ler_em-Português-009C3B?style=flat)](README.md)

# 🔗 Link in bio

![Page in light and dark themes](docs/img/01-temas.png)

## Context

A personal "link in bio" page for social media profiles. It gathers contacts and projects in a single address, is designed mobile first and is updated by editing one file. The page content is in Portuguese.

**Technologies:** plain HTML, CSS and JavaScript, no framework or libraries, deployed to GitHub Pages with GitHub Actions.

**Limits:** it is a static page, with no editing panel, login or click statistics. The "Share" button only shows in browsers with the Web Share API.

## Live demo

**https://dimueno.github.io/link-na-bio/**

## How to use

### 1. Open the page

Use the link above, or download the project and double-click `index.html`. No installation needed.

### 2. Pick a theme

The theme follows your device. The button in the top corner switches between light and dark, and the choice is saved (image at the top).

### 3. Get in touch or share

The icons open the social profiles. The e-mail icon also copies the address, for people without a mail app set up. The buttons at the bottom copy or share the link.

![E-mail copied notice](docs/img/02-email-copiado.png)

### 4. Edit the content

Everything lives in [`config.js`](config.js): name, tagline, photo, social profiles, links and colors. A new link inside `links` looks like this:

```js
{
  icone: "site",
  titulo: "My new link",
  descricao: "Optional",
  url: "https://example.com",
},
```

Available icons: `github`, `linkedin`, `whatsapp`, `email`, `instagram`, `youtube`, `site`, `codigo`, `calculadora`, `documento`, `grafico`, `predio`, `link`.

To change the photo, replace `img/foto.jpg` (square, about 400 x 400). The WhatsApp preview image is `img/capa.png` (1200 x 630).

### 5. Publish your own copy

1. Create a public repository and upload the files.
2. Under **Settings > Pages**, set **Source** to **GitHub Actions**.
3. Adjust `urlDoSite` in `config.js`.

On every change to the `main` branch, the workflow runs the tests, generates the sharing meta tags and deploys. If a test fails, the previous version stays online.

## Architecture and tests

```text
config.js                  data and colors (what you edit)
index.html                 page structure
css/tema.css               design variables, to be reused in the platform version
css/estilos.css            layout and components
js/app.js                  builds the page from the configuration
js/icones.js               SVG icons
scripts/gerar-metatags.mjs sharing meta tags (Open Graph)
tests/                     configuration tests
img/                       photo, cover and favicon
```

```bash
node --test tests/*.test.mjs
```

The tests check addresses, icons, image files, color contrast (WCAG AA) and meta tags.

## License

[MIT](LICENSE)

## Developer

Developed by **Fernando Cruz**.

### Developer contact
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=flat&logo=whatsapp&logoColor=white)](https://wa.me/5531999791000)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat&logo=linkedin&logoColor=white)](https://linkedin.com/in/nanndocruz)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=flat&logo=gmail&logoColor=white)](mailto:fernandocruzreis@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat&logo=github&logoColor=white)](https://github.com/Dimueno)

---
© 2026 Fernando Cruz · [GitHub](https://github.com/Dimueno)
