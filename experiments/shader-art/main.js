import * as THREE from "three";
import {autoResize, setupCamera, setupControls} from "./lib/camera.js";
import {setupRenderer} from "./lib/renderer.js";
import {loadShaders} from "./lib/shader.js";
import {createSurface} from "./lib/geometry.js";

const [basicUVColour, basicUVVertex] = await loadShaders("basicUV");

const canvas = document.querySelector("#viewport");

const renderer = setupRenderer(canvas);
const scene = new THREE.Scene();
const camera = setupCamera();
const controls = setupControls(camera, renderer);

autoResize(camera, renderer, render);
controls.addEventListener("change", render);


const petal = {
    xVertex: (u, v) => (u - 0.5) * Math.sin(v * Math.PI),
    zVertex: (u, v) => {
        const falloff = Math.sin(v * Math.PI);
        const longitudinalCurve = 0.25;

        const x = u * 2 - 1;
        const transverseCurve = x * x * 0.25;

        return (longitudinalCurve + transverseCurve) * falloff;
    }
};

const geometry = createSurface(16, 32, petal);
const material = new THREE.ShaderMaterial({
    fragmentShader: basicUVColour,
    vertexShader: basicUVVertex,
    wireframe: true,
});

const plane = new THREE.Mesh(geometry, material);
scene.add(plane);
render();


function render() {
    renderer.render(scene, camera);
}