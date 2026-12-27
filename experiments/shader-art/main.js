import * as THREE from "three";
import {setupCamera, setupControls} from "./lib/camera.js";
import {setupRenderer} from "./lib/renderer.js";

const canvas = document.querySelector("#viewport");

const renderer = setupRenderer(canvas);
const scene = new THREE.Scene();
const camera = setupCamera();
const controls = setupControls(camera, renderer);

autoResize(camera, renderer);
controls.addEventListener("change", () => {
    renderer.render(scene, camera);
});

const geometry = new THREE.BoxGeometry(1, 1, 1);

const vertexShader = `
    varying vec2 vUv;

    void main() {
        vUv = uv;

        gl_Position = projectionMatrix
                    * modelViewMatrix
                    * vec4(position, 1.0);
    }
`;
const fragmentShader = `
    varying vec2 vUv;

    void main() {
       
        vec3 colour =  vec3(vUv.x, vUv.y, 0.0);

        gl_FragColor = vec4(colour, 1.0);

        #include <colorspace_fragment>
    }
`;

const material = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader
});

const cube = new THREE.Mesh(geometry, material);
scene.add(cube);
// plane.scale.x = 2;
renderer.render(scene, camera);

function autoResize(camera, renderer) {
    window.addEventListener("resize", () => {
        const aspect = window.innerWidth / window.innerHeight
        camera.left = -aspect;
        camera.right = aspect;
        camera.updateProjectionMatrix();

        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.render(scene, camera);
    });
}