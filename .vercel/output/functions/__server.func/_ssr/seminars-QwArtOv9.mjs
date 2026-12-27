import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { r as useSuspenseQuery } from "../_libs/tanstack__react-query.mjs";
import { d as seminarsQuery, f as seminarsStatusQuery } from "./queries-BY9kcBNA.mjs";
import { S as Clock, g as MapPin, k as Check, r as Video } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/seminars-QwArtOv9.js
var import_jsx_runtime = require_jsx_runtime();
function Seminars() {
	const { data: seminars } = useSuspenseQuery(seminarsQuery);
	const { data: status } = useSuspenseQuery(seminarsStatusQuery);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl px-5 py-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl md:text-5xl",
				children: "Σεμινάρια"
			}),
			status.available ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 max-w-xl text-muted-foreground",
				children: "Επιλέξτε τον τρόπο που σας ταιριάζει."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 rounded-md border border-primary/25 bg-secondary p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex items-start gap-2 font-medium text-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "mt-0.5 h-4 w-4 shrink-0 text-primary" }), status.notice]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: [
						"Για ενημέρωση όταν ξεκινήσουν ξανά, καλέστε στο",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: status.contact.phoneHref,
							className: "font-medium text-foreground underline underline-offset-4",
							children: status.contact.phone
						}),
						"."
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-12 grid gap-8 md:grid-cols-2",
				children: seminars.map((s) => {
					const Icon = s.kind === "online" ? Video : MapPin;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						id: s.id,
						className: "scroll-mt-24 rounded-md border bg-card p-8 shadow-soft",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-7 w-7 text-primary" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-4 font-display text-2xl",
								children: s.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-muted-foreground",
								children: s.description
							}),
							!s.available && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-5 inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5" }), "Δεν είναι διαθέσιμο προς το παρόν"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-6 space-y-2 text-sm",
								children: s.details.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 shrink-0 text-accent" }), d]
								}, d))
							})
						]
					}, s.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-12 text-sm text-muted-foreground",
				children: [
					"Πριν δηλώσετε συμμετοχή, δείτε τους",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/seminar-terms",
						className: "text-foreground underline underline-offset-4 hover:no-underline",
						children: "Όρους Συμμετοχής Σεμιναρίων"
					}),
					": κανόνες εγγραφής και ακύρωσης."
				]
			})
		]
	});
}
//#endregion
export { Seminars as component };
