# Task 1: Setup Colors and Global Styles

**Files:**
- Modify: `src/colors.ts`
- Modify: `src/index.css`

**Interfaces:**
- Consumes: None (foundational task)
- Produces: Colors object with cyberpunk palette, global CSS with Inter font

- [ ] **Step 1: Update colors.ts with cyberpunk palette**

```typescript
export const Colors = {
  // Backgrounds
  bgPrimary: "#0a0a0a",
  bgSidebar: "#111111",
  bgCard: "#1a1a1a",
  
  // Accents
  accentCyan: "#00f5ff",
  accentMagenta: "#ff00ff",
  accentViolet: "#8b5cf6",
  
  // Text
  textPrimary: "#ffffff",
  textSecondary: "#a0a0a0",
  textMuted: "#606060",
  
  // Borders
  borderDefault: "#2a2a2a",
  borderActive: "#00f5ff",
  
  // Glow
  glowCyan: "0 0 10px rgba(0, 245, 255, 0.3)",
  glowMagenta: "0 0 10px rgba(255, 0, 255, 0.3)",
};
```

- [ ] **Step 2: Update index.css with Inter font and global styles**

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

*,
*::before,
*::after {
  padding: 0;
  margin: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', Arial, Helvetica, sans-serif;
  background-color: #0a0a0a;
  color: #ffffff;
  line-height: 1.5;
}

h1 {
  font-size: 2rem;
  font-weight: 700;
}

h2 {
  font-size: 1.5rem;
  font-weight: 600;
}

small {
  font-size: 0.875rem;
  color: #a0a0a0;
}
```

- [ ] **Step 3: Run build to verify**

Run: `npm run build`
Expected: Build succeeds

- [ ] **Step 4: Commit**

```bash
git add src/colors.ts src/index.css
git commit -m "feat: setup cyberpunk color palette and Inter font"
```
