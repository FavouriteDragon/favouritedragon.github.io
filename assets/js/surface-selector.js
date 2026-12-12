
const hero = document.querySelector(".study-hero");

const heroImage = hero.querySelector("img");// Your code
const heroCaption = hero.querySelector("figcaption");// Your code

function setStage(source, alt, caption) {
    heroImage.src = source;
    heroImage.alt = alt;
    heroCaption.textContent = caption;
}

console.log(heroImage);
console.log(heroImage.src);
console.log(heroCaption);

setStage("../../assets/projects/procedural-meshes/crossings.svg", "Crossings", "Crossings Graphic");
