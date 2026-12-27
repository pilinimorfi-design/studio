import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { r as useSuspenseQuery } from "../_libs/tanstack__react-query.mjs";
import { o as privacyQuery } from "./queries-BY9kcBNA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/privacy-BDAF5YVv.js
var import_jsx_runtime = require_jsx_runtime();
function Privacy() {
	const { data: privacy } = useSuspenseQuery(privacyQuery);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl px-5 py-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl md:text-5xl",
				children: privacy.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-5 leading-relaxed text-muted-foreground",
				children: privacy.intro
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				"aria-label": "Περιεχόμενα",
				className: "mt-10 rounded-md border bg-card p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs uppercase tracking-[0.18em] text-muted-foreground",
					children: "Περιεχόμενα"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-3 space-y-1.5 text-sm",
					children: privacy.sections.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: `#${s.id}`,
						className: "text-foreground underline-offset-4 hover:underline",
						children: [
							i + 1,
							". ",
							s.title
						]
					}) }, s.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-12 space-y-12",
				children: privacy.sections.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: s.id,
					className: "scroll-mt-24",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-display text-2xl md:text-3xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-muted-foreground",
								children: [i + 1, "."]
							}),
							" ",
							s.title
						]
					}), s.paragraphs.map((p, j) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 leading-relaxed text-secondary-foreground/90",
						children: p
					}, j))]
				}, s.id))
			})
		]
	});
}
//#endregion
export { Privacy as component };
