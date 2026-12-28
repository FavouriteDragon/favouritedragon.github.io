import * as THREE from "three";

const loader = new THREE.FileLoader();

const shaderPath = new URL("../shaders/", import.meta.url);
loader.setPath(shaderPath.href);

const includes = ["colour", "maths"]
await registerIncludes(includes);

async function registerInclude(name) {
    if (THREE.ShaderChunk[name]) return;
    THREE.ShaderChunk[name] = await loader.loadAsync("include/" + name + ".glsl");
}
function registerIncludes(names) {
    return Promise.all(names.map(registerInclude));
}

export function loadShaders(fragmentName, vertexName = fragmentName) {
    return Promise.all([
        loader.loadAsync("fragment/" + fragmentName + ".fsh"),
        loader.loadAsync("vertex/" + vertexName + ".vsh")
    ])
}
