# Hastrekha हस्तरेखा

**You can change your own fate. The lines are only the beginning.**

Hastrekha is a palm reading and palmistry learning app in English and Hindi, built with Claude.

## What it does

- **Reads your palm line by line.** Upload a photo. Claude finds the creases, and the app draws them on your own hand.
- **Tells it like a story.** Ten short chapters to tap through, starting with one slide for each rekha, each with its own animated hand character.
- **Opens and closes with hope.** A first page that says you can change your own fate, and a last page where you leave one promise. The app reminds you of it when you return.
- **Predicts.** Love, partner, marriage age, children, career and money, as palmistry tradition reads them, with a timeline of the years ahead.
- **Reveals.** Eight sealed secrets to open, a ruling planet with lucky number, colour and day, strength meters lit as diyas, your life as a film title, and one of four houses invented for this app, revealed by breaking a mystery matka.
- **Today and a life plan.** What to do today, habits to change, four steps up and a 21-day practice with diyas to light.
- **Hast Parchi.** The whole reading on one page, laid out like a prescription.
- **Shows its reasons.** Each line has a "Why?" that gives the line, what was seen, the traditional rule and how clearly the line shows in the photo.
- **Two gurus, one palm.** A Samudrik guru and a Western palmist debate the same hand, then list what they agree on, where they differ and a final verdict.
- **Palm Match.** Two people, six areas, a score out of 36 and a card to share. Or three palms: are you more like Mom or Dad? The couple version is for adults only.
- **Teaches.** Six lessons with quizzes, a tappable palm diagram and a teacher to ask.
- **Whose hand is this?** Eight mystery hands of invented characters. Read the lines, then guess the owner.
- **Makes a palm card** to share, without your photo or your real lines.

## How it works

1. The browser shrinks the photo and makes a second copy with a numbered grid.
2. Claude looks at both and returns rough points for each line, plus a reading. It may only use rules from the app's own rulebook (`data.js`).
3. `snap.js` pulls each rough line onto the real crease. It builds a map of how much darker each pixel is than the skin around it, then uses dynamic programming to find the smoothest dark path nearby.
4. The app checks the reply: unknown rules, impossible ages and topics that do not suit the person's age are dropped. Under 18s get no romance or marriage topics.
5. You can move a line by hand and mark whether it was drawn in the right place. The app keeps that count on your device.

## Files

| File | What is in it |
|---|---|
| `index.html` | The page |
| `style.css` | The look |
| `data.js` | Rulebook, lessons, quizzes and sample reading, in both languages |
| `snap.js` | Finds the real crease under a rough line |
| `toons.js` | The animated hand character, drawn in code |
| `app.js` | Everything else, including the instructions given to Claude |

## Running it

Open `index.html` in a browser for the sample reading, lessons and practice. Live palm reading, the debate and questions work when the app is opened as a Claude artifact by a signed-in user, and they use that person's own Claude usage.

## Good to know

- Palmistry is a tradition, not a science. The app is for learning, fun and self-reflection.
- It is told not to predict death, illness, pregnancy, divorce or disaster, and not to sell remedies.
- The rulebook is our own wording of commonly taught palmistry, not quotations from a particular text.
- The ruling planet comes from the birth date (mulank), so it never changes.
- The photo and the person's age are sent to Claude. The app does not save the photo. The reading is kept in the browser, so the same photo gives the same reading.
