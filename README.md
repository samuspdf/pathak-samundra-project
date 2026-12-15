# Trail to Annapurna Base Camp

**Theme:** Travel, a guide to the Annapurna Base Camp trek in Nepal, plus a trek budget calculator.

**Live site:** https://USERNAME.github.io/pathak-samundra-project/ *(replace USERNAME after publishing with GitHub Pages)*

**How to use the tool:** On the Budget calculator page, enter the number of days on the trail, your spending per day and your total budget, pick US dollars or Nepali rupees, and press **Calculate**. You'll see the cost of each day and whether the trek is over or under budget.

## Requirement checklist

### HTML

| ID | Where it is met |
|----|-----------------|
| H1 | `index.html` and `tool.html` lines 1–8: doctype, `lang="en"`, `<meta charset="utf-8">`, a unique `<title>` and a linked stylesheet. `<header>` (index line 10, tool line 11), `<nav>` (12 / 13), `<main>` (20 / 21) and `<footer>` (129 / 75) |
| H2 | One `<h1>` per page (index line 21, tool line 22), with `<h2>` and `<h3>` below it and no skipped levels. `<strong>` (index 25, tool 66), `<em>` (tool 27). Lists: `<ol>` (index 53) and `<ul>` (index 94, 122) |
| H3 | `<abbr>` (index 24, 58, 95), `<time>` (index 44), `<blockquote>` (index 109) and `<code>` (tool 71) |
| H4 | Nav links between pages (index 14–15, tool 15–16), plus in-text links (index 103, tool 70). External links: index 123–124, tool 69 and the photo source links under each image |
| H5 | Three images with descriptive alt text (index 31, 73, 85), each with a source credit. The Machapuchare photo is in a `<figure>` with a `<figcaption>` (index 30–39) |
| H6 | **Not met.** The site has no `<audio>` or `<video>` element |
| H7 | `tool.html` has `<label for>` and `<input type="number">` pairs for `numDays` (34–35), `dailySpending` (39–40) and `totalBudget` (44–45), a `<label for>` with `<select id="currency">` (49–50) and a Calculate `<button>` (56). There is no `<form>` element |
| H8 | Both pages pass the W3C HTML validator with 0 errors (see `screenshots/`) |

### CSS

| ID | Where it is met |
|----|-----------------|
| C1 | All styles are in `css/styles.css`. Neither page has a `style` attribute |
| C2 | Type selectors (`body`, `h1`, `img`, lines 7–59), class selectors (`.site-header`, line 61), child combinator (`.main-nav li > a`, line 87), descendant combinator (`.day-plan li`, line 122), and the pseudo-classes `:hover` and `:focus` (lines 48–49, 100–101, 207–208, 230–231) |
| C3 | `box-sizing: border-box` reset (lines 1–5). `margin` and `padding` are used throughout, for example `main` (lines 112–116) |
| C4 | `background-color` on `body` (line 13) and other elements. `border-radius` on images, the nav buttons, the calculator box and the Calculate button (for example, line 58) |
| C5 | Font sizes in `rem`/`em` (for example, line 10). `main` has `max-width: 60rem` (line 113) and `img` has `max-width: 100%` (line 56) |
| C6 | Flexbox stacks the header (line 62) and lays out the nav buttons in a row (line 79). The text is dark on a light background |
| C7 | `styles.css` passes the W3C CSS validator with 0 errors (see `screenshots/`) |

### JavaScript

| ID | Where it is met |
|----|-----------------|
| J1 | `const` is used everywhere except `let hasError` (line 34), `let runningTotal` (line 62) and the loop counter `let day` (line 63). There is no `var`, and names are camelCase |
| J2 | Each `.value` is converted with `Number()` (lines 12, 36, 56–57). The calculation uses `*` and `-` (lines 59–60) and `+` (line 64) |
| J3 | `if / else` rejects empty, NaN and negative values (line 13), and days that aren't whole numbers from 1 to 60 (line 37), then shows the message on the page (lines 52–54). More conditions change the result: over or under budget (line 76), the currency choice from the `<select>` (line 4) and over-budget days in the list (line 69) |
| J4 | A `for` loop builds one `<li>` for each day (lines 63–74) |
| J5 | Three functions: `formatMoney`, `isBadNumber` and `calculate`. `formatMoney(amount, currency)` and `isBadNumber(text)` take parameters and return a value |

### DOM scripting

| ID | Where it is met |
|----|-----------------|
| D1 | `calculateButton.addEventListener("click", calculate)` (line 86). The handler reads the fields with `getElementById()` (lines 21–26) |
| D2 | `document.createElement("li")` (line 66), `textContent` (line 67) and `appendChild()` (line 73) |
| D3 | Errors appear in the `#message` paragraph, never in `alert()`. `classList.add("invalid")` highlights a bad field (lines 38, 43, 48). `classList` also colors the message (line 54) and over-budget days (line 70) |
| D4 | The console shows no errors during normal use (tested with valid, empty, negative and decimal values) |

## Credits

Photos (resized to 1280 px wide; the original files were not changed):

- **Machapuchare** (`images/machapuchare.jpg`): "Machapuchare Himal-3797" by Bijay Chaurasia, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Machapuchare_Himal-3797.jpg)
- **View from Chhomrong** (`images/chhomrong-view.jpg`): "ABC - View north from Chhomrong on the Annapurna Base Camp trek, Nepal, 2016" by Josep M. Gracia, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:ABC_-_View_north_from_Chhomrong_on_the_Annapurna_Base_Camp_trek,_Nepal,_2016.jpg)
- **Painted trail marker** (`images/abc-sign.jpg`): "Annapurna Base Camp sign" by Dronych, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Annapurna_Base_Camp_sign.jpg)

Text:

- Blockquote from the [Wikipedia article on the Annapurna Sanctuary](https://en.wikipedia.org/wiki/Annapurna_Sanctuary) (CC BY-SA 4.0)

Code:

- *(List any code, tutorials or AI tools you used here, following the course syllabus.)*

## Reflection

*(Write 3–4 sentences in your own words: the hardest problem and how you solved it, and which MDN test helped most.)*
