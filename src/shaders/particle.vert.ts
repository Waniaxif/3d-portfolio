/** Vertex shader: places and sizes every particle, and works out which way it faces. */
export const vertexShader = /* glsl */ `
attribute float aTone;
attribute float aSeed;
attribute vec3 aNormal;
uniform float uTime;
uniform float uPx;
uniform float uSize;
uniform float uFace;
varying float vTone;
varying float vY;
varying float vSeed;
varying float vFc;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);

  // how much this particle faces the camera (used to hide the far side of the head)
  vFc = dot(normalize(mat3(modelMatrix) * aNormal), normalize(cameraPosition - wp.xyz));

  // tiny breathing movement
  wp.xyz += vec3(
    sin(uTime * 0.8 + aSeed * 40.0),
    cos(uTime * 0.7 + aSeed * 25.0),
    sin(uTime * 0.6 + aSeed * 33.0)
  ) * 0.01;

  vec4 mv = viewMatrix * wp;
  gl_Position = projectionMatrix * mv;

  float sz = mix(0.9, 0.4 + aTone * 0.9, uFace) * (0.7 + aSeed * 0.7);
  gl_PointSize = sz * uSize * uPx * (8.0 / -mv.z);

  vTone = aTone;
  vY = wp.y;
  vSeed = aSeed;
}
`;
