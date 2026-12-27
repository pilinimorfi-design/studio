import { i as __toESM } from "../__23tanstack-start-server-fn-resolver-CyL0hehP.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as submitDeviceReview } from "./reviews-BlQ6AkrV.mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as logo_pilinimorfi_default } from "./logo-pilinimorfi-Dxz5kjm3.mjs";
import { a as DialogTitle, n as DialogContent, r as DialogDescription, t as Dialog } from "./dialog-CYvQbxgv.mjs";
import { n as StarRatingPicker, r as useDeviceId } from "./ReviewStars-CC7xc7U9.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ReviewModal-D48eu1X_.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ReviewModal({ open, onOpenChange }) {
	const deviceId = useDeviceId();
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [rated, setRated] = (0, import_react.useState)(false);
	const handleRate = async (rating) => {
		if (!deviceId) return;
		setSubmitting(true);
		try {
			await submitDeviceReview({ data: {
				deviceId,
				rating
			} });
			setRated(true);
		} finally {
			setSubmitting(false);
		}
	};
	(0, import_react.useEffect)(() => {
		if (!open) setRated(false);
	}, [open]);
	(0, import_react.useEffect)(() => {
		let timer = null;
		if (rated) timer = setTimeout(() => {
			onOpenChange(false);
		}, 5e3);
		return () => {
			if (timer) clearTimeout(timer);
		};
	}, [rated, onOpenChange]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "sm:max-w-md p-2 pt-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-center gap-2 mt-0 mb-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: logo_pilinimorfi_default,
						alt: "",
						"aria-hidden": "true",
						className: "size-10 sm:size-12 logo-spin-3d"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-xl font-bold tracking-tight text-foreground",
						children: "Πήλινη Μορφή"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					className: "font-medium text-lg text-center mb-0",
					children: "Αξιολογήστε μας"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
					className: "mt-0 text-sm text-muted-foreground text-center",
					children: "Πώς σας φάνηκε η εμπειρία σας;"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-0 flex flex-col items-center gap-1 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StarRatingPicker, {
							value: null,
							onChange: handleRate,
							disabled: submitting || rated,
							starSize: "small"
						}),
						submitting && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Αποθήκευση…"
						}),
						rated && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium text-primary",
							children: "Ευχαριστούμε για την εμπιστοσύνη σας!"
						})
					]
				})
			]
		})
	});
}
//#endregion
export { ReviewModal as t };
