# Portfolio Website Readiness Review and Development Plan

## Purpose

This plan documents the approved development direction and scope for German Alvarado’s portfolio site.

## Project understanding

The site has a responsive homepage for German Alvarado’s graphic design portfolio, plus a separate page for About and a detail page for each featured project. Its audience includes recruiters, creative studios, and potential employers. The homepage presents the hero carousel and Contact; About, Karate Cowboys, Ziza Hot Sauce, and Europe’s Cities each have their own page. The visual direction follows the existing Figma design: welcoming and professional, with the work as the focus.

The hero begins on a gray background. German’s red name enters from the left near the center, then moves to the top and shrinks. After that, three project cards appear stacked in the center and spread into the arrangement shown in `Design/Hero_section#1.png`. The About and Contact links sit at the top left, and the project discipline/name appears at the lower left; both appear after the cards. Their order stays Karate Cowboys, Ziza, Europe’s Cities while the viewer moves through the carousel. Hero text color changes with the carousel state, following the hero references. Each card leads to its own project page.

Each project page should reveal its text and images as the viewer scrolls. Use Inder for headings and Jost for body text. Keep mobile close to desktop, changing proportions and layout only where needed to fit smaller screens and remain usable.

## Readiness assessment

The project is ready to begin a first implementation pass after the open decisions below are acknowledged. The core visual direction, project content, colors, fonts, hero sequence, card order, and intended interactions are documented. The About portrait is now available at `Images/Self_picture.jpeg`.

### Available references and assets

- `Design/Hero_section#1.png`, `Hero_section#2.png`, and `Hero_section#3.png` show hero carousel states and their changing text colors.
- `Design/Product_cards#1.png` and the three individual product card references show the featured work cards.
- `Design/Ziza_section.png`, `Karate_Cowboys_section.png`, and `Europes_cities_section.png` show the project presentation sections.
- `Design/About_section.png` and `Design/Contact_section_popup.png` show the supporting About and Contact designs.
- `Images/` contains art and mockups for all three projects, plus the About portrait `Self_picture.jpeg`.

### Missing or unclear details

- The mobile hero reference names listed in `Design.md` (`Mobile-Hero-section.png` and `Webpage-Hero-section.png`) are not present. There is also no separate mobile screenshot in `Design/`. For the first pass, use the desktop references as the source of truth and the student’s direction to keep mobile as close as possible.
- The About reference includes biography, education, software, and skills. Confirm whether this exact text remains current before publishing.
- The Contact reference contains an email address and social handles. Confirm that these details are current and intended for public display before publishing.
- The carousel uses previous/next controls, keyboard arrow keys, and horizontal touch or pointer swipes. Cards open their separate detail pages when activated.
- The hero states imply the text color changes with the active card. Match the color mapping to the three supplied hero references during implementation.

### Technical considerations

- The original `Index.html` entry has been renamed to lowercase root `index.html` for static hosting.
- Directory names are `Design/` and `Images/` with uppercase letters. Keep those exact cases in file paths for case-sensitive hosting.
- Several image filenames contain `#`, which has special meaning in URLs. Encode it as `%23` in HTML paths or choose a safe filename during asset preparation.
- Some project PNGs are large. Check which assets are used at display size and optimize oversized images for web delivery while preserving their appearance.
- No local font files are present. The simplest option is to load Inder and Jost from Google Fonts with sensible CSS fallbacks; if offline font loading is preferred, provide the font files.
- The supplied portrait is 5712 × 4284 pixels. It can be displayed responsively, but should be resized/optimized for the About layout to avoid an unnecessarily large download.
- The repository is currently a static-site scaffold: `Index.html`, `style.css`, and `script.js` are empty. No framework, package manager, backend, or build process is needed.

## Recommended technical approach

Use semantic HTML5 for the homepage and four content pages, CSS3 for layout, typography, responsive styling, and transitions, and vanilla JavaScript only for the carousel and scroll-triggered reveals. A small `IntersectionObserver` can reveal project content as it enters the viewport. Use CSS transitions for the intro and carousel movement, and honor `prefers-reduced-motion`. This is sufficient for the intended experience and remains easy to run locally and deploy as a static site.

Do not add a framework, animation library, backend, database, build tool, or additional pages. Keep project navigation within the homepage and use relative paths for local assets.

## Staged development plan

### Stage 1 — Match the Figma references

- Establish the semantic one-page structure and design tokens for colors, typography, and spacing.
- Build the desktop homepage hero and separate project-page layouts against the supplied screenshots before adding motion.
- Match card dimensions, placement, heading scale, labels, backgrounds, project colors, and image crops as closely as practical.
- Compare the browser result to the references and adjust the design before moving to the next stage.

### Stage 2 — Build responsive layouts

- Adapt the same page for mobile and intermediate widths, using the desktop composition as the source of truth because a mobile screenshot is unavailable.
- Preserve the hierarchy, typography character, colors, and project card experience; adjust scale, spacing, and arrangement only as screen size requires.
- Review navigation, long project images, and text wrapping at narrow widths and between the reference-scale desktop and mobile sizes.

### Stage 3 — Implement portfolio content

- Add one separate project page for each of the three presentations, matching the order and visual style of their references and using the matching assets from `Images/`.
- Add a separate About page with the supplied content and `Self_picture.jpeg` to match the About reference.
- Add Contact and footer content with validated public contact links.
- Provide descriptive alt text and preserve image proportions.

### Stage 4 — Add and refine interactions

- Animate the name entrance and move/scale it to the header position.
- Reveal the cards from a centered stack into the `Hero_section#1.png` arrangement, then enable carousel interaction.
- Keep the project order fixed while updating the active project text and hero color state to match the references.
- Provide previous/next controls plus keyboard and horizontal swipe interaction. Keep card activation linked to its separate detail page.
- Add restrained scroll reveals to project text and images, and disable or simplify motion for reduced-motion preferences.
- Tune timing and movement against the references; keep animation values easy to edit in CSS/JavaScript.

### Stage 5 — Review and prepare for static hosting

- Preview the page at desktop, mobile, and intermediate viewport widths and compare it with the Figma screenshots.
- Check that all relative paths, fonts, images, navigation links, and interactions work locally.
- Confirm oversized assets are optimized and no external paid service or backend is required.
- Keep the root entry point deployable as a static site with no build command or environment variables.

## Approval gate

The student approved development and clarified that About and each project belong on their own pages. Keep that scope: one homepage, one About page, and three project detail pages.
