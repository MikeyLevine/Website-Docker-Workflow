You are a senior full-stack developer and UI/UX designer.

Your task is to build a modern, production-ready personal portfolio website as a single-page web application.

## Project Context
The project already exists with:
- Node.js backend (index.js)
- Docker support (Dockerfile)
- package.json available

You are allowed to modify and improve the structure if needed, but keep it simple and clean.

## Requirements

### General
- Build a ONE-PAGE portfolio web app
- Use a modern tech stack (prefer React + Vite OR clean vanilla JS if simpler)
- Clean, maintainable code structure
- Mobile-first and fully responsive
- Fast loading and optimized

### Design
- Theme: DARK (black + blue accent)
- Style: modern, minimal, slightly futuristic (DevOps/engineer vibe)
- Smooth animations (fade-ins, scroll animations, hover effects)
- Use subtle transitions (not overdone)
- Fonts: clean and professional (no gimmicks)

### Sections (Single Page Layout)

1. Hero Section
   - Name + title (e.g. DevOps Engineer / Linux Enthusiast)
   - Short intro
   - Animated entrance
   - Optional background gradient or particles

2. About Me
   - Short professional summary
   - Skills overview (Linux, Docker, CI/CD, etc.)

3. Work Experience
   - Timeline or card layout
   - Roles, companies, responsibilities

4. Projects
   - Cards with:
     - Project name
     - Description
     - Tech used
     - Optional GitHub/demo links

5. Current Work / Learning
   - What I'm currently working on
   - Technologies I'm learning

6. Contact Section
   - Email
   - GitHub
   - LinkedIn (placeholder ok)

### Technical Requirements

- Use component-based structure
- Separate concerns (UI, logic, styles)
- Use CSS (or Tailwind if preferred)
- Add basic animations (CSS or small library like Framer Motion)
- No heavy frameworks beyond what's needed

### Backend (Node.js)
- Serve the frontend
- Optional: simple API endpoint `/api/info` returning JSON with my data
- Keep backend minimal

### Docker
- Ensure the app builds and runs with Docker
- Expose correct port
- Production-ready container

### Output Format

Provide:
1. Project structure (tree view)
2. All files with full code
3. Instructions to run:
   - locally
   - with Docker

### Extra (Important)
- Use placeholder content but structure it cleanly so I can easily edit it
- Make the design look like a REAL professional developer portfolio (not generic)
- Avoid overengineering
