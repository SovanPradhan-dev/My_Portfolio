// A living circuit grid: fluidly warped lines, pulsing cells, a scan sweep and
// a pointer lens that bends the grid around the cursor. Fragment stage.

uniform float uTime;
uniform vec2 uMouse;
uniform vec3 uColor;
uniform float uOpacity;

varying vec2 vUv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

void main() {
  vec2 uv = vUv;
  vec2 mouse = uMouse * 0.5 + 0.5;

  // gentle fluid warp of the whole field
  vec2 warp = vec2(
    fbm(vec3(uv * 2.0, uTime * 0.08)),
    fbm(vec3(uv * 2.0 + 13.1, uTime * 0.08))
  );
  vec2 wuv = uv + warp * 0.025;

  // pointer lens: pull the grid toward the cursor
  vec2 toMouse = wuv - mouse;
  float dist = length(toMouse);
  wuv -= normalize(toMouse + 0.0001) * 0.018 * exp(-dist * 5.0);

  vec2 g = wuv * vec2(26.0, 15.0);
  vec2 cell = fract(g);
  vec2 id = floor(g);

  float line = clamp(
    step(cell.x, 0.05) + step(0.95, cell.x) + step(cell.y, 0.05) + step(0.95, cell.y),
    0.0,
    1.0
  );

  // a few cells pulse like data flowing through a board
  float h = hash(id);
  float pulse = step(0.78, h) * smoothstep(0.3, 1.0, sin(uTime * 0.7 + h * 6.2831));

  // slow scan sweep
  float scan = exp(-pow((uv.y - fract(uTime * 0.05)) * 14.0, 2.0));

  // soft glow under the pointer
  float glow = exp(-dist * 6.0);

  float intensity = line * (0.22 + pulse * 0.5 + scan * 0.55) + glow * 0.07;
  vec3 col = uColor * intensity;

  float alpha = smoothstep(1.1, 0.2, length(uv - 0.5)) * uOpacity;

  gl_FragColor = vec4(col, alpha);
}
