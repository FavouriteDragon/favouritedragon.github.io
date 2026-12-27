import * as THREE from "three";
import {autoResize, setupCamera, setupControls} from "./lib/camera.js";
import {setupRenderer} from "./lib/renderer.js";
import {basicUVVertex} from "./shaders/vertex.js";
import {basicUVColour} from "./shaders/fragment.js";

const canvas = document.querySelector("#viewport");

const renderer = setupRenderer(canvas);
const scene = new THREE.Scene();
const camera = setupCamera();
const controls = setupControls(camera, renderer);

autoResize(camera, renderer, render);
renderTick();


const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.ShaderMaterial({
    vertexShader: basicUVVertex,
    fragmentShader: basicUVColour
});

const cube = new THREE.Mesh(geometry, material);
scene.add(cube);
render();


export function render() {
    renderer.render(scene, camera);
}

function renderTick() {
    controls.addEventListener("change", () => {
        render();
    });
}