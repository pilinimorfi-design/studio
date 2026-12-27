import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { r as useSuspenseQuery } from "../_libs/tanstack__react-query.mjs";
import { t as aboutQuery } from "./queries-BY9kcBNA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-C0GVbWl-.js
var import_jsx_runtime = require_jsx_runtime();
function AboutPage() {
	const { data: about } = useSuspenseQuery(aboutQuery);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "bg-secondary",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl items-start gap-10 px-5 py-16 md:grid-cols-2 md:py-20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "md:sticky md:top-28",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: about.image,
					alt: "Χέρια που πλάθουν πηλό στον τροχό",
					width: 1008,
					height: 1200,
					className: "aspect-[4/5] w-full rounded-md object-cover shadow-soft"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-4xl md:text-5xl",
					children: about.title
				}),
				about.paragraphs.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 leading-relaxed text-secondary-foreground/85",
					children: t
				}, i)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-8 border-t border-border pt-5 leading-relaxed text-secondary-foreground/85",
					children: [
						"Ευχαριστούμε το",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: about.sponsor.href,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "inline-block align-middle overflow-hidden rounded-full border border-primary transition-all duration-200 hover:scale-105 hover:opacity-90 hover:shadow-md",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/spin.png",
								alt: about.sponsor.name,
								className: "h-3.5 w-auto overflow-hidden rounded-full"
							})
						}),
						" ",
						"για την ευγενή χορηγία στα πρώτα μας βήματα."
					]
				})
			] })]
		})
	});
}
//#endregion
export { AboutPage as component };
