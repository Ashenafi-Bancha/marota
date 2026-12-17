# Marota Film and Software College — website

The public website of **Marota Film and Software College**, Wolaita Sodo, Ethiopia (https://marota.tech).

It is a single cinematic landing page, with no accounts, admin area or database:

- **English and Amharic**: an EN | አማ switch in the header changes every section's text. The choice is remembered on the visitor's device.
- **Cinematic hero**: the college name and motto over a slow, looping camera move on the on-set photo, with a colour grade, light leaks, a lens flare, letterbox bars that close as you scroll and a viewfinder overlay.
- **Scenes**: every section opens with a clapperboard slate ("Scene 02 · Programs") and alternating backgrounds keep them apart.
- **Programs**: the diploma pathway (choose a level and see its three fields and units) and every short course.
- **Life at Marota**: a scroll-driven horizontal film strip of campus photos.
- **Mentors, graduate testimonials, FAQs.**
- **Projects**: a screening room for the students' films, led by *መንታ ትውልድ (School Life)*, played in a full-screen cinema player from YouTube. Films live in `films` in `src/content/site.js`.
- **Gallery**: every photo in a filterable mosaic, with a full-screen viewer (arrows, keyboard and swipe).
- **Contact & admissions**: phone numbers, map, and an enquiry form that emails admissions through [FormSubmit](https://formsubmit.co). There is no backend.

## Rebranding

| What | Where |
| --- | --- |
| Colours and fonts | `src/brand/tokens.css` |
| Name, slogan, phones, address, socials, form address | `src/brand/brand.js` |
| Courses | `src/content/courses.js` |
| Instructors, testimonials, stats, FAQ, photos | `src/content/site.js` |
| Wordmark and seal logo | `src/components/Wordmark.jsx`, `src/assets/logo-seal.png` |
| Interface text, English and Amharic | `src/i18n/ui.js` |
| Amharic for courses, FAQ, captions and other content | `src/i18n/am.js` (same order as the English lists) |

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
