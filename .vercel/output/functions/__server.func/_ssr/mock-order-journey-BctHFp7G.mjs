import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as objectType, s as stringType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/mock-order-journey-BctHFp7G.js
var $$splitComponentImporter = () => import("./mock-order-journey-CfHcieLd.mjs");
var searchSchema = objectType({ orderId: stringType().uuid().optional() });
var Route = createFileRoute("/mock-order-journey")({
	validateSearch: searchSchema,
	head: () => ({ meta: [{ title: "Προσομοίωση παραγγελίας και αποστολής — Πήλινη Μορφή" }, {
		name: "robots",
		content: "noindex, nofollow"
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
