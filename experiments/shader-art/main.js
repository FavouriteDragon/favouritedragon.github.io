import * as THREE from "three";
import {autoResize, setupCamera, setupControls} from "./lib/camera.js";
import {setupRenderer} from "./lib/renderer.js";
import {loadShaders} from "./lib/shader.js";

const [basicUVColour, basicUVVertex] = await loadShaders("basicUV");

const canvas = document.querySelector("#viewport");

const renderer = setupRenderer(canvas);
const scene = new THREE.Scene();
const camera = setupCamera();
const controls = setupControls(camera, renderer);

console.log(THREE.ShaderChunk);
console.log(THREE.ShaderChunk.colorspace_fragment);
console.log(THREE.ShaderChunk.common);

autoResize(camera, renderer, render);
controls.addEventListener("change", render);


const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.ShaderMaterial({
    fragmentShader: basicUVColour,
    vertexShader: basicUVVertex
});

const cube = new THREE.Mesh(geometry, material);
scene.add(cube);
render();


function render() {
    renderer.render(scene, camera);
}