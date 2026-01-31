# Documentation Portal

A high-performance, multi-language documentation portal built with Next.js, Tailwind CSS, and ISR.

## Features

- **Multi-language Support**: English, Spanish, French, and German.
- **Version Control**: Support for multiple documentation versions (v1, v2, v3).
- **ISR (Incremental Static Regeneration)**: content revalidates every 60 seconds.
- **Full-text Search**: Client-side search using FlexSearch.
- **API Reference**: Interactive Swagger UI generated from OpenAPI spec.
- **Theme Support**: Dark and light modes with system preference detection.
- **Reusable Components**: Sidebar, Version Selector, Language Switcher, Code Blocks with Copy, Feedback Widget, and Table of Contents.

## Tech Stack

- **Framework**: Next.js 15+ (App Router)
- **Styling**: Tailwind CSS v4
- **Markdown**: react-markdown, gray-matter
- **Icons**: Lucide React
- **Search**: FlexSearch
- **API UI**: Swagger UI React
- **Theme**: next-themes
- **Toasts**: react-hot-toast

## Getting Started

### Prerequisites

- Node.js 18+
- Docker & Docker Compose (for containerized deployment)

### Local Development

1.  Clone the repository:
    ```bash
    git clone https://github.com/yaswanthpentakota/gpp-task8.git
    cd gpp-task8
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Set up environment variables:
    ```bash
    cp .env.example .env
    ```

4.  Run the development server:
    ```bash
    npm run dev
    ```

5.  Open [http://localhost:3000](http://localhost:3000) in your browser.

### Docker Deployment

To run the application using Docker, execute:

```bash
docker-compose up --build
```

The application will be available at [http://localhost:3000](http://localhost:3000).

## Architecture

The project uses the Next.js App Router. Documentation is stored as Markdown files in the `_docs` directory, organized by version and locale. Pages are statically generated at build time and updated via ISR.

- `src/app/[locale]/docs/[version]/[...slug]`: Dynamic route for doc pages.
- `src/lib/docs.ts`: Utility for reading markdown files.
- `src/components`: UI components.
- `_docs`: Markdown content.
- `public/locales`: Translation files.
- `public/openapi.json`: API specification.

## Requirements Checklist

- [x] Docker Containerization
- [x] .env.example
- [x] ISR (60s revalidation)
- [x] i18n (en, es, fr, de)
- [x] Language Switcher
- [x] Collapsible Sidebar
- [x] Full-text Search
- [x] API Reference Page (Swagger UI)
- [x] Version Selector
- [x] Dark/Light Theme
- [x] Table of Contents
- [x] Feedback Widget
- [x] Code Block Copy Button
