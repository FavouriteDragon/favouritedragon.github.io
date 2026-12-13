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

const crossingsButton = document.querySelector("#crossings-button");
crossingsButton.addEventListener("click", () => {
setStage("../../assets/projects/procedural-meshes/crossings.svg", "Crossings", "Crossings Graphic");
})

const wireButton = document.querySelector("#wire-button");
wireButton.addEventListener("click", () => {
    setStage("../../assets/projects/procedural-meshes/wire.svg", "Wire", "Triangle Mesh Graphic");
})
const samplesButton = document.querySelector("#samples-button");
samplesButton.addEventListener("click", () => {
    setStage("../../assets/projects/procedural-meshes/samples.svg", "Samples", "Samples Graphic");
})
const normalsButton = document.querySelector("#normals-button");
normalsButton.addEventListener("click", () => {
    setStage("../../assets/projects/procedural-meshes/normals.svg", "Normals", "Normals Graphic");
})
