import { a as SceneCanvas, c as require_react, i as ShaderBlob, l as __toESM, o as useFrame, r as PointsField, s as require_jsx_runtime } from "./index-BtdAkh7k.js";
// src/scene/ContactScene.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function OrbitRing() {
	const ring = import_react.useRef();
	useFrame((state, delta) => {
		if (!ring.current) return;
		ring.current.rotation.z += delta * .06;
		ring.current.rotation.x = 1.2 + Math.sin(state.clock.elapsedTime * .2) * .15;
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs("mesh", {
		ref: ring,
		rotation: [
			1.2,
			.2,
			0
		],
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("torusGeometry", { args: [
			2.2,
			.006,
			6,
			200
		] }), /* @__PURE__ */ import_jsx_runtime.jsx("meshBasicMaterial", {
			color: "#22e6ff",
			transparent: true,
			opacity: .4,
			toneMapped: false
		})]
	});
}
function ContactScene() {
	const isMobile = import_react.useMemo(() => window.innerWidth < 768, []);
	return /* @__PURE__ */ import_jsx_runtime.jsxs(SceneCanvas, {
		className: "contact__canvas",
		dpr: [1, 1.5],
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(PointsField, {
				count: isMobile ? 450 : 1e3,
				shape: "sphere",
				radius: 3.4,
				colorA: "#22e6ff",
				colorB: "#ff3ec8",
				spin: .012
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(ShaderBlob, {
				radius: isMobile ? .8 : 1.1,
				detail: isMobile ? 16 : 28,
				amplitude: .2,
				speed: .18,
				spin: -.05,
				colorA: "#0a1030",
				colorB: "#ff3ec8",
				colorC: "#22e6ff"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(OrbitRing, {})
		]
	});
}
export { ContactScene as default };
