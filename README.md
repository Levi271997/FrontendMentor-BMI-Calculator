# Frontend Mentor - Body Mass Index Calculator solution

This is a solution to the [Body Mass Index Calculator challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/body-mass-index-calculator-brrBkfSz1T).

![Desktop view of the BMI calculator showing a result of 23.4](./screenshot.jpg)

- Live site: [levi271997.github.io/FrontendMentor-BMI-Calculator](https://levi271997.github.io/FrontendMentor-BMI-Calculator/)
- Code: [github.com/Levi271997/FrontendMentor-BMI-Calculator](https://github.com/Levi271997/FrontendMentor-BMI-Calculator)

## The challenge

Users should be able to:

- Select whether they want to use metric or imperial units
- Enter their height and weight
- See their BMI result, with their weight classification and healthy weight range
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

## Built with

- Semantic HTML5 markup
- CSS custom properties, Flexbox and CSS Grid
- Mobile-first workflow
- Vanilla JavaScript, with no frameworks or build step

## Running it locally

Download or clone the repository and open `index.html` in a browser. There is nothing to install.

## How it works

- **One calculation for both unit systems.** Imperial values are converted to centimetres and kilograms first, so the BMI formula exists only once.
- **The label always matches the score.** The BMI is rounded to one decimal before it is classified, so a score shown as 25.0 is never called a healthy weight.
- **Unrealistic values are caught.** A height of 18 cm, for example, shows a message instead of a meaningless score. The message waits until you leave the field, so it doesn't appear while you type.
- **Results are announced to screen readers** through an `aria-live` region.

One CSS detail: the blue result panel has small corners on the left and a full half circle on the right. A single `border-radius` can't draw that, because when the corners on one side don't fit, the browser shrinks all four. The panel is drawn as two halves instead:

```css
.result::before {
  left: 0;
  right: 50%;
  border-radius: 1rem 0 0 1rem;
}

.result::after {
  left: calc(50% - 1px);
  right: 0;
  border-radius: 0 999px 999px 0;
}
```

## AI collaboration

This project was built with [Claude Code](https://claude.com/claude-code). Claude wrote the HTML, CSS, JavaScript and this README from the challenge's design file, and tested the page in a browser at phone, tablet and desktop sizes.

## Author

- GitHub - [@Levi271997](https://github.com/Levi271997)

## Credits

Challenge, design and images by [Frontend Mentor](https://www.frontendmentor.io). The [Inter](https://fonts.google.com/specimen/Inter) font is used under the [SIL Open Font License](./assets/fonts/OFL.txt).
