import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const canvas = document.querySelector("#viewport");

const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0x261638);

const scene = new THREE.Scene();
const aspect = window.innerWidth / window.innerHeight;

const camera = new THREE.OrthographicCamera(
    -aspect, aspect,
    1, -1,
    0.1, 10
);

const elevation = THREE.MathUtils.degToRad(15);
const azimuth = THREE.MathUtils.degToRad(-30);
const distance = 5;

camera.position.set(
    distance * Math.cos(elevation) * Math.sin(azimuth),
    distance * Math.sin(elevation),
    distance * Math.cos(elevation) * Math.cos(azimuth)
);

camera.lookAt(0, 0, 0);
camera.zoom = 0.5;
camera.updateProjectionMatrix();

const controls = new OrbitControls(camera, renderer.domElement);

controls.target.set(0, 0, 0);
controls.minZoom = 0.1;
controls.maxZoom = 10;

controls.update();

window.addEventListener("resize", () => {
    const aspect = window.innerWidth / window.innerHeight
    camera.left = -aspect;
    camera.right = aspect;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.render(scene, camera);
});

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