# Flex – Onboarding

React + Vite implementation of two screens from the
[Flex SaaS Dashboard Figma file](https://www.figma.com/design/oCv7kNqIfN9g79fTajbQNH/Flex-Saas-Dashboard):

1. **Account creation** (node `2:3`)
2. **Welcome screen** (node `11:8`)

## Run

```bash
npm install
npm run dev
```

## How the screens connect

- Submitting the account form validates every field. Empty or invalid fields show a message
  under the field (full name, work email, password, confirm password, terms checkbox),
  and focus jumps to the first one that needs fixing. Nothing moves on until the form is valid.
- Once valid, the app switches to the Welcome screen, which greets the user by first name and
  shows the email they signed up with. The password is never passed on.
- The screen switch is plain React state in `src/App.jsx`; there is no router yet.

## Structure

- `src/App.jsx` – switches between the two screens
- `src/Signup.jsx` – account creation form and validation
- `src/Welcome.jsx` – welcome screen
- `public/assets/` – images and icons exported from Figma (see its README)

## Notes

- Plain CSS (no Tailwind), fonts loaded from Google Fonts (Geist, Plus Jakarta Sans).
- `Create account` currently only hands the name and email to the Welcome screen.
  Connect your sign-up API in `handleSubmit` in `src/Signup.jsx`.
- `Continue` on the Welcome screen is a placeholder for step 2 of 6.
- Some copy typos come straight from the Figma design (for example "accout", "platfrom",
  "CPT-4o"). Fix them in Figma and in `src/` together.
