# Portfolio

A personal portfolio website built to showcase my projects, skills, resume, and contact information.

**Live Demo:** https://mohammedbouali.vercel.app/

## Tech Stack

- React
- React Router
- Vite
- Tailwind CSS
- JavaScript
- i18next
- react-i18next
- Framer Motion
- EmailJS

## Features

- Responsive multi-page portfolio (Home, About, Skills, Projects, Resume, and Contact pages)
- Multilingual support (English and French)
- Light / dark mode
- Animated UI interactions
- Contact form powered by EmailJS
- Responsive navigation for desktop and mobile devices

## Project Structure

```bash
src
├── app
│   ├── App.jsx
│   ├── LanguageLayout.jsx
│   ├── layout.jsx
│   └── routes.jsx
├── assets
├── components
│   ├── common
│   ├── layout
│   └── ui
├── constants
├── features
│   ├── about
│   ├── contact
│   ├── home
│   ├── projects
│   ├── resume
│   └── skills
├── hooks
├── i18n
│   └── locales
│       ├── en
│       └── fr
├── lib
├── pages
└── setupTests.js
```

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

## Screenshot

![Portfolio screenshot](public/screenshots/portfolio-home.png)

## Deployment

The portfolio is deployed on [Vercel](https://vercel.com/).

---

**Built with React, Vite, and Tailwind CSS.**
