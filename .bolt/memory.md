# Project memory

## Product intent & audience

- Single-page developer portfolio for Neha Kumari (backend developer @ Antier Solutions), modeled on sabari.dev as the design reference.
- Content: hero with terminal, tech marquee, about (profile cards + trait cards), experience timeline, skills grid, featured project (Banking & Payroll Platform), education, contact, footer.
- Audience: recruiters/hiring managers and fellow developers; goal is to showcase backend/microservices expertise and drive contact/hire inquiries.

## Brand personality & voice

- Developer/terminal persona: confident, technical, concise ("Always building. Always the cleaner design.").
- Copy uses shell/file metaphors (`whoami`, `about.md`, `profile.json`, `neha@dev ~ %`), category labels like "Where I've shipped", "Things I've built".

## Visual design & UX direction

- Dark near-black theme with emerald/green accent color; explicitly avoid purple accents.
- Typography: Inter for body, JetBrains Mono for terminal/code elements and labels.
- Sections and patterns to keep:
  - Sticky top nav with monogram logo (NK), section links, GitHub/email icons, green "Hire Me" CTA; collapses to mobile menu.
  - Hero with mock zsh terminal window + "Scroll ↓" hint; dual CTAs (Hire Me, View Projects).
  - Infinite scrolling tech marquee (skills list duplicated for seamless loop).
  - Code-window styled cards (`about.md`, `profile.json`), trait cards with emoji icons.
  - Experience timeline with tech highlights per bullet; skills in four category cards with hover lift.
  - Education status cards (In progress / Completed); contact section with "Open to opportunities" badge and form.
- Interactions: fade-in-on-scroll animations, hover lifts on cards.
- Fully responsive, mobile → desktop.

## Decisions, constraints & rationale

- Stack follows `.bolt/prompt` global instructions (Vite + React, Tailwind, lucide-react icons, `@/` alias).
- Contact form opens visitor's mail client addressed to the owner's email (no backend).
- Build and type-check verified passing.

## Open questions & assumptions

- GitHub links use a placeholder — awaiting the owner's actual GitHub username.
- Copyright year currently 2026; confirm intended year.
- Contact form is mailto-based; may want a real form backend later.