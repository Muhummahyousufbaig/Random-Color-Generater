let showText = document.querySelector(".color-code");
let color = document.querySelector(".color");

function colorGenerater() {
  let red = Math.ceil(Math.random() * 255);
  let green = Math.ceil(Math.random() * 255);
  let blue = Math.ceil(Math.random() * 255);
  let rgb = `rgb(${red}, ${green}, ${blue})`;

  showText.innerText = rgb;

  color.style.backgroundColor = rgb;
}
