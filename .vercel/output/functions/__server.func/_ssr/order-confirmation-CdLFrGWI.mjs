import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as objectType, s as stringType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/order-confirmation-CdLFrGWI.js
var $$splitComponentImporter = () => import("./order-confirmation-CsYeBvG9.mjs");
var searchSchema = objectType({ orderId: stringType().uuid().optional() });
var Route = createFileRoute("/order-confirmation")({
	validateSearch: searchSchema,
	head: () => ({ meta: [{ title: "Επιβεβαίωση παραγγελίας — Πήλινη Μορφή" }, {
		name: "description",
		content: "Κατάσταση καταχώρισης και πληρωμής παραγγελίας."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
