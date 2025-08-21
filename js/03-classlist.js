const listEl = document.querySelector(`.site-nav__link[href="/contacts"]`);
console.log(listEl);

listEl.classList.add("site-nav__link--current");
listEl.classList.remove("site-nav__link--current");
listEl.classList.toggle("site-nav__link--current");
listEl.classList.replace("site-nav__link--current", "blue");
console.log(listEl.classList.contains("site-nav__link--current"));
