# CLAUDE.md — Personal Website Project

## Instructions for Claude
Before writing any code for this project:
1. Read this file (CLAUDE.md) fully
2. Read `personal-website.skill.md` for design and component specs
3. Do not generate code until both files are read

## Skills
- For generating or updating the website, read `personal-website.skill.md` first

## Project Overview
Build a personal portfolio website for **Jaydevsinh Chauhan**, a software engineer based in Pune, India.
The site should be clean, minimal, and professional — reflecting the work of a frontend-focused developer.

## Tech Stack
- **Framework**: React (JSX), single-file component or multi-component
- **Styling**: Tailwind CSS utility classes only (no custom CSS files)
- **No required props** on root component; use default exports

## Design Guidelines
- **Aesthetic**: Clean & Minimal — lots of whitespace, crisp typography, subtle transitions
- **Theme**: Light background, dark text, one subtle accent color (e.g. indigo or slate-blue)
- **Typography**: Distinctive but readable — avoid Inter/Roboto; prefer something like DM Sans, Outfit, or Fraunces for headings
- **Animations**: Subtle fade-ins on scroll or load; no heavy motion
- **Layout**: Single-page with smooth scroll to sections; sticky nav

## Sections (in order)
1. **Hero** — Name, title, one-line summary, CTA buttons (View Work, Contact)
2. **About** — Short bio paragraph
3. **Experience** — Timeline or card layout, reverse chronological
4. **Skills** — Tag/badge grid grouped by category
5. **Education** — Simple list with institution, degree, years
6. **Certifications** — Card or inline badge
7. **Contact** — LinkedIn link + email placeholder

## Content

### Personal Info
- **Name**: Jaydevsinh Chauhan
- **Location**: Pune, India
- **LinkedIn**: https://linkedin.com/in/jaydevsinh-chauhan-b86b3217b
- **Headline**: Software Engineer | React · Java · Spring Boot

### Bio
Detail-oriented software developer with a strong foundation in computer science and a passion for building scalable, user-centric applications. Experienced in both frontend and backend development, with a focus on delivering high-quality, maintainable solutions through collaboration and continuous learning.

### Experience
| Role | Company | Period |
|---|---|---|
| Software Engineer | Qualys | Aug 2025 – Present |
| Software Engineer II | ConnectWise | Jul 2023 – Jul 2025 |
| Software Engineer I | ConnectWise | Jul 2022 – Jun 2023 |
| Internship Trainee | ConnectWise | Jan 2022 – Jun 2022 |
| Summer Intern | ConnectWise | Summer 2021 |

**Qualys** (Aug 2025 – Present)
- Development and maintenance of Qualys VMDR product
- Stack: Spring Boot, Java, React.js, Redux, JavaScript, HTML/CSS

**ConnectWise — SE II** (Jul 2023 – Jul 2025)
- Developed framework for alert-ticket workflow for CW SaaS Backup product
- Led integration for customized UIs for CW Data Protection Vendors
- Led UI development for CW DR Automation product
- Developed UI for CW SaaS Backup product
- Collaborated with UX teams on UI designs and Figma
- Stack: React.js, Redux, JavaScript, HTML/CSS

**ConnectWise — SE I** (Jul 2022 – Jun 2023)
- UI for Cloud Backup product Support Software
- Stack: JavaScript, React.js, HTML/CSS

**ConnectWise — Internship Trainee** (Jan 2022 – Jun 2022)
- Worked on API microservice
- Stack: Golang

**ConnectWise — Summer Intern** (Summer 2021)
- UI components for Backup product
- Stack: JavaScript, HTML/CSS

### Skills
- **Frontend**: React.js, Redux, JavaScript, HTML, CSS
- **Backend**: Java, Spring Boot, Golang
- **Tools & Platforms**: Figma, AWS, Git
- **Certifications**: AWS Certified Cloud Practitioner

### Education
- BTech, Computer Science — MIT ADT University (2018–2022)
- HSC — Nowrosjee Wadia Science College (2016–2018)
- SSC — Sinhgad Spring Dale School (2004–2016)

### Certifications
- **AWS Certified Cloud Practitioner** — Amazon Web Services, Oct 2022 – Oct 2025

## Code Generation Notes
- Use a single `.jsx` file unless the user requests splitting into components
- All sections should be reachable via the sticky nav
- Keep components functional with hooks (useState for mobile nav toggle)
- No external API calls needed — all content is static
- Ensure mobile responsiveness