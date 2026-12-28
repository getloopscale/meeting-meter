# meeting-meter
Meeting Meter: see what a meeting costs while it runs. Built by LoopFactory.

## Local development

Use Node.js 22.12 or later in the Node 22 series and npm. From the repository root, run `npm ci` to install the locked dependencies.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite. Open the printed local URL in your browser. |
| `npm test` | Run the unit tests with Node’s built-in runner. This works before `npm ci`. |
| `npm run build` | Type-check the project and build the static site in `dist/`. |
| `npm run preview` | Serve the production build locally for inspection. |

Any static web server can serve the contents of `dist/`. The application runs entirely in the browser.

### Browser checks

After `npm ci`, check the page with `npm run dev`. Repeat after `npm run build` using `npm run preview` to check the files in `dist/`.

1. Use Tab to reach the language selector, theme button, timer controls, participant count, hourly rate and copy button. Check that focus stays visible. Use arrow keys to change language and Space or Enter to switch themes, start, pause, reset and copy the link.
2. At 320 CSS pixels wide, try both languages and themes. Check the running cost and clock, then pause and enter invalid values in both fields. All controls and errors should fit without horizontal scrolling.
3. If the browser prompts for clipboard access, change the language before completing the copy. A delayed response should leave the new language in place. When copying twice, only the latest request should update the label.

## Measuring a meeting

Enter a positive whole participant count and a nonnegative average hourly rate per person. The rate field accepts a decimal point or comma. Both values are limited to 9,007,199,254,740,991. Invalid edits disable Start and leave the last valid value in the calculation and link.

Start begins or resumes timing. Pause freezes the clock and cost. The meter calculates `participants × hourly rate × elapsed seconds / 3600` from timestamps and rounds only for display. Four people at 60 per hour cost 120 after 30 minutes.

Participant count and rate are locked while running. Pause to edit them. Each valid change recalculates the cost for the entire elapsed meeting. Reset stops the timer and clears elapsed time and cost while keeping the settings.

## Sharing settings

Choose **Copy settings link** or copy the address bar. The URL updates as settings change. For example, `?participants=6&rate=75.50&lang=pt-BR&theme=dark` opens a dark Brazilian Portuguese meter for six people at R$ 75,50 per person per hour.

| Parameter | Accepted values | Default |
| --- | --- | --- |
| `participants` | Positive whole number | `4` |
| `rate` | Nonnegative number with a decimal point if needed | `60` |
| `lang` | `en` (English, USD) or `pt-BR` (Brazilian Portuguese, BRL) | `en` |
| `theme` | `light` or `dark` | `light` |

Each missing or invalid parameter falls back independently. Opening or reloading a link always starts stopped at zero. Elapsed time and running state stay out of the URL. Changing language switches currency formatting and keeps the numeric rate unchanged. No exchange conversion is applied.
