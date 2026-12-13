# Shaun Sevilla — Personal Website

A static personal portfolio hosted with GitHub Pages. The site presents Shaun's
software-development work, financial-advisory practice, fitness interests,
education, leadership experience, and contact information.

## Pages

- `index.html` — homepage and overview
- `Pages/software-development.html` — capabilities, the ProsperityPath build, and live GitHub preview
- `Pages/financial-advisory.html` — the free calculators, client services, and how to reach Shaun
- `Pages/sg-money-guide.html` — Singapore money fundamentals and official resources
- `Pages/fitness-sports.html` — training and sports background
- `Pages/contact.html` — WhatsApp, phone, email and social links
- `Pages/money-quiz.html` — the Money Persona Quiz

## Shared files

- `css/style.css` — site-wide theme, layout, components, and responsive styles
- `js/layout.js` — shared navigation and footer
- `js/tools.js` — Tax Relief, What Can I Afford? and Insurance calculators
- `js/money-quiz.js` — the Money Persona Quiz page (`Pages/money-quiz.html`)
- `js/shared/` — maths shared word for word with the Telegram bot (`Prosperity_Bot/src/shared/`); change both copies together
- `js/main.js` — mobile navigation behavior
- `js/software-github.js` — GitHub profile and repository preview
- `js/calculator-ux.js` — calculator deep links (`#tax`, `#afford`, `#hdb`, `#cpf`, `#vehicle`, `#insurance`, `#compound`), remembered inputs, and the "Ask Shaun on WhatsApp" hand-off, which carries the result into the message
- `supabase/migrations/` — history of the old Supabase setup; `006_remove_booking_system.sql` removed the booking system (Dec 2026). The site no longer talks to Supabase.
- `tools/` — `icons.py` rebuilds the self-hosted icon subset after you add an `fa-*` icon

## Running locally

Serve the repository through a local HTTP server so browser requests behave like
they do on GitHub Pages:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## External services

Fonts and icons are self-hosted in `assets/vendor/`. The only outside call is
GitHub, for live profile data. The GitHub section shows an error message if the service is
unavailable.


## Contact

There is no booking system. Every "contact" button opens WhatsApp (+65 9389 0200), a call, or Shaun's socials. The number lives in one place: `SHAUN_CONTACT` at the top of `js/layout.js`.
