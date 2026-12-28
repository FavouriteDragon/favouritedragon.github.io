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
    xVertex: (u, v) => {
        const t = Math.pow(v, 1.75);
        const width = Math.sin(t * Math.PI);
        return (u - 0.5) * width
    },
    yVertex: (u, v) =>  v * 2,
    zVertex: (u, v) => {
        const amplitude = 0.075;
        const frequency = 2;
        const phaseOffset = 1.0;

        const ripple = Math.sin(v * Math.PI * 2 * frequency - u * phaseOffset) * amplitude;

        const falloff = Math.sin(v * Math.PI);
        const longitudinalCurve = 0.25;

        const x = u * 2 - 1;
        const edgeMask = Math.pow(Math.abs(x), 4);
        const transverseCurve = x * x * 0.25;
        const tipCurl = -Math.pow(v, 4) * 0.1;

        return (longitudinalCurve + ripple * edgeMask + transverseCurve) * falloff + tipCurl;
    }
};

const geometry = createSurface(32, 64, petal);
const material = new THREE.ShaderMaterial({
    fragmentShader: basicUVColour,
    vertexShader: basicUVVertex,
    wireframe: true,
});

const flower = new THREE.Group();
const petalCount = 7;

for (let i = 0; i < petalCount; i++) {
    const petalMesh = new THREE.Mesh(geometry, material);

    const angle = Math.PI * 2 / petalCount * i;

    petalMesh.rotation.z = angle;

    flower.add(petalMesh);
}

scene.add(flower);
render();


function render() {
    renderer.render(scene, camera);
}