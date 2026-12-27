# Phanera Consumer Health Pitch Challenge 2027

Next.js site. Applications are sent by email through Resend from a Server Action.

## Run it

    npm install
    cp .env.example .env.local   # then fill it in
    npm run dev

## Where to edit

| To change | Edit |
|---|---|
| Wording, dates, problem areas, criteria, FAQs, rules, privacy notice | `lib/content.ts` |
| Form questions and upload limit | `lib/fields.ts` |
| Colours and layout | `app/globals.css` |
| Share image | `public/share-image.png` |
| Logo / browser icon | `components/Mark.tsx`, `app/icon.svg` |

The share image has the title and dates drawn into it, so replace it if those change.

## Deploy

Any host that runs Next.js (`npm run build`, `npm start`; Node 20.9 or later).

1. Verify the sending domain in Resend.
2. Set the variables listed in `.env.example` on the host.
3. To test before opening day, set `ACCEPT_OUTSIDE_DATES=true`, open the site with `?test=1`,
   send an application with a PDF, and check it arrives. Then set it back to `false`.

The inbox is the only record of applications. There is no database.
"# phanera-pitch" 
