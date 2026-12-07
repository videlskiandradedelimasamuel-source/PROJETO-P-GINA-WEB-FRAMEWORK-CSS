# Midnight Vinyl

### Autor: Samuel Videlski Andrade de Lima

O **Midnight Vinyl** é uma aplicação web para descoberta e criação de playlists personalizadas.

A aplicação permite que o usuário crie uma conta e informe links do Spotify de artistas, músicas ou álbuns que gosta. A partir dessas informações, o sistema consulta APIs públicas de música para descobrir artistas similares e gerar uma lista de músicas recomendadas.

Após gerar a playlist, o usuário pode salvá-la e posteriormente acessá-la através da **Library**, onde ficam armazenadas as playlists criadas. **A aplicação não possui integração direta para salvar nas plataformas de streaming**; ela apenas gera e organiza a lista para que o usuário possa montá-la manualmente no aplicativo de sua preferência.

A interface é inspirada na estética de uma coleção de discos de vinil, utilizando uma identidade visual escura com destaque em verde neon.

---

## 📚 Documentação do Projeto

- 📄 [Product Requirements Document (PRD)](docs/prd.md) - Requisitos, objetivos, atores e histórias de usuário.
- 🛠️ [Architecture](docs/architecture.md) - Arquitetura da aplicação, estrutura de dados, APIs e organização do projeto.
- 🎨 [Design System](docs/design-system.md) - Cores, tipografia, componentes e identidade visual.

---

## 🎨 Design

A interface do **Midnight Vinyl** foi desenvolvida com uma identidade visual inspirada em música, discos de vinil e ambientes noturnos.

### Características visuais

- Fundo predominantemente escuro.
- Verde neon como cor principal de destaque.
- Tipografia moderna.
- Cards e elementos com aparência minimalista.
- Interface responsiva para dispositivos móveis e desktops.
- Elementos visuais inspirados em capas de álbuns e equipamentos musicais.

### Principais telas

- Landing Page (`landingpage.html`)
- Cadastro (`signin.html`)
- Login (`login.html`)
- Crate Digger (`cratedigger.html`)
- Resultado da Playlist (`masterplate.html`)
- Library (`library.html`)

---

## 🌐 Site em Produção

> Adicionar posteriormente o endereço do site publicado no GitHub Pages.

---

## 💻 Tecnologias e Dependências

### Frontend

- HTML5
- CSS3
- JavaScript

### Framework CSS

- Bulma (via CDN)

### APIs e Backend

- JSON Server - Utilizado como API REST (mock) para persistência dos dados de usuários e playlists.
- API Spotify (oEmbed) - Utilizada para validar e extrair informações dos links inseridos.
- API Deezer - Utilizada para buscar artistas similares e recomendar as músicas.

### Ferramentas

- Node.js
- NPM
- Git
- GitHub

---

## 🎯 Objetivo da Aplicação

O objetivo principal do **Midnight Vinyl** é permitir que o usuário descubra novas músicas e artistas a partir de seus próprios gostos musicais.

O fluxo principal da aplicação é:

```text
Usuário
   ↓
Cadastro / Login
   ↓
Crate Digger
   ↓
Inserção de Link do Spotify
   ↓
APIs Públicas de Música
   ↓
Recomendações
   ↓
Playlist
   ↓
Salvar Playlist
   ↓
Library
```

---

## ✨ Funcionalidades

**👤 Conta**

- Cadastro de usuário.
- Login.
- Logout.
- Controle de sessão utilizando Web Storage (localStorage).

**🎵 Crate Digger**

- Inserção de links do Spotify (Artistas, Músicas ou Álbuns).
- Validação do link (Regex e oEmbed).
- Consulta às APIs públicas de música.
- Geração de recomendações.

**💿 Playlist**

- Exibição das músicas recomendadas.
- Exibição do artista de cada música.
- Exibição da duração.
- Possibilidade de salvar a playlist no perfil.
- Possibilidade de descartar a playlist atual e realizar uma nova busca.

**📚 Library**

- Visualização das playlists salvas.
- Acesso aos detalhes de uma playlist.
- Associação das playlists ao usuário que as criou.
- Exclusão de playlists.

---

## 📋 Checklist | Indicadores de Desempenho (ID) dos Resultados de Aprendizagem (RA)

## 📋 Checklist | Indicadores de Desempenho (ID) dos Resultados de Aprendizagem (RA)

**RA1 - Utilizar Frameworks CSS para estilização de elementos HTML e criação de layouts responsivos**
- [x] ID 01 - Prototipa interfaces adaptáveis para no mínimo os tamanhos de tela mobile e desktop, usando ferramentas de design tradicionais (Figma, Quant UX ou Sketch) ou IA (Stitch).
- [x] ID 02 - Implementa layout responsivo com Framework CSS (Bootstrap, Materialize) usando Flexbox ou Grid do próprio framework. https://github.com/videlskiandradedelimasamuel-source/PROJETO-P-GINA-WEB-FRAMEWORK-CSS/blob/main/playlist-maker/landingpage.html#L164C9-L165C67
- [] ID 03 - Implementa layout responsivo com CSS puro, usando Flexbox ou Grid Layout.
- [x] ID 04 - Utiliza componentes prontos de um Framework CSS (ex.: card, button) e componentes JavaScript do framework (ex.: modal, carousel). https://github.com/videlskiandradedelimasamuel-source/PROJETO-P-GINA-WEB-FRAMEWORK-CSS/blob/main/playlist-maker/landingpage.html#L169
- [x] ID 05 - Cria layout fluido usando unidades relativas (vw, vh, %, em, rem) no lugar de unidades fixas (px). https://github.com/videlskiandradedelimasamuel-source/PROJETO-P-GINA-WEB-FRAMEWORK-CSS/blob/main/playlist-maker/landingpage.html#L159
- [x] ID 06 - Aplica um Design System consistente (cores, tipografia, padrões de componentes) em toda a aplicação.
- [ ] ID 07 - Utiliza Sass (SCSS) com ou sem framework, aplicando variáveis, mixins e funções para modularizar o código.
- [x] ID 08 - Aplica tipografia responsiva (media queries mobile first) ou tipografia fluida (função clamp() + unidades relativas). https://github.com/videlskiandradedelimasamuel-source/PROJETO-P-GINA-WEB-FRAMEWORK-CSS/blob/main/playlist-maker/landingpage.html#L139C11-L141C12
- [x] ID 09 - Aplica técnicas de responsividade de imagens usando CSS (object-fit, containers com unidades relativas). https://github.com/videlskiandradedelimasamuel-source/PROJETO-P-GINA-WEB-FRAMEWORK-CSS/blob/main/playlist-maker/js/lib.js#L84
- [] ID 10 - Otimiza imagens usando formatos modernos (WebP) e carregamento adaptativo (srcset, picture ou parâmetros do Cloudinary).

**RA2 - Realizar tratamento de formulários e aplicar validações customizadas no lado cliente**
- [x] ID 11 - Implementa validação HTML nativa (campos obrigatórios, tipos, limites de caracteres) com mensagens de erro/sucesso no lado cliente. https://github.com/videlskiandradedelimasamuel-source/PROJETO-P-GINA-WEB-FRAMEWORK-CSS/blob/main/playlist-maker/signin.html#L112
- [x] ID 12 - Aplica expressões regulares (REGEX) para validações customizadas (e-mail, telefone, datas, etc.). https://github.com/videlskiandradedelimasamuel-source/PROJETO-P-GINA-WEB-FRAMEWORK-CSS/blob/main/playlist-maker/js/form.js#L2
- [] ID 13 - Utiliza elementos de seleção em formulários (checkbox, radio, select) para coleta de dados. Meu projeto não usa e nem precisa.
- [x] ID 14 - Implementa leitura e escrita no Web Storage (localStorage/sessionStorage) para persistir dados localmente. https://github.com/videlskiandradedelimasamuel-source/PROJETO-P-GINA-WEB-FRAMEWORK-CSS/blob/main/playlist-maker/js/login.js#L22 https://github.com/videlskiandradedelimasamuel-source/PROJETO-P-GINA-WEB-FRAMEWORK-CSS/blob/main/playlist-maker/js/lib.js#L31 

**RA3 - Aplicar ferramentas para otimização do processo de desenvolvimento web**
- [x] ID 15 - Configura ambiente com Node.js e NPM para gerenciamento de pacotes e dependências.
- [x] ID 16 - Utiliza boas práticas de versionamento no Git/GitHub (branch main ou branches específicos, uso de .gitignore).
- [x] ID 17 - Mantém um README.md padronizado, conforme template da disciplina, com checklist preenchido.
- [x] ID 18 - Organiza arquivos do projeto de forma modular, seguindo padrão de exemplo fornecido.
- [x] ID 19 - Configura linters e formatadores (ESLint, Prettier) para manter qualidade e padronização do código. https://github.com/videlskiandradedelimasamuel-source/PROJETO-P-GINA-WEB-FRAMEWORK-CSS/blob/main/playlist-maker/landingpage.html#L16

**RA4 - Aplicar bibliotecas de funções e componentes em JavaScript para aprimorar a interatividade de páginas web**
- [ ] ID 20 - Utiliza jQuery para manipulação do DOM e interatividade (eventos, animações, manipulação de elementos).
- [ ] ID 21 - Integra e configura um plugin jQuery relevante (ex.: jQuery Mask Plugin) ou outra biblioteca de funções.

**RA5 - Efetuar requisições assíncronas para uma API fake e APIs públicas, permitindo a obtenção e manipulação de dados dinamicamente**
- [x] ID 24 - Realiza requisições assíncronas para APIs públicas reais (OpenWeather, ViaCEP etc.), exibindo os dados e tratando erros. https://github.com/videlskiandradedelimasamuel-source/PROJETO-P-GINA-WEB-FRAMEWORK-CSS/blob/main/playlist-maker/js/app.js#L224C3-L239C6
- [x] ID 22 - Realiza requisições assíncronas para uma API fake (ex.: JSON Server) para persistir dados de um formulário. https://github.com/videlskiandradedelimasamuel-source/PROJETO-P-GINA-WEB-FRAMEWORK-CSS/blob/main/playlist-maker/js/app.js#L120
- [x] ID 23 - Realiza requisições assíncronas para uma API fake para exibir dados na página. https://github.com/videlskiandradedelimasamuel-source/PROJETO-P-GINA-WEB-FRAMEWORK-CSS/blob/main/playlist-maker/js/lib.js#L69C1-L101C54

## 🚀 Manual de Execução

1. **Clonar o repositório:**

   ```bash
   git clone https://github.com/videlskiandradedelimasamuel-source/PROJETO-P-GINA-WEB-FRAMEWORK-CSS/tree/entrega-3
   && cd PROJETO-P-GINA-WEB-FRAMEWORK-CSS
   ```

2. **Instalar as dependências:**

   ```bash
   npm install
   ```

3. **Executar o JSON Server:**
   execute:

   ```bash
   npm run server-json
   ```

   _(O servidor rodará em http://localhost:3000)_

4. **Executar o projeto Frontend:**
   Abra o arquivo `landingpage.html` utilizando uma extensão como **Live Preview** ou **Live Server**.

---

## 📁 Estrutura do Projeto

```text
Midnight-Vinyl/
│
├── database
│   └── db.json
├── eslint.config.mjs
├── package.json
├── package-lock.json
├── playlist-maker
│   ├── cratedigger.html
│   ├── css
│   │   └── custom-styles.css
│   ├── docs
│   │   ├── architecture.md
│   │   └── prd.md
│   ├── js
│   │   ├── app.js
│   │   ├── form.js
│   │   ├── lib.js
│   │   ├── logado.js
│   │   ├── login.js
│   │   ├── masterplate.js
│   │   ├── navburger.js
│   │   └── signin.js
│   ├── landingpage.html
│   ├── library.html
│   ├── login.html
│   ├── masterplate.html
│   ├── signin.html
│   └── yarn.lock
└── README.md
```

---

## 🔐 Segurança e Dados

As informações de sessão utilizadas pelo frontend são armazenadas através do Web Storage (localStorage).

A aplicação mantém a separação entre os dados de cada usuário, garantindo que um usuário visualize apenas suas próprias playlists.

> A autenticação implementada neste projeto possui finalidade estritamente acadêmica e não deve ser considerada um sistema de autenticação seguro para produção.

---

## 🛠️ Status do Projeto

Projeto acadêmico finalizado para a disciplina de Desenvolvimento Web.

---

Link do protótipo: https://stitch.withgoogle.com/projects/4603697728120764018