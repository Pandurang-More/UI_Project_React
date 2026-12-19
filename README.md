# Prospective Customer Segmentation

A responsive React landing page for a digital banking platform. It presents five prospective customer segments as image cards, with a short description and category label for each.

## Features

- Five audience-segment cards with image overlays
- Responsive layout: cards fit in one row on wide screens and can scroll horizontally on smaller screens
- Built with React, Vite, Tailwind CSS, and Remix Icon

## Getting Started

### Requirements

- Node.js and npm

### Install and run locally

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite in your terminal.

## Available Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Customize the Audience Cards

Edit the `users` array in [`src/App.jsx`](src/App.jsx). Each entry provides an image URL, description (`intro`), label (`tag`), and label color (`color`).

The card layout and overlay are implemented in `src/components/Section1/`.

## Deploying

Build the site with `npm run build` and deploy the generated `dist/` directory to a static hosting provider.

For **GitHub Pages** deployments from a repository (for example, `https://username.github.io/repository/`), configure Vite's `base` option to `'/repository/'` before building. For a user/organization site or custom domain served from the root, use `'/'`. See the [Vite GitHub Pages deployment guide](https://vite.dev/guide/static-deploy.html#github-pages) for setup instructions.

The card photos are loaded from Unsplash URLs, so visitors need an internet connection to see them.
