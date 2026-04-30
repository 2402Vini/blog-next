# 📝 Blog com Next.js 15 (App Router)

Aplicação de blog desenvolvida com **Next.js (App Router)**, com rotas dinâmicas, geração de páginas estáticas (SSG) e SEO dinâmico.

---

## 🚀 Tecnologias utilizadas

* Next.js 15+
* React
* TypeScript
* Tailwind CSS

---

## ✨ Funcionalidades

* 📄 Listagem de artigos na página inicial
* 🔗 Rotas dinâmicas para cada artigo (`/artigos/[slug]`)
* ⚡ Data fetching com Server Components
* 🧠 Geração estática de páginas (SSG)
* 🔍 SEO dinâmico com `generateMetadata`
* 📅 Exibição de autor e data de publicação

---

## 📁 Estrutura do projeto

```
app/
  page.tsx
  artigos/
    [slug]/
      page.tsx

data/
  artigos.json

lib/
  artigos.ts
```

---

## 📦 Como rodar o projeto

```bash
# Clonar repositório
git clone https://github.com/2402Vini/blog-next.git

# Entrar na pasta
cd seu-repo

# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev
```

Acesse em: http://localhost:3000

---

## 🧠 Conceitos aplicados

* App Router (Next.js)
* Server Components
* Rotas dinâmicas
* Static Site Generation (SSG)
* SEO dinâmico
* Organização de código em camadas

---

## ☁️ Deploy

A aplicação foi publicada utilizando a plataforma **Vercel**.

---

## 📌 Melhorias futuras

* 🖼️ Adição de imagens nos artigos
* 🌙 Modo escuro
* 🎨 Melhorias de layout e responsividade
* 🔎 Sistema de busca

---

## 👨‍💻 Autor

Desenvolvido por **Vinicius Aparecido Rigo**

---

## 📄 Licença

Este projeto está sob a licença MIT.