#include <colour>
#include <maths>

varying vec2 vUv;

void main() {

    vec3 colour =  uvColour(vUv);

    gl_FragColor = vec4(colour, 1.0);

    #include <colorspace_fragment>
}