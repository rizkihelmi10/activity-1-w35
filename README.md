# Activity 01 — The Cat API Explorer

> **🛠️ Stack for this lesson** — Vanilla JS / browser fetch / public APIs.
> 📥 Template: [/learn/w35/template/activity-01-cat-api](/learn/w35/template/activity-01-cat-api)

A browser app with `index.html`, `script.js`, and the DOM/UI pieces wired up. The Cat API is free, public, and needs no key — you'll write the five `fetch` calls that pull data into the page.

**Time:** ~90 minutes · **Concept:** Concept 01 — APIs as a data source

---

## What You'll Build

Five `fetch` calls that turn a static page into a working API explorer:

| # | TODO | Endpoint |
|---|------|----------|
| 1 | `getRandomCat()` — show one random cat image | `/images/search` |
| 2 | `getAllBreeds()` — list every breed in the catalog | `/breeds` |
| 3 | `searchBreed()` — find a breed by name and show its image | `/breeds` + `/images/search?breed_ids=` |
| 4 | `getRandomBreed()` — pick a random breed and chain to its image | `/breeds` + `/images/search?breed_ids=` |
| 5 | `showRawJson()` — render the raw response as JSON | `/images/search` |

Helper functions (`displayCatImage`, `displayBreedList`, `displayJsonData`, loading/error UI) are already implemented. You're writing the network layer, not the rendering layer.

## Run It

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`. Opening `index.html` directly via `file://` will hit CORS — use the local server.

## Verify

Your activity is done when:

- [ ] **Random Cat** displays a cat image and the loading spinner shows briefly during the fetch.
- [ ] **List All Breeds** renders 60+ breed cards with at least name and origin.
- [ ] **Search Breed** with input "siamese" returns a Siamese image; an unknown breed shows a friendly error.
- [ ] **Random Breed** shows a different breed each click, with the breed's image (not a generic random cat).
- [ ] **Show Raw JSON** displays a formatted JSON object in a `<pre>` block.
- [ ] All five buttons keep working with DevTools → Network tab open (you can see the requests fire).

## Stretch

Pick one and write a short note in your reflection about what you tried:
- Cache the `/breeds` response in `localStorage` so subsequent calls skip the network.
- Add a search-history list that persists across reloads (use `localStorage`).
- Add a second random-cat button that prefetches the next image while showing the current one.

## 🪞 Reflect on Your Work

Answer in 2-3 sentences each, in this README under your TODO commits. Your tutor reads these as part of grading.

1. **What did you learn that you didn't know before?** Name the most surprising thing — a bug you hit, a quirk of the JSON shape, a way `await` behaves you didn't expect.
2. **How did you collaborate with AI?** If you used Claude / ChatGPT / Cursor / Copilot, what part of the work did *you* contribute — the prompt, the verification, the design decision, the bug-fix? If you didn't use AI, what was the hardest thing to figure out alone?
3. **How do you know your code works?** Describe one specific thing you did to confirm — a Network tab inspection, a console log you read, an error you forced and recovered from.

> AI is a great collaborator. Owning your thinking, verifying the output, and explaining your design choices is what *learning* looks like in this course.

## Submit

When the Verify checklist is green, head to **[/learn/w35/certification](/learn/w35/certification)** and submit your activity link with 1–2 screenshots showing each button working.

<!-- claude-template-fix: readme-v3 -->
