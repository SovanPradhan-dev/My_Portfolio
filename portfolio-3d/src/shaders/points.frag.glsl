// Soft glowing dots - fragment stage.

uniform vec3 uColorA;
uniform vec3 uColorB;

varying float vAlpha;
varying float vSeed;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);

  float alpha = smoothstep(0.5, 0.05, d) * vAlpha;
  vec3 col = mix(uColorA, uColorB, vSeed);

  gl_FragColor = vec4(col, alpha);
}
