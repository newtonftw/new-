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

## Google and GitHub sign-up

The two social buttons run a standard OAuth 2.0 flow through Vercel functions in `api/`:

- `GET /api/auth/google` and `/api/auth/github` start the flow
- `GET /api/auth/callback/google` and `/github` finish it and set a signed, HttpOnly session cookie
- `GET /api/auth/me` returns the signed-in user, `POST /api/auth/logout` signs out

### Setup

1. **Google**: Google Cloud Console > APIs & Services > Credentials > Create OAuth client ID (Web application). Authorized redirect URI: `https://new-ten-ebon-92.vercel.app/api/auth/callback/google`
2. **GitHub**: Settings > Developer settings > OAuth Apps > New. Authorization callback URL: `https://new-ten-ebon-92.vercel.app/api/auth/callback/github`
3. In Vercel > Settings > Environment Variables add `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` and `SESSION_SECRET` (`openssl rand -base64 32`), then redeploy.

Until these are set the buttons show a "not set up yet" message. Preview deployment URLs differ from the registered redirect URIs, so test on the production domain (or `vercel dev` with `APP_URL`). There is no user database: sign-up creates a 7 day session only.

## HubSpot tool connection

In the **Tools** onboarding step (`#tools`), **HubSpot** runs a real OAuth 2.0 flow through `api/tools/hubspot/`:

- `GET /api/tools/hubspot/connect` starts the HubSpot OAuth flow
- `GET /api/tools/hubspot/callback` exchanges the code, fetches the portal info, sets a signed `flex_hubspot` HttpOnly cookie, and redirects to `/#tools`
- `GET /api/tools/hubspot/status` returns `{ connected, account }`
- `POST /api/tools/hubspot/disconnect` clears the HubSpot cookie

### HubSpot setup

1. Create an app in your HubSpot Developer Account → Auth.
2. Add the redirect URL: `https://new-ten-ebon-92.vercel.app/api/tools/hubspot/callback`
3. Add `crm.objects.contacts.read` (and `oauth`) to the app's scopes, or set `HUBSPOT_SCOPES` in Vercel.
4. Add `HUBSPOT_CLIENT_ID` and `HUBSPOT_CLIENT_SECRET` in Vercel → Settings → Environment Variables (alongside `SESSION_SECRET`), then redeploy.

## Salesforce tool connection

**Salesforce** on the **Tools** onboarding step (`#tools`) runs OAuth 2.0 Web Server Flow through `api/tools/salesforce/`:

- `GET /api/tools/salesforce/connect` starts the Salesforce login/consent flow
- `GET /api/tools/salesforce/callback` exchanges the code, fetches the user/org identity, sets a signed `flex_salesforce` HttpOnly cookie, and redirects to `/#tools`
- `GET /api/tools/salesforce/status` returns `{ connected, account }`
- `POST /api/tools/salesforce/disconnect` clears the Salesforce cookie

### Salesforce setup (easiest way)

1. In Salesforce Setup → **App Manager** → **New Connected App** (or **New External Client App**).
2. Enable OAuth Settings and set the Callback URL to: `https://new-ten-ebon-92.vercel.app/api/tools/salesforce/callback`
3. Select OAuth Scopes: `Manage user data via APIs (api)`, `Perform requests at any time (refresh_token, offline_access)`, and `Access unique user identifiers (openid)`.
4. Copy **Consumer Key** (`SALESFORCE_CLIENT_ID`) and **Consumer Secret** (`SALESFORCE_CLIENT_SECRET`) into Vercel → Settings → Environment Variables (alongside `SESSION_SECRET`), then redeploy.

## Team invites (Step 5 of 6)

The **Invite your team** screen (`#invite`) is backed by `api/team/`:

- `POST /api/team/invite` validates teammate emails/roles, sends invite emails when `RESEND_API_KEY` is configured, and stores pending invites in a signed `flex_team_invites` HttpOnly cookie
- `GET /api/team/invite-link` generates a signed workspace invite URL for **Copy invite link**
- `GET /api/team/invites` returns pending invites from the signed cookie
