:root {
  --bg: #000000;
  --surface: #070b10;
  --blue: #35a7ff;
  --blue-ink: #001423;
  --line: rgba(53, 167, 255, 0.28);
  --line-strong: rgba(53, 167, 255, 0.6);
  --text: #e8eef5;
  --muted: #8ea0b3;

  --font-head: 'Prompt', 'Noto Sans Thai', sans-serif;
  --font-body: 'Sarabun', 'Noto Sans Thai', sans-serif;

  --maxw: 1120px;
  --gap: 24px;
}

*, *::before, *::after { box-sizing: border-box; }

html { scroll-behavior: smooth; }

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-body);
  font-size: 1.0625rem;
  line-height: 1.75;
  -webkit-font-smoothing: antialiased;
}

h1, h2, h3 {
  font-family: var(--font-head);
  line-height: 1.3;
  margin: 0;
}

p { margin: 0 0 1em; }
ul { list-style: none; margin: 0; padding: 0; }
a { color: inherit; text-decoration: none; }
img { max-width: 100%; display: block; }

.icon {
  width: 1.4em;
  height: 1.4em;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

:focus-visible {
  outline: 2px solid var(--blue);
  outline-offset: 3px;
}

.container {
  width: 100%;
  max-width: var(--maxw);
  margin: 0 auto;
  padding: 0 24px;
}

.section {
  padding: 88px 0;
  border-top: 1px solid var(--line);
  scroll-margin-top: 0;
}

.section-title {
  font-size: 2rem;
  font-weight: 600;
  margin-bottom: 28px;
  padding-bottom: 14px;
  position: relative;
}
.section-title::after {
  content: "";
  position: absolute;
  left: 0; bottom: 0;
  width: 48px; height: 3px;
  border-radius: 3px;
  background: var(--blue);
}

.section-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.ph {
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, #06101a 0%, #0b2438 100%);
  color: rgba(53, 167, 255, 0.45);
}
.ph .icon { width: 48px; height: 48px; stroke-width: 1.4; }
.ph img, .card-media img, .about-photo img, .avatar img {
  width: 100%; height: 100%; object-fit: cover;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 22px;
  border-radius: 999px;
  border: 1.5px solid var(--blue);
  color: var(--blue);
  font-family: var(--font-head);
  font-weight: 500;
  font-size: 0.95rem;
  line-height: 1.4;
  transition: background .2s, color .2s, box-shadow .2s;
}
.btn .icon { width: 1.1em; height: 1.1em; }
.btn:hover { background: var(--blue); color: var(--blue-ink); }

.btn-solid { background: var(--blue); color: var(--blue-ink); }
.btn-solid:hover { box-shadow: 0 0 0 4px rgba(53, 167, 255, 0.22); }

.round-btn {
  width: 44px; height: 44px;
  display: grid; place-items: center;
  border-radius: 50%;
  border: 1.5px solid var(--blue);
  background: transparent;
  color: var(--blue);
  cursor: pointer;
  transition: background .2s, color .2s;
}
.round-btn:hover { background: var(--blue); color: var(--blue-ink); }

.site-header {
  background: linear-gradient(
    180deg,
    rgba(53, 167, 255, 0.40) 0%,
    rgba(53, 167, 255, 0.14) 60%,
    rgba(0, 0, 0, 0) 100%
  );
  padding: 40px 0 48px;
}

.header-inner {
  max-width: var(--maxw);
  margin: 0 auto;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
}

.profile {
  display: flex;
  align-items: center;
  gap: 28px;
}

.avatar {
  width: 120px; height: 120px;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid var(--blue);
  background: #06101a;
  color: var(--blue);
  display: grid; place-items: center;
  flex: none;
  box-shadow: 0 0 0 6px rgba(53, 167, 255, 0.12);
}
.avatar .icon { width: 56px; height: 56px; stroke-width: 1.4; }

.profile-text h1 {
  font-size: 2.25rem;
  font-weight: 700;
  margin-bottom: 4px;
}
.tagline  { margin: 0 0 2px; color: var(--text); }
.education { margin: 0; color: var(--muted); font-size: 0.95rem; }

.main-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  justify-content: flex-end;
}
.main-nav a {
  padding: 8px 16px;
  border-radius: 999px;
  border: 1px solid transparent;
  font-family: var(--font-head);
  font-weight: 500;
  font-size: 0.95rem;
  color: var(--text);
  transition: border-color .2s, color .2s, background .2s;
}
.main-nav a:hover {
  color: var(--blue);
  border-color: var(--line-strong);
  background: rgba(53, 167, 255, 0.08);
}

.about {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 56px;
  align-items: stretch;
  padding: 0 0 0 max(24px, calc((100% - var(--maxw)) / 2 + 24px));
}

.about-text { padding: 88px 0; }
.about-text p { color: #c9d4e0; }

.about-photo {
  max-height: 600px;
  overflow: hidden;
  -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 38%);
          mask-image: linear-gradient(to right, transparent 0%, #000 38%);
}

.card {
  display: flex;
  flex-direction: column;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 18px;
  overflow: hidden;
  transition: border-color .25s, transform .25s, box-shadow .25s;
}
.card:hover {
  border-color: var(--line-strong);
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(53, 167, 255, 0.12);
}

.card-media { position: relative; overflow: hidden; }
.card-body  { padding: 22px 24px 26px; display: flex; flex-direction: column; flex: 1; }
.card-body h3 { font-size: 1.2rem; font-weight: 600; margin-bottom: 8px; }
.card-body p  { color: var(--muted); font-size: 0.98rem; }

.track {
  display: flex;
  gap: var(--gap);
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  padding: 14px 0 18px;
  margin: -14px 0 -18px;
}
.track::-webkit-scrollbar { display: none; }

.project-card {
  flex: 0 0 calc((100% - var(--gap) * 2) / 3);
  scroll-snap-align: start;
}
.project-card .card-media { height: 200px; }
.project-card .card-body  { min-height: 250px; }

.tags { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 20px; }
.tags span {
  font-size: 0.8rem;
  padding: 2px 12px;
  border-radius: 999px;
  border: 1px solid var(--line);
  color: var(--blue);
}
.project-card .btn { margin-top: auto; align-self: flex-start; }

.carousel-controls { display: flex; gap: 10px; }

.skill-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--gap);
}
.skill-group {
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 26px 28px;
  background: var(--surface);
}
.skill-group h3 {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--blue);
  margin-bottom: 10px;
}
.skill-group li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 0;
  border-top: 1px solid var(--line);
}
.skill-group li:first-child { border-top: 0; }

.dots { display: inline-flex; gap: 7px; }
.dots i {
  width: 12px; height: 12px;
  border-radius: 50%;
  border: 1.5px solid var(--blue);
}
.dots[data-level="1"] i:nth-child(-n+1),
.dots[data-level="2"] i:nth-child(-n+2),
.dots[data-level="3"] i:nth-child(-n+3),
.dots[data-level="4"] i:nth-child(-n+4),
.dots[data-level="5"] i:nth-child(-n+5) {
  background: var(--blue);
}

.level-badge {
  padding: 2px 16px;
  border-radius: 999px;
  border: 1.5px solid var(--blue);
  color: var(--blue);
  font-family: var(--font-head);
  font-weight: 600;
}

.activity-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--gap);
}
.activity-card { border-radius: 14px; }
.activity-card .card-media { aspect-ratio: 16 / 9; }
.activity-card .card-body { padding: 18px 20px 22px; }
.activity-card .card-body h3 { font-size: 1.05rem; }
.activity-card .meta {
  color: var(--blue);
  font-size: 0.88rem;
  margin-bottom: 6px;
}

.year-chip {
  position: absolute;
  top: 12px; left: 12px;
  padding: 1px 12px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.72);
  border: 1px solid var(--line-strong);
  color: var(--blue);
  font-family: var(--font-head);
  font-size: 0.82rem;
  font-weight: 500;
}

.contact .lead { color: #c9d4e0; max-width: 620px; margin-bottom: 36px; }

.contact-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--gap);
}
.contact-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 4px;
  padding: 30px 20px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--surface);
  transition: border-color .25s, transform .25s, box-shadow .25s;
}
.contact-card:hover {
  border-color: var(--line-strong);
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(53, 167, 255, 0.12);
}
.contact-icon {
  width: 56px; height: 56px;
  display: grid; place-items: center;
  border-radius: 50%;
  border: 1.5px solid var(--blue);
  color: var(--blue);
  margin-bottom: 10px;
}
.contact-icon .icon { width: 26px; height: 26px; }
.c-title { font-family: var(--font-head); font-weight: 600; font-size: 1.1rem; }
.c-sub   { color: var(--muted); font-size: 0.92rem; word-break: break-all; }

.site-footer {
  border-top: 1px solid var(--line);
  padding: 22px 0;
}
.footer-inner {
  max-width: var(--maxw);
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.copyright { margin: 0; color: var(--muted); font-size: 0.9rem; }
.footer-links { display: flex; gap: 10px; }
.footer-links a {
  width: 40px; height: 40px;
  display: grid; place-items: center;
  border-radius: 50%;
  border: 1px solid var(--line);
  color: var(--blue);
  transition: background .2s, color .2s, border-color .2s;
}
.footer-links a:hover { background: var(--blue); color: var(--blue-ink); border-color: var(--blue); }
.footer-links .icon { width: 20px; height: 20px; }

@media (max-width: 960px) {
  .project-card { flex-basis: calc((100% - var(--gap)) / 2); }   /* 2 ใบ */
  .activity-grid { grid-template-columns: repeat(2, 1fr); }

  .header-inner { flex-direction: column; align-items: flex-start; }
  .main-nav { justify-content: flex-start; margin-left: -16px; }
}

@media (max-width: 760px) {
  .section { padding: 64px 0; }

  .about {
    grid-template-columns: 1fr;
    gap: 0;
    padding: 0;
  }
  .about-text { padding: 64px 24px 32px; }
  .about-photo {
    min-height: 300px;
    -webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 38%);
            mask-image: linear-gradient(to bottom, transparent 0%, #000 38%);
  }

  .skill-grid,
  .contact-grid { grid-template-columns: 1fr; }
}

@media (max-width: 560px) {
  .profile { flex-direction: column; text-align: center; }
  .header-inner { align-items: center; }
  .main-nav { justify-content: center; margin-left: 0; }

  .project-card { flex-basis: 100%; }
  .activity-grid { grid-template-columns: 1fr; }

  .footer-inner { flex-direction: column; }
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  * { transition: none !important; }
}

.view-full-btn {
  display: inline-block;
  padding: 12px 24px;
  border: 2px solid var(--line-strong);
  background-color: #000;
  color: #fff;
  text-decoration: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 500;
  text-align: center;
  transition: all 0.25s ease;
  cursor: pointer;
}

.view-full-btn:hover,
.view-full-btn:active,
.view-full-btn:focus {
  background-color: var(--blue);
  color: #000;
  border-color: var(--blue);
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(0, 123, 255, 0.3);
}
