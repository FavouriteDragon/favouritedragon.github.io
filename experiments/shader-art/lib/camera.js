import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import * as THREE from "three";

export function setupCamera() {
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

    return camera;
}

export function setupControls(camera, renderer) {
    const controls = new OrbitControls(camera, renderer.domElement);

    controls.target.set(0, 0, 0);
    controls.minZoom = 0.1;
    controls.maxZoom = 10;

    controls.update();
    return controls;
}

export function autoResize(camera, renderer, render) {
    window.addEventListener("resize", () => {
        const aspect = window.innerWidth / window.innerHeight
        camera.left = -aspect;
        camera.right = aspect;
        camera.updateProjectionMatrix();

        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        render();
    });
}
