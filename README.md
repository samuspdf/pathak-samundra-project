# Trail to Annapurna Base Camp

**Theme:** Travel, a guide to the Annapurna Base Camp trek in Nepal, plus a trek budget calculator.

**Live site:** https://samuspdf.github.io/pathak-samundra-project/

**How to use the tool:** On the Budget calculator page, enter the number of days on the trail, your spending per day and your total budget, pick US dollars or Nepali rupees, and press **Calculate**. You'll see the cost of each day and whether the trek is over or under budget.

## Requirement checklist

### HTML

- **H1:** Both pages start with the doctype, `lang`, `meta charset`, a title and the stylesheet link (lines 1–8). They use `header`, `nav`, `main` and `footer` (index.html lines 10, 12, 20, 100 and tool.html lines 11, 13, 21, 71).
- **H2:** Each page has one `h1` (index.html line 21, tool.html line 22). I used `strong` (index.html line 25), `em` (tool.html line 27), an `ol` (index.html line 49) and a `ul` (index.html line 86).
- **H3:** Only one so far: `abbr` for MBC (index.html line 54). I still need to add one more, like `time` or `blockquote`.
- **H4:** The nav buttons link the two pages (index.html lines 14–15, tool.html lines 15–16). There's also a link to the calculator (index.html line 95). External links are under each photo (index.html lines 36–37, 68–69, 80–81).
- **H5:** Three photos with alt text (index.html lines 31, 65, 77). The first one is in a `figure` with a `figcaption` (index.html line 30).
- **H6:** Not done yet. I still need to add my video.
- **H7:** tool.html has number inputs with labels for days, spending and budget (lines 34–45), a `select` for currency (lines 49–50) and the Calculate button (line 56). I didn't use a `form`.
- **H8:** Both pages pass the W3C HTML validator. Screenshots are in `screenshots/`.

### CSS

- **C1:** All my styles are in `css/styles.css`. No `style` attributes.
- **C2:** Type selectors like `body` and `img` (lines 7, 54), classes like `.site-header` (line 61), a child combinator `.main-nav li > a` (line 87), a descendant combinator `.day-plan li` (line 122), and `:hover` / `:focus` (lines 48, 100).
- **C3:** `box-sizing: border-box` reset (lines 1–5). Margin and padding are used all over, like on `main` (line 112).
- **C4:** Background color on `body` (line 13) and `border-radius` on images and buttons (line 58).
- **C5:** Font sizes use `rem` (line 10). `main` has `max-width: 60rem` (line 113) and images have `max-width: 100%` (line 56).
- **C6:** The header and nav buttons use flexbox (lines 62, 79). The text is dark on a light background so it's easy to read.
- **C7:** `styles.css` passes the W3C CSS validator. Screenshot is in `screenshots/`.

### JavaScript

- **J1:** I used `const` for most things and `let` only for `errorText`, `runningTotal` and `day` (lines 34, 68, 69). No `var`.
- **J2:** I turn the inputs into numbers with `Number()` (lines 36, 62, 63). The math uses `*` and `-` (lines 65–66).
- **J3:** `if / else` catches empty, negative or wrong input and shows a message (lines 37–60). Fewer than 5 days says "Impossible to do it" (line 40) and more than 15 says it's too much (line 43). Another `if` checks if you're over or under budget (line 82).
- **J4:** A `for` loop makes one list item for each day (line 69).
- **J5:** Three functions: `formatMoney` (line 3), `isBadNumber` (line 11) and `calculate` (line 20). `formatMoney` and `isBadNumber` take parameters and return a value.

### DOM scripting

- **D1:** The button uses `addEventListener` (line 92), and I get the inputs with `getElementById` (lines 21–26).
- **D2:** Each day is made with `createElement` (line 72), filled in with `textContent` (line 73) and added with `appendChild` (line 79).
- **D3:** Errors show up on the page, not in an `alert()`. Bad boxes get the `invalid` class with `classList` (lines 38, 41, 44, 49, 54).
- **D4:** No errors in the console when I use the calculator.

## Credits

Photos (resized to 1280 px wide; the original files were not changed):

- **Machapuchare** (`images/machapuchare.jpg`): "Machapuchare Himal-3797" by Bijay Chaurasia, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Machapuchare_Himal-3797.jpg)
- **View from Chhomrong** (`images/chhomrong-view.jpg`): "ABC - View north from Chhomrong on the Annapurna Base Camp trek, Nepal, 2016" by Josep M. Gracia, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:ABC_-_View_north_from_Chhomrong_on_the_Annapurna_Base_Camp_trek,_Nepal,_2016.jpg)
- **Painted trail marker** (`images/abc-sign.jpg`): "Annapurna Base Camp sign" by Dronych, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Annapurna_Base_Camp_sign.jpg)

## Reflection

The hardest problem was checking the number of days in the calculator. Initially, an empty box with no input was treated as 0 instead of an error, because Number("") returns 0. Also having a huge number of days would fill the page with hundreds of list items. I fixed this by checking whether the box was empty before converting it, then using an if/else if chain to show different messages for fewer than 5 days and more than 15. The MDN Conditionals test helped the most here because practicing else if made it easy to see how to give each kind of input a separate output.

