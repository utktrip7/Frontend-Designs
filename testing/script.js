let boxes = document.getElementsByClassName("box");

console.log(boxes);

let arr = Array.from(boxes);

let i = 0;

for (i = 0; i < arr.length; i++) {
  let a = Math.floor(Math.random() * 256);
  let b = Math.floor(Math.random() * 256);
  let c = Math.floor(Math.random() * 256);
  let color = "rgb(" + a + "," + b + "," + c + ")";
  document.getElementsByClassName("box")[i].style.backgroundColor = color;
}
