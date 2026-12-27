import * as THREE from "three";

export function loadShaders(fragmentName, vertexName = fragmentName) {
    const loader = new THREE.FileLoader();
    loader.setPath(getShaderSource());

    return Promise.all([
        loader.loadAsync("fragment/" + fragmentName + ".fsh"),
        loader.loadAsync("vertex/" + vertexName + ".vsh")
    ])
}

function getShaderSource(name) {
    return "../shader-art/shaders/";
}