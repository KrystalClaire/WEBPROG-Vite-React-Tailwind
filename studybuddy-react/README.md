# Study Buddy — React rebuild of my USERDES project

Study Buddy is a mobile-first app that helps students find study partners who match their schedule and subjects.
This is my USERDES static prototype (HTML + Bootstrap) rebuilt with **React (Vite)** and **Tailwind CSS**.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

Requires Node 20.19+ (or 22+).

## Tech

- React 19 + Vite
- Tailwind CSS v4 via `@tailwindcss/vite` (design tokens from the USERDES stylesheet live in `src/index.css`)
- No router library — `App.jsx` switches pages with `useState`

## Project structure

```
src/
  components/   reusable UI: Navbar, PersonCard, ThreadItem, MessageBubble, ScheduleChart, AccordionItem, ...
  pages/        Landing, Login, Home, Messages, Profile, FriendProfile, Settings
  data/         arrays of objects rendered with .map(): people, threads, schedule, settings, user
  App.jsx       page switching + state shared between pages
```

## Requirements checklist

| Requirement | Where |
| --- | --- |
| 3+ reusable components with props (destructured) | `src/components/*` (18 of them) |
| Data in arrays of objects, rendered with `.map()` + `key` | `src/data/*`, used in `Home`, `Messages`, `Settings`, `ScheduleChart`, `Navbar` |
| Controlled form with validation | `Login` (username/password, live error messages) |
| Live search + filter tabs | `Home` (name/section search + All/Active/Offline), `Messages` (conversation search) |
| Toggles | Mobile menu (`Navbar`), show/hide password (`Login`), dark/light/system theme (`Settings`), accordion, logout dialog |
| Lifting state up | `App` owns `theme`, `user`, `friendIds`, `threads`; pages receive values + callbacks |
| Add item | Add friend (`Home`), send message (`Messages`), add/remove interests & subjects (`Profile` → Edit profile) |

## Notes

- Everyone except Sheena has placeholder `year`, `note`, `subjects` and `available` values in `src/data/people.js`; edit them freely.
- Photos were resized to 480px to keep the repo small.
