// Flowing gradient with pointer ripples and fluid distortion - fragment stage.

uniform float uTime;
uniform vec2 uMouse;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
uniform float uIntensity;
uniform float uSoft;

varying vec2 vUv;

void main() {
  vec2 uv = vUv;
  vec2 mouse = uMouse * 0.5 + 0.5;

  // distance to the pointer in a slightly stretched space
  float d = distance(uv * vec2(1.7, 1.0), mouse * vec2(1.7, 1.0));

  // concentric ripple that decays with distance from the pointer
  float ripple = sin(d * 30.0 - uTime * 2.2) * exp(-d * 5.0);

  // domain-warp the uv space with noise
  vec2 flow = vec2(
    fbm(vec3(uv * 2.2, uTime * 0.1)),
    fbm(vec3(uv * 2.2 + 19.7, uTime * 0.1))
  );

  vec2 duv = uv + flow * 0.16 * uIntensity
           + normalize(uv - mouse + 0.0001) * ripple * 0.12;

  float band = fbm(vec3(duv * 2.6, uTime * 0.16));
  float band2 = fbm(vec3(duv * 1.3 + 7.0, uTime * 0.1));

  vec3 col = mix(uColorA, uColorB, smoothstep(-0.6, 0.9, band));
  col = mix(col, uColorC, smoothstep(0.1, 0.8, band2) * 0.55);

  // dark theme: deep nebula shading · light theme: airy pastel haze
  float shadeDark = 0.35 + 0.65 * smoothstep(-0.2, 1.0, band);
  float shadeSoft = 0.74 + 0.26 * smoothstep(-0.8, 0.9, band);
  col *= mix(shadeDark, shadeSoft, uSoft);

  // glow under the pointer
  col += uColorB * exp(-d * 6.0) * mix(0.5, 0.18, uSoft);

  // fade out to the page background
  float alpha = smoothstep(1.25, 0.15, length(vUv - 0.5)) * mix(0.9, 0.8, uSoft);

  gl_FragColor = vec4(col, alpha);
}
