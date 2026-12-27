import * as THREE from "three";

export function loadShaders(fragmentName, vertexName) {
    const loader = new THREE.FileLoader();
    loader.setPath(getShaderSource());

    if (vertexName === undefined)
        vertexName = fragmentName;

    return Promise.all([
        loader.loadAsync("fragment/" + fragmentName + ".fsh"),
        loader.loadAsync("vertex/" + vertexName + ".vsh")
    ])
}

function getShaderSource(name) {
    return "../shader-art/shaders/";
}