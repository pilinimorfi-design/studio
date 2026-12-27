import { i as __toESM } from "../__23tanstack-start-server-fn-resolver-CyL0hehP.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { k as Check, y as Gift } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ShareProductButton-Dn8CCCYT.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProductAttributes({ product, packaging = false }) {
	const attributes = [
		typeof product.weightGrams === "number" && {
			label: "Βάρος",
			value: `${product.weightGrams} g`
		},
		(product.heightCm != null || product.lengthCm != null || product.widthCm != null) && {
			label: "Διαστάσεις",
			value: packaging ? `Υ: ${Number((Number(product.heightCm) + 1).toFixed(2))} Μ: ${Number((Number(product.lengthCm) + 1).toFixed(2))} Π: ${Number((Number(product.widthCm) + 1).toFixed(2))} cm` : `Υ: ${product.heightCm ?? ""} Μ: ${product.lengthCm ?? ""} Π: ${product.widthCm ?? ""} cm`
		},
		product.glazed != null && {
			label: "Υάλωμα",
			value: product.glazed ? "Υαλωμένο" : "Χωρίς υάλωμα"
		},
		product.homeUse != null && {
			label: "Οικιακή χρήση",
			value: product.homeUse ? "Κατάλληλο" : "Μη κατάλληλο"
		},
		{
			label: "Πυρίμαχο",
			value: product.fired ? "Ναι" : "Όχι"
		}
	].filter((attribute) => Boolean(attribute));
	if (!attributes.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		"aria-label": "Χαρακτηριστικά προϊόντος",
		className: "flex flex-col gap-1 text-sm text-muted-foreground",
		children: attributes.map(({ label, value }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "font-medium text-foreground",
				children: [label, ":"]
			}),
			" ",
			value
		] }, label))
	});
}
function ShareProductButton({ product, className }) {
	const [copied, setCopied] = (0, import_react.useState)(false);
	const handleShare = (event) => {
		event.preventDefault();
		event.stopPropagation();
		const url = `${window.location.origin}/product/${product.handle}`;
		if (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent) && navigator.share) {
			navigator.share({
				title: product.title,
				url
			}).catch(() => {});
			return;
		}
		navigator.clipboard.writeText(url).then(() => {
			setCopied(true);
			setTimeout(() => setCopied(false), 2e3);
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		onClick: handleShare,
		className: `relative z-10 inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary/80 transition-colors cursor-pointer mb-1.5 ${className ?? ""}`,
		children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-4 h-4" }), copied ? "Ο σύνδεσμος αντιγράφηκε!" : "Πρότεινέ το σε κάποιον"]
	});
}
//#endregion
export { ShareProductButton as n, ProductAttributes as t };
