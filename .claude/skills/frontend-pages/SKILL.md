---
name: frontend-pages-components
description: Build scalable frontend pages with reusable components and clean layout styling. Use for UI development and design systems.
---

# Frontend Pages & Components Skill

## Instructions

1. **Page Structure**
   - Use semantic HTML (header, main, section, footer)
   - Clear page hierarchy (layout → sections → components)
   - Consistent spacing and alignment

2. **Component Design**
   - Break UI into reusable components (buttons, cards, forms, navbars)
   - Keep components single-responsibility
   - Accept props / variants (size, color, state)

3. **Layout Styling**
   - Use Flexbox and Grid for layouts
   - Mobile-first responsive design
   - Consistent spacing system (8px or 4px scale)

4. **Styling Approach**
   - Utility-first or component-scoped styles
   - Reusable color, typography, and spacing tokens
   - Avoid inline styles unless necessary

## Best Practices
- Build components once, reuse everywhere
- Keep layout logic separate from component logic
- Use consistent class naming (BEM / utility / design system)
- Optimize for responsiveness and accessibility
- Avoid deeply nested layouts
- Prefer composition over duplication

## Example Page Structure
```html
<main class="page">
  <header class="navbar">
    <h1 class="logo">Brand</h1>
  </header>

  <section class="page-section">
    <div class="card">
      <h2>Title</h2>
      <p>Description text</p>
      <button class="btn-primary">Action</button>
    </div>
  </section>

  <footer class="footer">
    <p>© 2026</p>
  </footer>
</main>
