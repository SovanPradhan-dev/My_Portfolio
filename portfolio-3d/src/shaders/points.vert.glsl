// Drifting particle field - vertex stage.

attribute float aScale;
attribute float aSeed;

uniform float uTime;
uniform float uPixelRatio;

varying float vAlpha;
varying float vSeed;

void main() {
  vSeed = aSeed;

  vec3 p = position;
  float t = uTime * 0.3;

  p.x += sin(t + aSeed * 6.2831) * 0.14;
  p.y += cos(t * 0.8 + aSeed * 12.0) * 0.14;
  p.z += sin(t * 0.6 + aSeed * 4.0) * 0.12;

  vec4 mv = modelViewMatrix * vec4(p, 1.0);

  gl_PointSize = aScale * uPixelRatio * (30.0 / -mv.z);
  gl_Position = projectionMatrix * mv;

  vAlpha = clamp(smoothstep(-10.0, -1.0, mv.z), 0.15, 1.0);
}
