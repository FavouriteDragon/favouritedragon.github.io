#include <colour>
#include <maths>
varying vec2 vUv;

void main() {
    float t = vUv.y;

    vec3 base = vec3(1.0, 0.45, 0.035);
    vec3 middle = vec3(0.42, 0.008, 0.18);
    vec3 tip = vec3(0.008, 0.38, 1.0);

    vec3 colour = mix(base, middle, smoothstep(0.0, 0.45, t));
    colour = mix(colour, tip, smoothstep(0.45, 1.0, t));

    gl_FragColor = vec4(colour, 1.0);

    #include <colorspace_fragment>
}