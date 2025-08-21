const heroImg = document.querySelector(".hero-img");
console.log(heroImg);
heroImg.alt = "bag";
console.log(heroImg.src);

const heroTitel = document.querySelector(".hero-title");
console.log(heroTitel);
heroTitel.textContent = "Labuda";

console.log(heroImg.getAttribute("src"));
heroImg.setAttribute("alt", "huita");
// console.log(heroImg.removeAttribute("alt"));
console.log(heroImg.hasAttribute("alt"));
const actions = document.querySelectorAll(".actions button");
console.log(actions);
console.log(actions[0].dataset.action);
console.log(actions[1].dataset.action);
console.log(actions[2].dataset.action);
actions[0].dataset.btn = "lala";
delete actions[0].dataset.btn;
