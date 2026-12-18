// Iridescent fresnel shading for the fluid blob - fragment stage.

uniform float uTime;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;

varying vec3 vNormal;
varying vec3 vView;
varying float vNoise;

void main() {
  float fresnel = pow(1.0 - clamp(dot(normalize(vNormal), normalize(vView)), 0.0, 1.0), 2.1);

  float mix1 = smoothstep(-0.7, 0.9, vNoise);
  vec3 color = mix(uColorA, uColorB, mix1);

  // iridescent rim
  color = mix(color, uColorC, fresnel * 0.9);
  color += fresnel * 0.55;

  // subtle film grain to avoid banding
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  color += (grain - 0.5) * 0.035;

  gl_FragColor = vec4(color, 1.0);
}
