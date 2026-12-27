import * as THREE from "three";

export function setupRenderer(canvas) {
    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true
    });
    resizeRenderer(renderer);
    renderer.setClearColor(0x261638);
    return renderer;
}

export function resizeRenderer(renderer) {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
}