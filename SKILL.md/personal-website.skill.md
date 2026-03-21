# personal-website.skill.md

## Skill: Personal Portfolio Website Generator

### Purpose
Generate a complete, production-ready React personal portfolio website for Jaydevsinh Chauhan.
Always read `CLAUDE.md` in the project root before generating any code — it is the single source of truth for content and design.

---

## Triggering This Skill
Use this skill when the user asks to:
- "Build my portfolio site"
- "Generate the personal website"
- "Create the React component for my site"
- "Update the [section] of my website"

---

## Generation Checklist

Before writing code, confirm:
- [ ] `CLAUDE.md` has been read
- [ ] All 7 sections are included: Hero, About, Experience, Skills, Education, Certifications, Contact
- [ ] Sticky nav links to all sections via smooth scroll
- [ ] Mobile hamburger menu is implemented
- [ ] Tailwind utility classes only (no inline style objects unless unavoidable)
- [ ] Google Fonts imported via `<link>` in index.html or `@import` in a style tag at top of file
- [ ] Default export on root component, no required props

---

## Component Architecture (Single-File)

```
App (default export)
├── Navbar          — sticky, links to all sections, mobile toggle
├── Hero            — name, title, bio CTA
├── About           — bio paragraph
├── Experience      — timeline cards, reverse chronological
├── Skills          — grouped badge grid
├── Education       — institution list
├── Certifications  — badge/card
└── Contact         — LinkedIn + email
```

---

## Design Tokens

```
Font (heading):  "DM Serif Display" or "Fraunces" — from Google Fonts
Font (body):     "DM Sans" or "Outfit"
Accent color:    indigo-600 (#4F46E5) or slate-700
Background:      white or gray-50
Text:            gray-900 (headings), gray-600 (body)
Border radius:   rounded-lg on cards
Shadow:          shadow-sm on cards, shadow-md on nav
Spacing:         Generous padding (py-20 for sections, px-6 container)
Max width:       max-w-4xl mx-auto
```

---

## Section Specs

### Navbar
- Fixed top, white/blur background, subtle bottom border
- Logo: "JC" monogram or full name left-aligned
- Nav links right-aligned: About, Experience, Skills, Education, Contact
- Mobile: hamburger icon, dropdown menu
- Active link: indigo underline

### Hero
- Full viewport height (min-h-screen), centered vertically
- Large name heading (text-5xl or text-6xl)
- Subtitle: "Software Engineer · React · Java · Spring Boot"
- Short tagline from bio
- Two buttons: "View My Work" (primary, indigo) → scrolls to Experience; "Get in Touch" (outline) → scrolls to Contact
- Subtle animated fade-in on load

### About
- Two-column on desktop (image placeholder left, text right) or single-column centered
- Bio paragraph from CLAUDE.md
- Location badge: 📍 Pune, India

### Experience
- Vertical timeline layout
- Each entry: Company logo placeholder (initials avatar), Role title, Company, Date range, bullet points
- Most recent first
- Skill tags as small badges below each entry
- Highlight ConnectWise promotions (Intern → SE I → SE II) as progression

### Skills
- Grouped into 3 categories: Frontend, Backend, Tools & Platforms
- Each skill as a pill badge (bg-indigo-50 text-indigo-700 rounded-full px-3 py-1)
- Category label as small uppercase gray heading above each group

### Education
- Simple list, most recent first
- Each entry: Degree/Level, Institution, Years
- Clean divider between entries

### Certifications
- Card with AWS logo placeholder, cert name, issuer, validity period
- Badge: "Active" in green if still valid

### Contact
- Centered section
- LinkedIn button linking to profile URL from CLAUDE.md
- Email placeholder: "jaydev@example.com" (user should update)
- Clean, minimal — no heavy form

---

## Animation Guidelines
- On mount: `opacity-0 → opacity-100` with `transition-opacity duration-700` for Hero
- Scroll reveal: Use `IntersectionObserver` with a simple hook for section fade-ins
- Hover on cards: `hover:shadow-md transition-shadow duration-200`
- Nav link hover: `hover:text-indigo-600 transition-colors`
- No heavy keyframe animations

---

## Responsive Breakpoints
- Mobile first
- `sm:` (640px) — two-column skill grid
- `md:` (768px) — nav links visible, hamburger hidden
- `lg:` (1024px) — wider content, timeline on right of dates

---

## Sample Prompt to Generate the Site

Paste this into a new Claude chat with this skill and CLAUDE.md in context:

```
Using the personal-website skill and the content in CLAUDE.md, generate a complete 
single-file React JSX portfolio website for Jaydevsinh Chauhan. 
Follow all design tokens, section specs, and responsive guidelines in the skill file.
Output one complete .jsx file ready to drop into a Vite or Create React App project.
```

---

## Update Prompts (for iterating)

- **Add a project**: "Add a Projects section after Experience using the projects listed in CLAUDE.md"
- **Change accent color**: "Update the accent color from indigo to teal throughout"
- **Dark mode**: "Add a dark mode toggle, defaulting to light"
- **New job**: "Update the Experience section — add [new role] at [company] from [date] to [date]"
- **Deploy**: "Add a Netlify deploy config and README with setup instructions"
- **Github**: "Push the code to github"
- **Language support**: "Add langauage support using i18n and toggle between english and hindi"

---

## File Output
- Primary: `src/App.jsx` (or `Portfolio.jsx`)
- Optional splits: `src/components/Navbar.jsx`, `Experience.jsx`, etc.
- Fonts: Add to `index.html` `<head>` or top of file as `<style>@import url(...)</style>`