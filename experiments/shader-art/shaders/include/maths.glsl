float remap(float value, float oldMin, float oldMax,
    float newMin, float newMax) {

    return newMin + (value - oldMin)
        / (oldMax - oldMin) * (newMax - newMin);
}