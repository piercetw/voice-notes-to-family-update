# Voice notes → weekly family update

An elder's daily voice notes → weekly family update.

## Live demo

https://cursor.com/canvas/store-d999646b-dd9e-4c70-b0e0-003ceb40ba4a/2012178f-e251-48d4-acd4-56902913fe42

This is the Grok Bot canvas used for the 2026-12-02 NUSA hackathon walkthrough. Sample data only — not a real product, booking, medical record, or invoice.

The original canvas source is saved in [`demo/canvas-source.jsx`](demo/canvas-source.jsx) for reference. It is not launched by `npm start`.

## How to run the demo

### Option A — open the live canvas

Open the live demo link above in a browser.

### Option B — run this app locally

```bash
npm install
npm start
```

Then open [http://localhost:3000](http://localhost:3000).

You should see the bundled sample input on the left. Click **Transform** to call `POST /api/transform`. The placeholder model in `ai.js` returns deterministic mock output (an expense report, itinerary, storybook, family update, or slide deck, depending on the repo). No API key is required.

To use a different port:

```bash
PORT=3001 npm start
```



## How the placeholder AI works

`ai.js` always returns deterministic mock output unless you wire a real model.

1. Leave `AI_API_KEY` unset (the default) to keep the mock path.
2. To swap in a real model, copy `.env.example` to `.env`, set `AI_API_KEY`, and implement the marked section in `callRealModel()` inside `ai.js`.
3. The mock path never calls an external provider, even if a key is present but `callRealModel()` is still a stub.

## Part of the NUSA hackathon demo set

This repository is one of five NUSA hackathon demos:

1. `receipt-to-expense-report` — receipt photos → monthly expense report
2. `booking-email-to-itinerary` — forwarded booking emails → trip itinerary
3. `drawing-to-storybook` — a kid's drawing → printable storybook
4. `voice-notes-to-family-update` — an elder's daily voice notes → weekly family update
5. `voice-pitch-to-deck` — a three-minute voice pitch → finished deck

## License

MIT
