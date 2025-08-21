const titleEl = document.createElement("h1");
titleEl.classList.add("title-hero");
titleEl.textContent = "Hero title";
document.body.prepend(titleEl);
console.log(titleEl);

const imgEl = document.createElement("img");
imgEl.src = "/img/studio-space-mob-2x.webp";
imgEl.alt = "hero img";
imgEl.width = 220;

const heroEl = document.querySelector(".hero");
heroEl.append(titleEl, imgEl);

const nawItem = document.createElement("li");
nawItem.classList.add = "site-nav__item";

const nawLink = document.createElement("a");
nawLink.classList.add = "site-nav__link";
nawLink.textContent = "Profile";
nawItem.append(nawLink);

const nawList = document.querySelector(".site__nav");
nawList.append(nawItem);
