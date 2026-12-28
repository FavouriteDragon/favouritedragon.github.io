import * as THREE from 'three';

export function createSurface(widthSegments, heightSegments,
                              {
                                  xVertex = (u, v) => u * 2 - 1,
                                  yVertex = (u, v) => v * 2 - 1,
                                  zVertex = (u, v) => 0
                              } = {},
                              ) {
    const geometry = new THREE.BufferGeometry();
    const vertexCount = (widthSegments + 1) * (heightSegments + 1);
    const vertices = new Float32Array(vertexCount * 3);
    const uvs = new Float32Array(vertexCount * 2);


    geometry.setAttribute(
        'position', new THREE.BufferAttribute(vertices, 3));
    geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));

    // Vertex Generation

    for (let y = 0; y <= heightSegments; y++) {
        for (let x = 0; x <= widthSegments; x++) {
            const index = y * (widthSegments + 1) + x;
            const u = x / widthSegments;
            const v = 1 - y / heightSegments;

            const posX = xVertex(u, v);
            const posY = yVertex(u, v);
            const posZ = zVertex(u, v);

            vertices[index * 3] = posX;
            vertices[index * 3 + 1] = posY;
            vertices[index * 3 + 2] = posZ;

            uvs[index * 2] = u;
            uvs[index * 2 + 1] = v;



        }
    }

    // Index Generation
    const indices = [];

    for (let y = 0; y < heightSegments; y++) {
        for (let x = 0; x < widthSegments; x++) {
            // Calculate the four corner indices
            const topLeft = y * (widthSegments + 1) + x;
            const topRight = topLeft + 1;
            const bottomLeft = topLeft + widthSegments + 1;
            const bottomRight = bottomLeft + 1;

            // Construct the two triangles
            indices.push(topLeft, bottomLeft, bottomRight);
            indices.push(topLeft, bottomRight, topRight);
        }
    }

    geometry.setIndex(indices);



    return geometry;

}