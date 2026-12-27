
export const basicUVColour = `
    varying vec2 vUv;

    void main() {
       
        vec3 colour =  vec3(vUv.x, vUv.y, 0.0);

        gl_FragColor = vec4(colour, 1.0);

        #include <colorspace_fragment>
    }
`;