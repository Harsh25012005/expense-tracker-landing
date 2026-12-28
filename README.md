# Expense Tracker landing page

Angular build of the Figma page "10 Landing page" (Expense Tracker file).

## Run it

    npm start        opens on http://localhost:4200
    npm test         runs the tests
    npm run build    makes plain HTML, CSS and JS in dist/expense-tracker-landing/browser

The build is static: any host can serve the `browser` folder.

## Where things are

- `src/styles/tokens.css`: every colour, font, radius and space from the design
- `src/app/home`: one file for each part of the page, in page order in `home.ts`
- `src/app/shared`: rulers, gauges, icons, the logo, the dusk sky, numbers that count up
- `src/app/core/links.ts`: menu links and the prototype address
- `src/app/pages`: the full screen prototype (`/app`) and the "not found" page

All amounts are examples from the design.
