const container = document.querySelector(".container");
const button = document.createElement("button");
button.textContent = "Squares";
document.body.append(button);

let n = 16;
button.addEventListener("click", function () {
  n = prompt("Enter number of squares : ");
});
console.log(n);
for (let i = 1; i <= n; i++) {
  for (let j = 1; j <= n; j++) {
    const div = document.createElement("div");
    div.addEventListener("mouseenter", (e) => {
      e.target.style.background = "black";
    });
    container.appendChild(div);
  }
}
