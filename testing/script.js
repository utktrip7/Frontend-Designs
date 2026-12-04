let element = document.querySelector("body");
let button = document.querySelector("button");

// console.log(bgColor);

button.addEventListener("click", () => {
  let bgColor = window.getComputedStyle(element).backgroundColor;
  if (bgColor === "rgb(255, 255, 255)") {
    element.style.backgroundColor = "rgb(0, 0, 0)";
    button.innerText = "Light Mode";
  } else {
    element.style.backgroundColor = "rgb(255, 255, 255)";
    button.innerText = "Dark Mode";
  }
});
