import * as THREE from 'three';

export function makePetalLayer(geometry, material,
                           {
                               petalCount = 7,
                               tilt = 15,
                               tiltVariance = 10,
                               rotationOffset = 0,
                               scale = 1
                           } = {}) {
    const petalGroup = new THREE.Group();
    for (let i = 0; i < petalCount; i++) {
        const petalMesh = new THREE.Mesh(geometry, material);
        const angle = THREE.MathUtils.degToRad(360) / petalCount * i;
        const tiltAngle = THREE.MathUtils.degToRad(tilt + tiltVariance * (i % 2));
        petalMesh.rotateZ(angle);
        petalMesh.rotateX(tiltAngle);
        petalGroup.add(petalMesh);
    }
    petalGroup.rotateZ(THREE.MathUtils.degToRad(rotationOffset));
    petalGroup.scale.setScalar(scale);
    return petalGroup;
}