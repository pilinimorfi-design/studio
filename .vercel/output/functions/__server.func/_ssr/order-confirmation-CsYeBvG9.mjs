import { i as __toESM } from "../__23tanstack-start-server-fn-resolver-CyL0hehP.mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { i as getGoogleReviewUrl, s as submitOrderReview } from "./reviews-BlQ6AkrV.mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { i as useQuery, o as useQueryClient, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { t as useCartStore } from "./cartStore-peM0nIsI.mjs";
import { t as Button } from "./button-B6-cMX0D.mjs";
import { t as logo_pilinimorfi_default } from "./logo-pilinimorfi-Dxz5kjm3.mjs";
import { _ as LoaderCircle, a as TriangleAlert, b as ExternalLink, s as Star, w as CircleCheck } from "../_libs/lucide-react.mjs";
import { n as getOrderConfirmation } from "./orders-CdJYzp9V.mjs";
import { n as StarRatingPicker } from "./ReviewStars-CC7xc7U9.mjs";
import { t as ReviewModal } from "./ReviewModal-D48eu1X_.mjs";
import { t as Route } from "./order-confirmation-CdLFrGWI.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/order-confirmation-CsYeBvG9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CHECKOUT_DRAFT_KEY = "pilinimorfi_checkout_draft";
function clearCheckoutDraft() {
	try {
		sessionStorage.removeItem(CHECKOUT_DRAFT_KEY);
	} catch {}
}
function OrderConfirmationPage() {
	const { orderId } = Route.useSearch();
	const queryClient = useQueryClient();
	const clearLocalCart = useCartStore((state) => state.clearLocalCart);
	const [selectedRating, setSelectedRating] = (0, import_react.useState)(null);
	const [reviewModalOpen, setReviewModalOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setSelectedRating(null), [orderId]);
	const confirmation = useQuery({
		queryKey: ["order-confirmation", orderId],
		queryFn: () => {
			if (!orderId) throw new Error("Λείπει ο αριθμός αναφοράς παραγγελίας.");
			return getOrderConfirmation({ data: { orderId } });
		},
		enabled: Boolean(orderId),
		retry: false
	});
	(0, import_react.useEffect)(() => {
		if (confirmation.data?.payment_status === "paid") {
			clearLocalCart();
			clearCheckoutDraft();
			setReviewModalOpen(true);
		}
	}, [confirmation.data?.payment_status, clearLocalCart]);
	const review = useMutation({
		mutationFn: (rating) => {
			if (!orderId) throw new Error("Λείπει ο αριθμός αναφοράς παραγγελίας.");
			return submitOrderReview({ data: {
				orderId,
				rating
			} });
		},
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["order-confirmation", orderId] })
	});
	const isPaid = confirmation.data?.payment_status === "paid";
	const googleReviewUrl = getGoogleReviewUrl();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-2xl px-5 py-20 text-center",
		children: [
			confirmation.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mx-auto size-10 animate-spin text-muted-foreground" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-5 font-display text-3xl",
					children: "Έλεγχος παραγγελίας"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-muted-foreground",
					children: "Ελέγχουμε την κατάσταση της πληρωμής."
				})
			] }) : isPaid ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mx-auto size-12 text-primary" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-5 flex items-center justify-center gap-2 font-display text-lg font-semibold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: logo_pilinimorfi_default,
						alt: "",
						"aria-hidden": "true",
						className: "size-10 object-contain logo-spin-3d"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Πήλινη Μορφή" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-5 font-display text-3xl",
					children: "Η παραγγελία σας επιβεβαιώθηκε"
				}),
				confirmation.data?.is_test && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 rounded-md border border-amber-500/40 bg-secondary px-4 py-3 text-sm font-medium",
					children: "Δοκιμαστική παραγγελία — δεν πραγματοποιήθηκε πραγματική χρέωση."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-muted-foreground",
					children: "Η πληρωμή ολοκληρώθηκε και η παραγγελία καταχωρίστηκε επιτυχώς."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 font-medium",
					children: ["Αριθμός παραγγελίας: ", confirmation.data?.order_number]
				}),
				!confirmation.data?.is_test && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-10 rounded-lg border border-border bg-card p-6 text-left shadow-soft",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl",
							children: "Πώς ήταν η εμπειρία σας;"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: "Η ειλικρινής αξιολόγησή σας βοηθά άλλους να γνωρίσουν το εργαστήριό μας."
						}),
						confirmation.data?.review_rating ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							role: "status",
							className: "mt-5 flex items-center gap-2 font-medium",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
								className: "size-5 fill-amber-500 text-amber-500",
								"aria-hidden": "true"
							}), "Ευχαριστούμε για την αξιολόγησή σας!"]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StarRatingPicker, {
									value: selectedRating,
									onChange: setSelectedRating,
									disabled: review.isPending
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									className: "mt-4",
									disabled: selectedRating === null || review.isPending,
									onClick: () => selectedRating !== null && review.mutate(selectedRating),
									children: review.isPending ? "Αποθήκευση..." : "Υποβολή αξιολόγησης"
								}),
								review.isError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									role: "alert",
									className: "mt-3 text-sm text-destructive",
									children: review.error.message
								})
							]
						}),
						googleReviewUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-5 border-t border-border pt-4 text-sm text-muted-foreground",
							children: [
								"Αν θέλετε, μοιραστείτε δημόσια την εμπειρία σας και στο",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: googleReviewUrl,
									target: "_blank",
									rel: "noopener noreferrer",
									className: "inline-flex items-center gap-1 font-medium text-primary underline underline-offset-4",
									children: ["Google ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
										className: "size-3.5",
										"aria-hidden": "true"
									})]
								}),
								"."
							]
						})
					]
				})
			] }) : confirmation.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mx-auto size-10 text-destructive" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-5 font-display text-3xl",
					children: "Δεν ήταν δυνατή η επιβεβαίωση"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "alert",
					className: "mt-3 text-muted-foreground",
					children: "Δεν μπορέσαμε να ελέγξουμε την κατάσταση της παραγγελίας. Επικοινωνήστε μαζί μας πριν επαναλάβετε την πληρωμή."
				})
			] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mx-auto size-10 text-muted-foreground" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-5 font-display text-3xl",
					children: "Η πληρωμή δεν έχει επιβεβαιωθεί"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-muted-foreground",
					children: "Δεν πραγματοποιήθηκε καμία χρέωση. Τα προϊόντα σας παραμένουν στο καλάθι και τα στοιχεία σας έχουν διατηρηθεί, ώστε να δοκιμάσετε ξανά με διαφορετική κάρτα."
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "outline",
				className: "mt-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/checkout",
					children: "Επιστροφή στο ταμείο"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-center text-sm text-muted-foreground",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "underline underline-offset-4",
					children: "Επιστροφή στο κατάστημα"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewModal, {
				open: reviewModalOpen,
				onOpenChange: setReviewModalOpen
			})
		]
	});
}
//#endregion
export { OrderConfirmationPage as component };
