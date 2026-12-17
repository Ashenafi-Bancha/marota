# Marota Film and Software College — website

The public website of **Marota Film and Software College**, Wolaita Sodo, Ethiopia (https://marota.tech).

It is a single cinematic landing page, with no accounts, admin area or database:

- **Cinematic hero**: a full-screen slideshow of real Marota photos with a slow push-in, colour grade, light leaks, a lens flare, letterbox bars that close as you scroll and a viewfinder overlay.
- **Scenes**: every section opens with a clapperboard slate ("Scene 02 · Programs") and alternating backgrounds keep them apart.
- **Programs**: the diploma pathway (choose a level and see its three fields and units) and every short course.
- **Life at Marota**: a scroll-driven horizontal film strip of campus photos.
- **Mentors, graduate testimonials, FAQ.**
- **Contact & admissions**: phone numbers, map, and an enquiry form that emails admissions through [FormSubmit](https://formsubmit.co). There is no backend.

## Rebranding

| What | Where |
| --- | --- |
| Colours and fonts | `src/brand/tokens.css` |
| Name, slogan, phones, address, socials, form address | `src/brand/brand.js` |
| Courses | `src/content/courses.js` |
| Instructors, testimonials, stats, FAQ, photos | `src/content/site.js` |
| Wordmark | `src/components/Wordmark.jsx` |

## Structure

```text
src/
├─ brand/        design tokens + brand facts
├─ content/      all page copy and course data
├─ components/   Nav, Footer, Preloader, SmoothScroll, Reveal, TiltCard, Wordmark
├─ sections/     Hero, About, Programs, Campus, Journey, Mentors, Voices, Faq, Contact
├─ pages/        Home, Privacy
├─ App.jsx
└─ main.jsx
```

## Development

Requires Node.js 18+.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview
npm run lint
```

No environment variables are needed.

## Deployment

Vercel. `vercel.json` rewrites every path to `/`, so `/privacy` and deep links work.

## Accessibility & performance

- People who prefer reduced motion get no smooth scrolling, intro or grain.
