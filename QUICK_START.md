# ⚡ Quick Start Guide

This is a 5-minute reference guide for customizing your portfolio.

## 📍 File Locations Map

| What you want to change | File to Edit |
| --- | --- |
| **All Personal Data** (Name, Email, Socials) | `src/lib/constants.ts` |
| **Skills & Expertise** | `src/lib/constants.ts` -> `skills` array |
| **Projects List** | `src/lib/constants.ts` -> `projects` array |
| **Theme Colors / Neon Effects** | `src/app/globals.css` -> `@theme` section |
| **3D Hero Animation** | `src/components/Hero.tsx` |

## 🛠️ Common Tasks

### Changing Theme Colors
Open `src/app/globals.css` and find the variables:
```css
@theme {
  --color-neon-cyan: #0ff;
  --color-neon-purple: #b026ff;
  --color-neon-pink: #ff00ff;
}
```
Change these hex codes to alter the primary neon colors across the entire site.

### Adding a New Skill
Open `src/lib/constants.ts` and add a new object to the `skills` array:
```typescript
{ name: "New Technology", level: 85 }
```

### Adding a New Project
Open `src/lib/constants.ts` and add a new object to the `projects` array:
```typescript
{
  title: "My New App",
  description: "A brief description of what this app does.",
  image: "/projects/my-new-app.jpg",
  link: "https://my-app-link.com",
  tags: ["React", "Node.js"],
}
```
*(Make sure to put your project images in the `public/projects/` folder)*
