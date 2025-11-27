# Passport Photo Resizer & Pro Editor

<div align="center">
  <img src="https://img.shields.io/badge/React-19.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.3-38B2AC?style=for-the-badge&logo=tailwind-css" alt="Tailwind" />
  <img src="https://img.shields.io/badge/Privacy-100%25-green?style=for-the-badge&logo=security" alt="Privacy" />
  <img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge" alt="License" />
</div>

<br />

<p align="center">
  <strong>A professional, privacy-first client-side application for creating official passport and visa photos.</strong>
</p>

<p align="center">
  <a href="https://doodax.com/tools/passport-photo-resizer/index.html" target="_blank"><strong>🚀 LIVE DEMO</strong></a> • 
  <a href="https://github.com/hsinidev/passport-photo-resizer/issues">Report Bug</a> • 
  <a href="https://github.com/hsinidev/passport-photo-resizer/pulls">Request Feature</a>
</p>

---

## 📖 Overview

**Passport Photo Resizer** is a high-performance web utility designed to democratize access to compliant travel documentation. It solves the problem of expensive and inconvenient photo services by providing a free, browser-based alternative that adheres to strict international biometric standards (ICAO Document 9303).

### Key Value Propositions
*   **🛡️ Zero-Server Privacy:** Utilizing HTML5 Canvas and WebAssembly, all image processing occurs locally on the user's device. No image data is ever uploaded, ensuring 100% data sovereignty.
*   **🌍 Global Compliance:** Pre-configured presets for major jurisdictions including USA, UK, Schengen Zone, Canada, and India.
*   **⚡ High Performance:** Instant cropping and resizing without latency.
*   **🎨 Modern UX:** An immersive, multi-colored galaxy-themed interface designed for ease of use.

## 📂 Project Structure

This project follows a modern React component architecture for scalability and maintenance.

```bash
passport-photo-resizer/
├── public/
│   ├── favicon.svg          # Brand Identity
│   ├── robots.txt           # SEO Indexing Directives
│   └── sitemap.xml          # XML Sitemap
├── src/
│   ├── components/
│   │   ├── Layout.tsx       # Core Layout (Galaxy BG, Footer, Modals)
│   │   ├── Modal.tsx        # Reusable Portal Modal for Policies
│   │   ├── PhotoResizerTool.tsx # Main Canvas Logic & State
│   │   └── SeoArticle.tsx   # Long-form SEO Content & Schema
│   ├── services/
│   │   └── imageProcessor.ts # Pure functions for Canvas Manipulation
│   ├── types.ts             # TypeScript Definitions
│   ├── App.tsx              # Root Component & Animation
│   └── index.tsx            # Application Entry Point
├── index.html               # HTML Shell with Meta Tags
├── metadata.json            # Project Configuration
└── README.md                # Documentation
```

## 🚀 Features

*   **Interactive Canvas:** Drag, resize, and pan functionality with touch support.
*   **Biometric Guides:** Visual overlays for eye and chin alignment.
*   **Format flexibility:** Export to JPEG (web optimization) or PNG (print quality).
*   **Responsive Design:** Fully functional across Desktop, Tablet, and Mobile devices.
*   **SEO Optimized:** Built-in JSON-LD structured data, semantic HTML, and optimized meta tags.

## 🛠️ Development Setup

1.  **Clone the repository**
    ```bash
    git clone https://github.com/hsinidev/passport-photo-resizer.git
    cd passport-photo-resizer
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Start local server**
    ```bash
    npm run dev
    ```

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👤 Author & Maintainer

**HSINI MOHAMED**

*   **Website:** [doodax.com](https://doodax.com)
*   **GitHub:** [@hsinidev](https://github.com/hsinidev)
*   **Contact:** [hsini.web@gmail.com](mailto:hsini.web@gmail.com)

---
<p align="center">Made with ❤️ by HSINI MOHAMED</p>
