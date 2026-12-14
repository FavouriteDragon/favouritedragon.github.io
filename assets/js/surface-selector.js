const hero = document.querySelector(".study-hero");

const heroImage = hero.querySelector("img");
const heroCaption = hero.querySelector("figcaption");

const stages = [
    {
        id: "samples",
        label: "Surface Samples",
        alt: "Samples",
        caption: "Samples Graphic"
    },
    {
        id: "crossings",
        label: "Edge Crossings",
        alt: "Crossings",
        caption: "Crossings Graphic"
    },  
    {
        id: "wire",
        label: "Wire Mesh",
        alt: "Wire",
        caption: "Triangle Mesh Graphic"
    },
    {
        id: "normals",
        label: "Surface Normals",
        alt: "Normals",
        caption: "Normals Graphic"
    }
];


function setStage(stage) {
    const source = `../../assets/projects/procedural-meshes/${stage.id}.svg`;
    heroImage.src = source;
    heroImage.alt = stage.alt;
    heroCaption.textContent = stage.caption;
}


const controls = document.querySelector("#stage-controls");
for (const stage of stages) {
    const selector = `#${stage.id}-button`;
    const button = document.createElement("button");
    button.id = selector;
    button.textContent = stage.label;
    button.type = "button";

    console.log(`Registering ${stage.id}`);
    button.addEventListener("click", () => {
        setStage(stage);
    });
    controls.appendChild(button);
}
console.log("Registered all buttons");

