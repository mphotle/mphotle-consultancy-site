# >_mphotle.com

**Practical software built around how your business runs.**

Static marketing and consultancy website for [mphotle.com](https://mphotle.com) — showcasing custom business websites, browser-based web applications, automated WhatsApp first-line support workflows, and tailored operational software.

---

## Overview

`mphotle.com` is a lightweight, zero-build static web application designed for fast loading, clean accessibility, and serverless lead capture:

* **Interactive Schematic Canvas (`js/canvas.js`):** Full-viewport HTML5 `<canvas>` rendering an animated orthogonal circuit grid with luminous data packets, respecting `prefers-reduced-motion` and including a manual pause/resume control in the footer.
* **Service & Product Guide (`index.html`):** Clear breakdown of core offerings (*Business Websites*, *Custom Web Applications*, *WhatsApp First-Line Support*, and *Custom Business Software*) alongside a practical comparison guide helping prospective clients choose between a website and a web app.
* **WhatsApp Assistant Walkthrough (`#whatsapp-demo`):** Scrollable, read-only mobile chat preview demonstrating how an after-hours automated WhatsApp assistant answers FAQs, reserves a morning slot, and outputs a structured job brief.
* **Serverless Inquiry Form (`js/main.js` + Web3Forms):** Multi-select topic pills with deep-link preselection from service cards, client-side validation, one-click clipboard copy for `hello@mphotle.com`, and serverless email delivery via [Web3Forms](https://web3forms.com/).

---

## Tech Stack

* **Markup & Styling:** Semantic HTML5, Tailwind CSS (CDN), and custom CSS (`styles.css`)
* **Typography:** `JetBrains Mono` (brand wordmark) & system UI sans-serif stack
* **Scripting:** Vanilla ES6+ JavaScript (`canvas.js`, `main.js`)
* **Form Delivery:** [Web3Forms](https://web3forms.com/) serverless API routing to `hello@mphotle.com`
* **Hosting & DNS:** GitHub Pages with custom domain & email hosted via GoDaddy

---

## Deployment (GitHub Pages)

1. Push changes to the `main` branch.
2. GitHub Pages automatically deploys from the root (`/`) of `main`.
3. Custom domain `mphotle.com` is configured via GoDaddy DNS (`A` records pointing to GitHub Pages servers and `www` `CNAME` pointing to `mphotle.github.io`) with **Enforce HTTPS** enabled.

---

## Contact

* **Website:** [https://mphotle.com](https://mphotle.com)
* **Email:** [hello@mphotle.com](mailto:hello@mphotle.com)[cite: 1, 2, 3, 4, 5]
