const hero = document.querySelector(".study-hero");

const heroImage = hero.querySelector("img");
const heroCaption = hero.querySelector("figcaption");

import { stages } from "./surface-stages.js";

let currentStage = null;

function setStage(stage) {
    currentStage = stage;

    const source = `../../assets/projects/procedural-meshes/${stage.id}.svg`;

    heroImage.src = source;
    heroImage.alt = stage.alt;
    heroCaption.textContent = stage.caption;
    updateButtons();
}

function updateButtons() {
    for (const btn of controls.children) {
        const active = btn.id === `${currentStage?.id}-button`;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", String(active));
    }
}

const controls = document.querySelector("#stage-controls");

for (const stage of stages) {

    const button = document.createElement("button");
    button.id = `${stage.id}-button`;
    button.textContent = stage.label;
    button.type = "button";

    button.addEventListener("click", () => {
        setStage(stage);

    });
    controls.appendChild(button);
}

setStage(stages[0]);
