import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { t as useCartStore } from "./cartStore-peM0nIsI.mjs";
import { a as TriangleAlert } from "../_libs/lucide-react.mjs";
import { i as resolveSimulatedPayment } from "./orders-CdJYzp9V.mjs";
import { t as Route } from "./mock-payment-Bk3BZ78b.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/mock-payment-BZYXgLWz.js
var import_jsx_runtime = require_jsx_runtime();
function MockPaymentPage() {
	const { orderId } = Route.useSearch();
	useCartStore((state) => state.clearLocalCart);
	useMutation({
		mutationFn: (result) => {
			if (!orderId) throw new Error("Δεν βρέθηκε δοκιμαστική παραγγελία.");
			return resolveSimulatedPayment({ data: {
				orderId,
				result
			} });
		},
		onSuccess: ({ redirectUrl }) => window.location.assign(redirectUrl)
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-xl px-5 py-20 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mx-auto size-10 text-destructive" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-5 font-display text-3xl",
			children: "Η δοκιμαστική πληρωμή δεν είναι διαθέσιμη"
		})]
	});
}
//#endregion
export { MockPaymentPage as component };
