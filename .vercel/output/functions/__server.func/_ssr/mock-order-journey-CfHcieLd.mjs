import { i as __toESM } from "../__23tanstack-start-server-fn-resolver-CyL0hehP.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { i as useQuery } from "../_libs/tanstack__react-query.mjs";
import { p as PackageOpen } from "../_libs/lucide-react.mjs";
import { r as getSimulatedOrderJourney } from "./orders-CdJYzp9V.mjs";
import { t as Route } from "./mock-order-journey-BctHFp7G.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/mock-order-journey-CfHcieLd.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function MockOrderJourneyPage() {
	const { orderId } = Route.useSearch();
	const [activeNotification, setActiveNotification] = (0, import_react.useState)(0);
	const [reviewModalOpen, setReviewModalOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const timer = setTimeout(() => setReviewModalOpen(true), 1e3);
		return () => clearTimeout(timer);
	}, []);
	useQuery({
		queryKey: ["mock-order-journey", orderId],
		queryFn: () => {
			if (!orderId) throw new Error("Δεν βρέθηκε δοκιμαστική παραγγελία.");
			return getSimulatedOrderJourney({ data: { orderId } });
		},
		enabled: false,
		retry: false
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-xl px-5 py-20 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackageOpen, { className: "mx-auto size-10 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-5 font-display text-3xl",
			children: "Η προσομοίωση δεν είναι διαθέσιμη"
		})]
	});
}
//#endregion
export { MockOrderJourneyPage as component };
