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

let currentStage = null;

function setStage(stage) {
    currentStage = stage;

    const source = `../../assets/projects/procedural-meshes/${stage.id}.svg`;

    heroImage.src = source;
    heroImage.alt = stage.alt;
    heroCaption.textContent = stage.caption;
}


const controls = document.querySelector("#stage-controls");

for (const stage of stages) {

    const button = document.createElement("button");
    button.id = `${stage.id}-button`;
    button.textContent = stage.label;
    button.type = "button";

    button.addEventListener("click", () => {
        setStage(stage);

        for (const btn of controls.querySelectorAll("button")) {
            const active = btn.id === `${currentStage?.id}-button`;
            btn.classList.toggle("active", active);
            btn.setAttribute("aria-pressed", String(active));
        }
    });
    controls.appendChild(button);
}

