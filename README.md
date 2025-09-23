# README — CellStart Landing Page Shopify Section

## 📌 Overview
This is a **custom Shopify section** built for the **CellStart** brand. It represents a polished landing page mockup designed to showcase technical skills (HTML, CSS, Liquid) and creativity in turning marketing concepts into functional web components.

The section includes a **hero area, features, about, products, testimonials, call-to-action, and footer** — all configurable within the Shopify theme editor.

---

## ⚙️ Features

- **Dynamic Content** via Shopify `section.settings` and `section.blocks`.
- **Hero Section** with brand logo, title, description, and customizable CTA.
- **Features Section** — supports multiple feature cards.
- **About Section** — includes text and an image for brand storytelling.
- **Products Section** — product cards with image, title, and description.
- **Testimonials Section** — customer quotes with author attribution.
- **CTA Section** — bold call-to-action block.
- **Footer** with brand logo, copyright, and links.
- **Responsive Design** — adapts to mobile, tablet, and desktop layouts.
- **Modern Styling** — uses CSS variables, grid layouts, hover effects, and subtle shadows.

---

## 🛠️ Technical Decisions

- **Liquid Templating**: Used `section.settings` for global content (titles, text, buttons) and `section.blocks` for repeatable elements (features, products, testimonials).
- **CSS Variables**: Implemented `:root` variables for easy theming (brand colors, shadows, backgrounds).
- **Responsive Grid**: `grid-template-columns` ensures flexible layout across devices.
- **Accessibility**: Semantic HTML tags (`section`, `header`, `footer`), alt text for images, and strong color contrast.
- **Maintainability**: Structured schema with presets allows non-technical users to add/edit content in Shopify.

---

## 📂 File Structure
- **Section Code**: Liquid + HTML + CSS combined in one file.
- **Schema**: JSON at bottom defines editable settings and block types.
- **Assets**: References placeholder images (`cellstart-logo.png`, `cellstart-about.jpg`, etc.) which should be uploaded to Shopify assets.

---

## 🚀 How to Use
1. Copy this file into your Shopify theme under `sections/cellstart-landing.liquid`.
2. Upload required images (logo, about image, product images) to theme assets.
3. In the Shopify editor, add the section "CellStart Landing" to a page.
4. Customize text, buttons, features, products, and testimonials directly in the editor.

---

## ✅ Deliverable Value
This landing page demonstrates:
- Proficiency in **front-end development** (HTML5, CSS3, responsive design).
- Knowledge of **Shopify theme development** (Liquid, schema, blocks, settings).
- Ability to translate **marketing requirements** into a flexible, branded design.

---

📅 **Deadline Compliance**: Completed before **24 September 2025** per assignment brief.
