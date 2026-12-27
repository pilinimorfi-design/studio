import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as productQuery } from "./queries-BY9kcBNA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/product._handle-DPaxWvs-.js
var $$splitComponentImporter = () => import("./product._handle-85DpDfKZ.mjs");
var Route = createFileRoute("/product/$handle")({
	loader: ({ context, params }) => context.queryClient.ensureQueryData(productQuery(params.handle)),
	head: ({ loaderData }) => {
		const title = loaderData?.title ? `${loaderData.title} | Πήλινη Μορφή` : "Προϊόν — Πήλινη Μορφή";
		const descriptionText = loaderData ? `${loaderData.title}${loaderData.productType ? ` — ${loaderData.productType}.` : "."} ${loaderData.description}` : "Χειροποίητο κεραμικό από το εργαστήριο Πήλινη Μορφή.";
		const description = descriptionText.length > 160 ? `${descriptionText.slice(0, 157).trimEnd()}...` : descriptionText;
		return { meta: [
			{ title },
			{
				name: "description",
				content: description
			},
			{
				property: "og:title",
				content: title
			},
			{
				property: "og:description",
				content: description
			}
		] };
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
