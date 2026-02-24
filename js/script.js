let colorScaleObj = {
  red: 255,
  green: 255,
  blue: 255,
};

document
  .querySelectorAll("input[type='number']")
  .forEach((input) => {
    input.onchange = (e) => {
      colorScaleObj[e.target.name] = e.target.value;
      renderBackgroundColor(colorScaleObj);
    };
  });

function renderBackgroundColor(colorScale) {
  document.querySelector(
    ".app"
  ).style.background = `linear-gradient(black,rgb(${colorScale.red},${colorScale.green},${colorScale.blue}))`;
}
