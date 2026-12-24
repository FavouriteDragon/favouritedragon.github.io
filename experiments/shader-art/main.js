import * as THREE from "three";

const canvas = document.querySelector("#viewport");

const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0x261638);

const scene = new THREE.Scene();
const camera = new THREE.OrthographicCamera(
    -1,  // Left
    1,  // Right
    1,  // Top
    -1,  // Bottom
    0.1, // Near
    10   // Far
);
camera.position.z = 1;

const geometry = new THREE.BoxGeometry(0.5, 0.5, 0.5);
const material = new THREE.MeshBasicMaterial({
    color: 0x66ddff
});
const cube = new THREE.Mesh(geometry, material);
cube.rotation.x = Math.PI / 4;
cube.rotation.y = Math.PI / 4;
scene.add(cube);
// plane.scale.x = 2;
renderer.render(scene, camera);