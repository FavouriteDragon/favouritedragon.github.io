import * as THREE from "three";
import {setupCamera, setupControls} from "./lib/camera.js";
import {setupRenderer} from "./lib/renderer.js";
import {basicOutline} from "./shaders/vertex.js";
import {basicUVColour} from "./shaders/fragment.js";

const canvas = document.querySelector("#viewport");

const renderer = setupRenderer(canvas);
const scene = new THREE.Scene();
const camera = setupCamera();
const controls = setupControls(camera, renderer, scene);

controls.addEventListener("change", () => {
    renderer.render(scene, camera);
});

const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.ShaderMaterial({
    vertexShader: basicOutline,
    fragmentShader: basicUVColour
});

const cube = new THREE.Mesh(geometry, material);
scene.add(cube);
// plane.scale.x = 2;
renderer.render(scene, camera);