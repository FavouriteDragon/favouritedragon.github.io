import * as THREE from "three";
import {autoResize, setupCamera, setupControls} from "./lib/camera.js";
import {setupRenderer} from "./lib/renderer.js";
import {loadShaders} from "./lib/shader.js";
import {createSurface} from "./lib/geometry.js";
import {makePetalLayer} from "./lib/flower.js";

const [basicUVColour, basicUVVertex] = await loadShaders("petal", "basicUV");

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
        const width = 0.85 * Math.sin(t * Math.PI);
        return (u - 0.5) * width
    },
    yVertex: (u, v) =>  v * 2.25,
    zVertex: (u, v) => {
        const amplitude = 0.075;
        const frequency = 2;
        const phaseOffset = 1.0;

        const ripple = Math.sin(v * Math.PI * 2 * frequency - u * phaseOffset) * amplitude;

        const falloff = Math.sin(v * Math.PI);
        const longitudinalCurve = 0.25;

        const x = u * 2 - 1;
        const edgeMask = Math.pow(Math.abs(x), 4);
        const transverseCurve = x * x * 0.1;
        const tipCurl = -Math.pow(v, 4) * 0.4;

        return (longitudinalCurve + ripple * edgeMask + transverseCurve) * falloff + tipCurl;
    }
};

const geometry = createSurface(32, 64, petal);
const material = new THREE.ShaderMaterial({
    fragmentShader: basicUVColour,
    vertexShader: basicUVVertex,
    side: THREE.DoubleSide,
    // wireframe: true,
});

const flower = new THREE.Group();
const outerLayer = makePetalLayer(geometry, material);

const innerLayer = makePetalLayer(geometry, material, {
    petalCount: 6,
    tilt: 40 ,
    tiltVariance: 10,
    rotationOffset: 90,
    scale: 0.75
});

flower.add(outerLayer);
flower.add(innerLayer);

scene.add(flower);
render();

function render() {
    renderer.render(scene, camera);
}