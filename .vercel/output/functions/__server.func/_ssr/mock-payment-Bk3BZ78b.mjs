import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as objectType, s as stringType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/mock-payment-Bk3BZ78b.js
var $$splitComponentImporter = () => import("./mock-payment-BZYXgLWz.mjs");
var searchSchema = objectType({ orderId: stringType().uuid().optional() });
var Route = createFileRoute("/mock-payment")({
	validateSearch: searchSchema,
	head: () => ({ meta: [{ title: "Δοκιμαστική πληρωμή — Πήλινη Μορφή" }, {
		name: "robots",
		content: "noindex, nofollow"
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
