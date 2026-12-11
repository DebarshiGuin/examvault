# Exam Vault

A lightweight, responsive academic reference platform designed for Electronics and Communication Engineering (ECE) students at Maulana Abul Kalam Azad University of Technology (MAKAUT).

Exam Vault brings together exam-oriented question banks, detailed theoretical explanations, mathematical derivations, worked numerical problems and technical diagrams in a unified study environment.

[**Visit Exam Vault**](https://examvault.letmecook.workers.dev/)

![Version](https://img.shields.io/badge/version-4.0.3-blue)
![Status](https://img.shields.io/badge/status-stable-green)
![Dependencies](https://img.shields.io/badge/dependencies-zero-blue)
![Deployment](https://img.shields.io/badge/deployment-Cloudflare-F38020)

## Overview

Exam Vault is designed to simplify university examination preparation by providing structured, accessible and syllabus-aligned academic resources. The platform prioritizes readability, performance and effective revision without requiring user accounts or external services.

## Academic Coverage

### Semester VII

| Subject | Course Code | Question Groups |
|---|---|---:|
| Adaptive Signal Processing | PE-EC702A | 48 |
| Satellite Communication | PE-EC701B | 47 |
| Embedded System | PE-EC703A | 27 |
| Entrepreneurship | OE-EC704C | 23 |
| Principles of Management | HS-HU701 | 31 |

### Semester V

| Subject | Course Code | Question Groups |
|---|---|---:|
| Digital Signal Processing | EC504 | 24 |
| Nano Electronics | PE-EC505A | 24 |

The platform currently contains 224 question groups, 2,617 mathematical expressions and 301 technical diagrams, alongside extracted syllabuses for all seven subjects.

## Features

### Academic Resources

- Structured, examination-oriented question banks
- Detailed theoretical explanations and mathematical derivations
- Step-by-step numerical solutions
- Technical diagrams and programming examples
- Previous-year question references where available
- Subject-specific syllabus coverage
- Context-aware highlighting of important academic terminology
- Native mathematical notation rendering

### Study and Revision

- Three-state question tracking: Unread, Revise and Mastered
- Individual subject progress indicators
- Academic search and advanced question filters
- Bookmarks and personal study notes
- Examination countdowns
- Daily study streak tracking
- JSON-based study-data backup and restoration
- Expandable technical diagrams with zoom controls
- Keyboard navigation and print-friendly formatting

### Appearance and Accessibility

- Light, Dark and true-black AMOLED modes
- Nine customizable accent color palettes
- Theme-aware equations, diagrams and keyword highlighting
- Responsive desktop, tablet and mobile layouts
- Consistent typography and interface components
- Accessible navigation and native HTML controls

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Semantic structure and academic content |
| CSS3 | Responsive layouts and appearance system |
| Vanilla JavaScript | Search, filtering and study functionality |
| MathML | Native mathematical expressions |
| SVG | Technical diagrams and interface icons |
| LocalStorage | Persistent study data and preferences |
| Cloudflare Workers | Static asset hosting and delivery |

## Architecture

Exam Vault follows a dependency-free static architecture. Academic content is separated from shared presentation and application logic, ensuring consistent behavior across all subject pages.

The platform requires no frontend framework, database, external mathematical rendering library or authentication service.

## Documentation

- [Design and Engineering Specification](DESIGN.md) — 
  Comprehensive documentation covering the design system, 
  academic content standards, application architecture, 
  storage compatibility, deployment procedures and 
  regression testing requirements.

All future development should follow the standards 
defined in the design specification.

## Running Locally

Clone or download this repository and serve the website using any static HTTP server.

For example, with Python installed, run:

`python -m http.server 8080`

Then open:

`http://localhost:8080`

Run the command from the directory containing `index.html`. No dependency installation or compilation is required.

## Privacy

Study progress, bookmarks, personal notes, examination dates and appearance preferences are stored locally in the user's browser.

Exam Vault does not require registration or maintain a centralized database of personal study activity. Users can export and restore their study data through the built-in backup functionality.

## Deployment

Exam Vault is hosted on Cloudflare Workers using static asset delivery.

Continuous deployment is configured through GitHub integration. Changes committed to the `main` branch automatically trigger a production deployment.

Deployment configuration is maintained in `wrangler.jsonc`, while `.assetsignore` excludes non-public repository files.

**Production URL:** https://examvault.letmecook.workers.dev/

## Project Status

- Current version: v4.0.3
- Development status: Stable
- Published subjects: 7
- Supported semesters: V and VII

Development focuses on academic accuracy, content completeness, interface consistency, accessibility and performance.

## Contributions

Suggestions, academic corrections and bug reports are welcome through GitHub Issues.

When reporting an academic error, include the subject, question identifier and relevant correction. For interface issues, include the browser, device and steps required to reproduce the problem.

Contributors should review [DESIGN.md](DESIGN.md) before submitting changes to ensure consistency with the project's academic, visual and engineering standards.

## Disclaimer

Exam Vault is an independent educational project and is not officially affiliated with MAKAUT or any other educational institution.

The academic material is intended for learning, revision and examination preparation. Students are encouraged to verify important information against prescribed textbooks and official university resources.

---

Developed with a focus on simplicity, readability and effective learning.
