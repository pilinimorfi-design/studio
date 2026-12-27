import { C as useRouter, S as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { c as formatPrice } from "./shopify-DxAwZw_j.mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { i as useQuery } from "../_libs/tanstack__react-query.mjs";
import { c as productQuery, s as productDetailsQuery } from "./queries-BY9kcBNA.mjs";
import { t as useCartStore } from "./cartStore-peM0nIsI.mjs";
import { t as Button } from "./button-B6-cMX0D.mjs";
import { A as ArrowLeft, _ as LoaderCircle } from "../_libs/lucide-react.mjs";
import { t as Route } from "./product._handle-DPaxWvs-.mjs";
import { n as ShareProductButton, t as ProductAttributes } from "./ShareProductButton-Dn8CCCYT.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/product._handle-85DpDfKZ.js
var import_jsx_runtime = require_jsx_runtime();
function ProductPage() {
	const { handle } = Route.useParams();
	const { data: product, isLoading } = useQuery(productQuery(handle));
	const { data: details } = useQuery(productDetailsQuery);
	const navigate = useNavigate();
	const router = useRouter();
	const addItem = useCartStore((state) => state.addItem);
	const cartLoading = useCartStore((state) => state.isLoading);
	const cartItems = useCartStore((state) => state.items);
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex justify-center py-32",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-6 w-6 animate-spin" })
	});
	if (!product) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "py-32 text-center text-muted-foreground",
		children: "Το προϊόν δεν βρέθηκε."
	});
	const p = product;
	const atMaxStock = (cartItems.find((item) => item.product.id === p.id)?.quantity ?? 0) >= p.stock;
	async function addToCart() {
		try {
			await addItem(p);
			toast.success("Προστέθηκε στο καλάθι", { description: p.title });
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Δεν ήταν δυνατή η προσθήκη στο καλάθι.");
		}
	}
	async function buyNow() {
		if (!cartItems.some((item) => item.product.id === p.id)) await addItem(p);
		navigate({ to: "/checkout" });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-5 py-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			onClick: () => {
				router.history.back();
			},
			className: "inline-flex items-center gap-1 text-sm cursor-pointer text-primary hover:text-primary/80 transition-colors",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), "Πίσω"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid gap-10 md:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-hidden rounded-md bg-muted",
				children: p.imageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: p.imageUrl,
					alt: p.title,
					className: "aspect-square w-full object-cover"
				})
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-4xl",
					children: p.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-2xl font-semibold",
					children: formatPrice(p.price.amount, p.price.currencyCode)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: [
						p.productType && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Κατηγορία: ", p.productType] }),
						" · ",
						"Κωδικός: ",
						p.sku
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: p.stock > 0 ? `Απόθεμα: ${p.stock} τεμάχια` : "Εξαντλημένο"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "lg",
						className: "text-sm disabled:bg-muted disabled:text-muted-foreground disabled:cursor-not-allowed",
						onClick: () => void addToCart(),
						disabled: cartLoading || p.stock <= 0 || atMaxStock,
						children: atMaxStock ? "Βρίσκεται στο καλάθι" : "Προσθήκη στο καλάθι"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "lg",
						className: "text-sm disabled:bg-muted disabled:text-muted-foreground disabled:cursor-not-allowed",
						onClick: () => void buyNow(),
						disabled: cartLoading || p.stock <= 0,
						children: "Αγορά Τώρα"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl",
						children: "Περιγραφή"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 whitespace-pre-line leading-relaxed text-muted-foreground",
						children: p.description
					})]
				}),
				(typeof p.weightGrams === "number" || p.heightCm != null || p.lengthCm != null || p.widthCm != null || p.glazed != null || p.homeUse != null || p.fired != null) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-10 border-t pt-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl",
						children: "Χαρακτηριστικά"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareProductButton, { product: p }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductAttributes, {
								product: p,
								packaging: true
							}),
							(p.heightCm != null || p.lengthCm != null || p.widthCm != null) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-4 w-fit border-x-2 border-primary/40 px-3 text-sm text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium text-primary",
									children: "Σημείωση:"
								}), " Οι διαστάσεις υπολογίζονται μαζί με τη συσκευασία."]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-6 border-t pt-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl",
						children: "Οδηγίες φροντίδας"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2 list-disc pl-5 space-y-1.5 text-sm text-muted-foreground",
						children: (p.care ? p.care.split(/\r?\n/).map((line) => line.trim()).filter(Boolean) : details?.care ?? []).map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: line }, line))
					})]
				})
			] })]
		})]
	});
}
//#endregion
export { ProductPage as component };
