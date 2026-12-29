<img src="og.png" alt="Juratlas. The map for legal problems." width="100%">

# Juratlas

**Free, plain-language maps for 12 common legal problems.** Try it at **[juratlas.com](https://juratlas.com)**.

Legal problems rarely start with a lawyer. They start with a piece of paper. Juratlas shows what the paper is, how long you have and what to do first.

<img src="screens.png" alt="Four Juratlas screens: writing what happened, the eviction map, reading a court paper from a photo, and practicing for court." width="100%">

## What it does

| | |
|---|---|
| **Maps** | The route of a legal problem, one step at a time, with the time, the cost and the official source |
| **[Read my paper](https://juratlas.com/read-my-paper)** | Take a photo of a court paper and see what it is and how long you have |
| **[Counter card](https://juratlas.com/counter-card)** | A card in English to show the court clerk when English is not your language |
| **[Practice court](https://juratlas.com/practice-court)** | An AI judge asks, you answer in your own language. For eviction trials in California |
| **[Line of Defense](https://juratlas.com/line-of-defense)** | For lawyers: see where the other side would attack a draft brief |
| **[Rulings](https://juratlas.com/search-rulings)** | Search public court archives in several countries |

The 12 problems: security deposits, money owed, eviction, debt lawsuits, personal injury, unpaid wages, divorce, restraining orders, arrest, workplace discrimination, immigration court and Social Security denials.

Languages: English, Spanish, Persian and French. The translations were made with AI and have not been fully checked. The English version is the one that counts.

## How it is built

- **Plain HTML, CSS and JavaScript.** No framework. Hosted on GitHub Pages.
- **On-device reading.** Photos and PDFs are read in the browser with [Tesseract.js](https://github.com/naptha/tesseract.js) and [PDF.js](https://github.com/mozilla/pdf.js). The image is never uploaded.
- **Dates are counted by code, not by the AI.** A second check stops any number that is not in the maps or in the person's own words.
- **The guide** runs on a Cloudflare Worker with an AI model. Questions are not saved.
- **Works offline** for pages you have already opened.
- **3D court map** with [three.js](https://github.com/mrdoob/three.js).

## Privacy

No accounts, no advertising, no tracking cookies. The steps you tick and the dates you enter stay on your own device. Details are in [Privacy and terms](https://juratlas.com/privacy).

## Status

Juratlas is new. It covers California and US federal problems. Lawyer review is in progress and not finished yet. It gives legal information, not legal advice.

Found a mistake? Please [open an issue](https://github.com/vahidabrari/juratlas/issues) or write to hello@juratlas.com. Please leave out names and case details.

## License

© 2026 Vahid Abrari. The code is public so that people can read and check it. Please ask before you reuse it. Third-party libraries keep their own licenses.
