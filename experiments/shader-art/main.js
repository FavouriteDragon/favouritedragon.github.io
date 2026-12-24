import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.179.1/build/three.module.js";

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

const geometry = new THREE.PlaneGeometry(2, 2);
const material = new THREE.MeshBasicMaterial({
    color: 0x66ddff
});
const plane = new THREE.Mesh(geometry, material);

scene.add(plane);
// plane.scale.x = 2;
renderer.render(scene, camera);