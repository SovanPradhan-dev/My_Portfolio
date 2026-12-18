// Fluid distortion blob - vertex stage.

uniform float uTime;
uniform float uPointer;
uniform vec3 uMouse;
uniform float uAmplitude;
uniform float uSpeed;

varying vec3 vNormal;
varying vec3 vView;
varying float vNoise;

void main() {
  vec3 n = normalize(normal);
  float t = uTime * uSpeed;

  // layered noise flowing around the sphere
  float noise = fbm(n * 1.7 + vec3(t, t * 0.6, -t * 0.8));

  // a wave that follows the pointer across the surface
  float mouseWave = uPointer * 0.22 * sin(dot(n, normalize(uMouse + 0.0001)) * 5.0 - uTime * 1.6);

  float displacement = noise * uAmplitude + mouseWave;

  vec3 pos = position + n * displacement;

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);

  vNormal = normalize(normalMatrix * n);
  vView = normalize(-mv.xyz);
  vNoise = noise;

  gl_Position = projectionMatrix * mv;
}
