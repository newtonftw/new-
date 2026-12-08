# Flex – Onboarding (Account creation)

React + Vite implementation of the **Onboarding – Account creation** screen from the
[Flex SaaS Dashboard Figma file](https://www.figma.com/design/oCv7kNqIfN9g79fTajbQNH/Flex-Saas-Dashboard?node-id=2-3).

## Run

```bash
npm install
npm run dev
```

## Assets

Images and icons live in `public/assets/` (exported from the Figma components).
See [`public/assets/README.md`](public/assets/README.md) for the source of each file.

## Notes

- Plain CSS (no Tailwind), fonts loaded from Google Fonts (Geist, Plus Jakarta Sans).
- The form validates password length, matching passwords and the terms checkbox.
  Submission is a `console.log` placeholder in `src/App.jsx` — connect your sign-up API there.
