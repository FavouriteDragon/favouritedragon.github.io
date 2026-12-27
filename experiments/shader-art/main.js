import * as THREE from "three";
import {autoResize, setupCamera, setupControls} from "./lib/camera.js";
import {setupRenderer} from "./lib/renderer.js";

const loader = new THREE.FileLoader();


const shaders = await loadShaders();
const [basicUVVertex, basicUVColour] = shaders;

const canvas = document.querySelector("#viewport");

const renderer = setupRenderer(canvas);
const scene = new THREE.Scene();
const camera = setupCamera();
const controls = setupControls(camera, renderer);

autoResize(camera, renderer, render);
controls.addEventListener("change", render);


const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.ShaderMaterial({
    vertexShader: basicUVVertex,
    fragmentShader: basicUVColour
});

const cube = new THREE.Mesh(geometry, material);
scene.add(cube);
render();


function render() {
    renderer.render(scene, camera);
}

function loadShaders() {
    loader.setPath("./shaders/");
    return Promise.all([
        loader.loadAsync("vertex/basicUV.vsh"),
        loader.loadAsync("fragment/basicUV.fsh")
    ])
}