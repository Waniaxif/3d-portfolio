/** Fragment shader: soft round dots, page color, and face shading. */
export const fragmentShader = /* glsl */ `
uniform vec3 uColor;
uniform float uFace;
uniform float uTime;
uniform float uOpacity;
varying float vTone;
varying float vY;
varying float vSeed;
varying float vFc;

void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.05, d);

  // normal shapes: the page color with a little brightness variation
  vec3 shape = uColor * (0.85 + 0.3 * vSeed);

  // face: deep teal in shadows, page color in the middle, warm white in highlights
  vec3 shadow = vec3(0.10, 0.35, 0.55);
  vec3 light = vec3(1.0, 0.95, 0.9);
  vec3 face = vTone < 0.5
    ? mix(shadow, uColor, vTone * 2.0)
    : mix(uColor, light, (vTone - 0.5) * 2.0);

  vec3 c = mix(shape, face, uFace);

  // slow light sweep down the face
  float sweep = exp(-pow((vY - (mod(uTime * 1.4, 9.0) - 4.5)) * 1.6, 2.0));
  c += uColor * sweep * 0.5 * uFace;

  // surfaces turning away get darker
  c *= mix(1.0, 0.65 + 0.35 * clamp(vFc, 0.0, 1.0), uFace);

  float alpha = mix(0.9, 0.55 + vTone * 0.6, uFace)
              * mix(1.0, smoothstep(-0.1, 0.3, vFc), uFace);

  gl_FragColor = vec4(c, a * a * uOpacity * alpha);
}
`;
