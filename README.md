# Paras — Video Editor Portfolio

Personal portfolio website for Paras, a freelance video editor & thumbnail designer (3+ years, Instagram creators and international clients).

## Sections
- Hero with rotating headline and live reel previews
- About + toolkit
- Selected work — 9 reels (hover to preview, click to watch with sound)
- Editing types & pricing (per video + monthly packages)
- Thumbnails gallery
- Process
- Contact form (sends via WhatsApp or email) + contact cards

## Tech
Plain HTML / CSS / JS — no build step.
- [GSAP](https://gsap.com/) + ScrollTrigger for animation
- [Lenis](https://github.com/darkroomengineering/lenis) for smooth scrolling
- [Lucide](https://lucide.dev/) icons
- Geist font (Google Fonts)

## Run locally
Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 5173
```

## Structure
```
index.html
css/style.css
js/main.js
assets/videos/   reels (v1–v9.mp4)
assets/posters/  video poster frames
assets/thumbs/   thumbnails (t1–t8.jpg)
```
