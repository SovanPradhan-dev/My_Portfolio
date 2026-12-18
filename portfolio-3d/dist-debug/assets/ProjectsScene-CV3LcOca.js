import { a as SceneCanvas, c as require_react, i as ShaderBlob, l as __toESM, n as GradientPlane, r as PointsField, s as require_jsx_runtime, t as FloatGroup } from "./index-BtdAkh7k.js";
// src/scene/ProjectsScene.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function ProjectsScene() {
	const isMobile = import_react.useMemo(() => window.innerWidth < 768, []);
	return /* @__PURE__ */ import_jsx_runtime.jsxs(SceneCanvas, {
		className: "projects__canvas",
		dpr: [1, 1.5],
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(GradientPlane, {
				position: [
					0,
					0,
					-3.5
				],
				scale: [16, 9],
				intensity: .7,
				colorA: "#050614",
				colorB: "#3b1dff",
				colorC: "#ff2fd0"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(FloatGroup, {
				speed: 1.4,
				rotationIntensity: .9,
				floatIntensity: 1,
				children: /* @__PURE__ */ import_jsx_runtime.jsx(ShaderBlob, {
					position: isMobile ? [
						-2,
						1.6,
						-1
					] : [
						-3.4,
						1.5,
						-.5
					],
					radius: .85,
					detail: isMobile ? 16 : 32,
					amplitude: .13,
					speed: .35,
					colorA: "#120a3d",
					colorB: "#7b5cff",
					colorC: "#22e6ff",
					children: /* @__PURE__ */ import_jsx_runtime.jsx("torusKnotGeometry", { args: [
						.62,
						.2,
						160,
						20
					] })
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(FloatGroup, {
				speed: 1.1,
				rotationIntensity: .6,
				floatIntensity: .9,
				children: /* @__PURE__ */ import_jsx_runtime.jsx(ShaderBlob, {
					position: isMobile ? [
						2.2,
						-1.7,
						0
					] : [
						3.3,
						-1.2,
						0
					],
					radius: .45,
					detail: 20,
					amplitude: .08,
					speed: .3,
					colorA: "#2a0830",
					colorB: "#ff3ec8",
					colorC: "#22e6ff"
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(PointsField, {
				count: isMobile ? 160 : 320,
				shape: "cloud",
				spread: [
					10,
					5.5,
					3
				],
				colorA: "#ff3ec8",
				colorB: "#7b5cff"
			})
		]
	});
}
export { ProjectsScene as default };
