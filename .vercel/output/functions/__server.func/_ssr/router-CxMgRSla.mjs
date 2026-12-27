import { i as __toESM } from "../__23tanstack-start-server-fn-resolver-CyL0hehP.mjs";
import { C as useRouter, S as useNavigate, _ as lazyRouteComponent, b as createRootRouteWithContext, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, p as useLocation, v as createFileRoute, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { c as formatPrice } from "./shopify-DxAwZw_j.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { a as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { a as homeContentQuery, d as seminarsQuery, f as seminarsStatusQuery, m as termsQuery, n as contactQuery, o as privacyQuery, p as specialOrdersQuery, r as cookiesQuery, t as aboutQuery, u as seminarTermsQuery } from "./queries-BY9kcBNA.mjs";
import { t as useCartStore } from "./cartStore-peM0nIsI.mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { n as cn, t as Button } from "./button-B6-cMX0D.mjs";
import { t as logo_pilinimorfi_default } from "./logo-pilinimorfi-Dxz5kjm3.mjs";
import { c as ShoppingBag, h as Menu, l as Plus, m as Minus, o as Trash2, t as X, u as Phone } from "../_libs/lucide-react.mjs";
import { a as DialogOverlay, c as DialogTrigger, i as DialogDescription, n as DialogClose, o as DialogPortal, r as DialogContent, s as DialogTitle, t as Dialog } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { t as Route$12 } from "./mock-order-journey-BctHFp7G.mjs";
import { t as Route$13 } from "./mock-payment-Bk3BZ78b.mjs";
import { t as Route$14 } from "./order-confirmation-CdLFrGWI.mjs";
import { t as Route$15 } from "./product._handle-DPaxWvs-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-CxMgRSla.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-d5gDhroy.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message: describeThrown(error),
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var MAX_SERIALIZED_LENGTH = 2e3;
function describeThrown(error) {
	if (error instanceof Response) return `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`;
	if (error instanceof Error) return error.message;
	if (typeof error === "string") return error;
	const { message } = error ?? {};
	if (typeof message === "string" && message.length > 0) return message;
	try {
		return JSON.stringify(error)?.slice(0, MAX_SERIALIZED_LENGTH) ?? String(error);
	} catch {
		return String(error);
	}
}
function useCartSync() {
	const loadCart = useCartStore((s) => s.loadCart);
	(0, import_react.useEffect)(() => {
		loadCart();
		const onVis = () => {
			if (document.visibilityState === "visible") loadCart();
		};
		document.addEventListener("visibilitychange", onVis);
		return () => document.removeEventListener("visibilitychange", onVis);
	}, [loadCart]);
}
var Sheet = Dialog;
var SheetTrigger = DialogTrigger;
var SheetPortal = DialogPortal;
var SheetOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {
	className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props,
	ref
}));
SheetOverlay.displayName = DialogOverlay.displayName;
var sheetVariants = cva("fixed z-50 gap-4 bg-background p-6 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500 data-[state=open]:animate-in data-[state=closed]:animate-out", {
	variants: { side: {
		top: "inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
		bottom: "inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
		left: "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
		right: "inset-y-0 right-0 h-full w-3/4 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm"
	} },
	defaultVariants: { side: "right" }
});
var SheetContent = import_react.forwardRef(({ side = "right", className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
	ref,
	className: cn(sheetVariants({ side }), className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	}), children]
})] }));
SheetContent.displayName = DialogContent.displayName;
var SheetHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-2 text-center sm:text-left", className),
	...props
});
SheetHeader.displayName = "SheetHeader";
var SheetFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
SheetFooter.displayName = "SheetFooter";
var SheetTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
	ref,
	className: cn("text-lg font-semibold text-foreground", className),
	...props
}));
SheetTitle.displayName = DialogTitle.displayName;
var SheetDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
SheetDescription.displayName = DialogDescription.displayName;
function CartDrawer() {
	const navigate = useNavigate();
	const [open, setOpen] = (0, import_react.useState)(false);
	const { items, isLoading, error, loadCart, updateQuantity, removeItem } = useCartStore();
	const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
	const totalPrice = items.reduce((sum, item) => sum + Number(item.product.price.amount) * item.quantity, 0);
	const location = useLocation();
	(0, import_react.useEffect)(() => {
		if (open) loadCart();
	}, [open, loadCart]);
	(0, import_react.useEffect)(() => {
		try {
			if (sessionStorage.getItem("open_cart_drawer") === "true") {
				sessionStorage.removeItem("open_cart_drawer");
				setOpen(true);
			}
		} catch {}
	}, [location.pathname]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
		open,
		onOpenChange: setOpen,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				size: "icon",
				className: "relative bg-background hover:bg-primary hover:text-primary-foreground active:bg-primary/90 active:text-primary-foreground data-[state=open]:border-primary data-[state=open]:bg-primary data-[state=open]:text-primary-foreground data-[state=open]:hover:bg-primary data-[state=open]:hover:text-primary-foreground",
				"aria-label": "Καλάθι",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "size-5" }), totalItems > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground",
					children: totalItems
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
			className: "flex h-full w-full flex-col sm:max-w-md",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, {
					className: "font-display text-2xl",
					children: "Το καλάθι σας"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetDescription, { children: totalItems === 0 ? "Το καλάθι είναι άδειο" : `${totalItems} τεμάχια` })] }),
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "alert",
					className: "px-4 text-sm text-destructive",
					children: error
				}),
				items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-1 items-center justify-center text-muted-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "size-10 opacity-40" })
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "min-h-0 flex-1 space-y-4 overflow-y-auto px-4",
					children: items.map(({ product, quantity }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "size-16 shrink-0 overflow-hidden rounded bg-muted",
								children: product.imageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: product.imageUrl,
									alt: product.title,
									className: "size-full object-cover"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate font-medium",
									children: product.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-semibold",
									children: formatPrice(product.price.amount, product.price.currencyCode)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col items-end gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "icon",
									className: "size-6 hover:bg-primary active:brightness-110",
									onClick: () => void removeItem(product.id).catch(() => void 0),
									disabled: isLoading,
									"aria-label": `Αφαίρεση ${product.title}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-3" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "outline",
											size: "icon",
											className: "size-6 bg-background hover:bg-primary hover:text-primary-foreground active:bg-primary/90 active:text-primary-foreground",
											onClick: () => void updateQuantity(product.id, quantity - 1).catch(() => void 0),
											disabled: isLoading,
											"aria-label": "Μείωση ποσότητας",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "size-3" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-6 text-center text-sm",
											"aria-live": "polite",
											children: quantity
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "outline",
											size: "icon",
											className: "size-6 bg-background hover:bg-primary hover:text-primary-foreground active:bg-primary/90 active:text-primary-foreground",
											onClick: () => void updateQuantity(product.id, quantity + 1).catch(() => void 0),
											disabled: isLoading || quantity >= Math.min(product.stock, 20),
											"aria-label": "Αύξηση ποσότητας",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-3" })
										})
									]
								})]
							})
						]
					}, product.id))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4 border-t p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between text-lg font-semibold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Μερικό σύνολο" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatPrice(totalPrice.toString(), "EUR") })]
						}),
						totalPrice < 70 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm font-medium text-muted-foreground",
							children: [
								"Προσθέστε προϊόντα αξίας",
								" ",
								formatPrice((70 - totalPrice).toFixed(2), "EUR"),
								" ακόμα για δωρεάν μεταφορικά με BoxNow!"
							]
						}),
						totalPrice >= 70 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-medium text-foreground",
							children: "Κερδίσατε δωρεάν μεταφορικά με BoxNow!"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "lg",
							className: "w-full",
							onClick: () => {
								setOpen(false);
								navigate({ to: "/checkout" });
							},
							children: "Συνέχεια στο ταμείο"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-center text-xs text-muted-foreground",
							children: "Τα έξοδα αποστολής υπολογίζονται στο ταμείο."
						})
					]
				})] })
			]
		})]
	});
}
function SiteHeader() {
	const [menuOpen, setMenuOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "bg-primary text-primary-foreground text-center px-4 py-1.5 text-xs font-medium",
		children: "Δωρεάν μεταφορικά με BoxNow για παραγγελίες από 70 €"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "sticky top-0 z-40 border-b border-border/60 bg-background/90 backdrop-blur",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-3 px-4 py-2 md:h-16 md:px-5 md:py-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/",
				onClick: () => {
					requestAnimationFrame(() => {
						window.scrollTo({
							top: 0,
							behavior: "smooth"
						});
					});
				},
				className: "flex shrink-0 items-center gap-2 whitespace-nowrap font-display text-xl font-semibold tracking-tight text-foreground sm:gap-3 sm:text-3xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: logo_pilinimorfi_default,
					alt: "",
					"aria-hidden": "true",
					className: "size-10 object-contain sm:size-12 logo-spin-3d"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Πήλινη Μορφή" })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex shrink-0 items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						"aria-label": "Κύρια πλοήγηση",
						className: "hidden items-center gap-3 whitespace-nowrap text-sm lg:flex",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/special-orders",
								activeOptions: { exact: true },
								activeProps: { className: "border-primary bg-primary text-primary-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground" },
								className: "rounded-md border border-input bg-background px-3 py-2 text-muted-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground",
								children: "Ειδικές Παραγγελίες"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/seminars",
								activeOptions: { exact: true },
								activeProps: { className: "border-primary bg-primary text-primary-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground" },
								className: "rounded-md border border-input bg-background px-3 py-2 text-muted-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground",
								children: "Σεμινάρια"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/about",
								activeOptions: { exact: true },
								activeProps: { className: "border-primary bg-primary text-primary-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground" },
								className: "rounded-md border border-input bg-background px-3 py-2 text-muted-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground",
								children: "Σχετικά με εμάς"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/contact",
								activeOptions: { exact: true },
								activeProps: { className: "border-primary bg-primary text-primary-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground" },
								className: "rounded-md border border-input bg-background px-3 py-2 text-muted-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground",
								children: "Επικοινωνία"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
						open: menuOpen,
						onOpenChange: setMenuOpen,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTrigger, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								size: "icon",
								className: "bg-background hover:bg-primary hover:text-primary-foreground lg:hidden",
								"aria-label": "Άνοιγμα μενού",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
							className: "flex h-full flex-col sm:max-w-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, {
								className: "font-display text-2xl",
								children: "Μενού"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetDescription, { children: "Περιηγηθείτε στις σελίδες της Πήλινης Μορφής." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
								"aria-label": "Πλοήγηση κινητού",
								className: "flex flex-col gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/special-orders",
										activeOptions: { exact: true },
										activeProps: { className: "border-primary bg-primary text-primary-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground" },
										onClick: () => setMenuOpen(false),
										className: "rounded-md border border-input bg-background px-4 py-3 text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground",
										children: "Ειδικές Παραγγελίες"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/seminars",
										activeOptions: { exact: true },
										activeProps: { className: "border-primary bg-primary text-primary-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground" },
										onClick: () => setMenuOpen(false),
										className: "rounded-md border border-input bg-background px-4 py-3 text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground",
										children: "Σεμινάρια"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/about",
										activeOptions: { exact: true },
										activeProps: { className: "border-primary bg-primary text-primary-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground" },
										onClick: () => setMenuOpen(false),
										className: "rounded-md border border-input bg-background px-4 py-3 text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground",
										children: "Σχετικά με εμάς"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/contact",
										activeOptions: { exact: true },
										activeProps: { className: "border-primary bg-primary text-primary-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground" },
										onClick: () => setMenuOpen(false),
										className: "rounded-md border border-input bg-background px-4 py-3 text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground",
										children: "Επικοινωνία"
									})
								]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartDrawer, {})
				]
			})]
		})
	})] });
}
function SiteFooter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "bg-clay-deep text-clay-deep-foreground",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-6xl px-5 py-3.5 md:py-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 md:grid-cols-3 gap-8 items-center md:items-end",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center text-center gap-3 md:items-start md:text-left",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex items-center gap-2 font-display text-xl md:text-2xl font-medium opacity-75 hover:opacity-100",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: logo_pilinimorfi_default,
								alt: "",
								"aria-hidden": "true",
								className: "size-12 object-contain logo-spin-3d"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Πήλινη Μορφή" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-0.5 mt-0.5 text-[10px] opacity-85 leading-tight",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "© 2026 Εργαστήριο κεραμικής Πήλινη Μορφή." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Όλα τα δικαιώματα διατηρούνται." })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center text-center gap-2 text-sm opacity-75 hover:opacity-100 group/phone md:items-center md:text-center md:pb-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm",
							children: "Χειροποίητα κεραμικά, πλασμένα στον τροχό με αγάπη για τον πηλό."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "tel:6980413589",
							className: "inline-flex items-center gap-2 cursor-pointer transition-colors duration-300 opacity-75 hover:text-[#E5A98C]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
								className: "size-4 transition-transform duration-300 group-hover/phone:rotate-12 group-hover/phone:scale-110",
								"aria-hidden": "true"
							}), "698 041 3589"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "group flex flex-col items-center text-center space-y-1 text-sm opacity-75 md:items-end md:text-right md:pb-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/terms",
								className: "relative transition-all duration-300 group-hover:opacity-60 hover:!opacity-100 hover:text-[#E5A98C] after:content-[''] after:block after:h-[1.5px] after:w-0 after:bg-[#E5A98C] after:mx-auto after:transition-all after:duration-300 hover:after:w-full",
								children: "Όροι Χρήσης"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/privacy",
								className: "relative transition-all duration-300 group-hover:opacity-60 hover:!opacity-100 hover:text-[#E5A98C] after:content-[''] after:block after:h-[1.5px] after:w-0 after:bg-[#E5A98C] after:mx-auto after:transition-all after:duration-300 hover:after:w-full",
								children: "Πολιτική Απορρήτου"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/cookies",
								className: "relative transition-all duration-300 group-hover:opacity-60 hover:!opacity-100 hover:text-[#E5A98C] after:content-[''] after:block after:h-[1.5px] after:w-0 after:bg-[#E5A98C] after:mx-auto after:transition-all after:duration-300 hover:after:w-full",
								children: "Πολιτική Cookies"
							})
						]
					})
				]
			})
		})
	});
}
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$11 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Πήλινη Μορφή — Εργαστήριο κεραμικής" },
			{
				name: "description",
				content: "Χειροποίητα κεραμικά και σεμινάρια αγγειοπλαστικής."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Literata:opsz,wght@7..72,400;7..72,500;7..72,600&family=Manrope:wght@400;500;600;700&family=Nunito:wght@400;500;600;700;800&display=swap"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				type: "image/x-icon"
			}
		]
	}),
	loader: ({ context }) => context.queryClient.ensureQueryData(contactQuery),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "el",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", {
			className: "font-sans antialiased",
			children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})]
		})]
	});
}
function RootComponent() {
	const { queryClient } = Route$11.useRouteContext();
	useCartSync();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
		client: queryClient,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "min-h-screen",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, { position: "top-center" })
		]
	});
}
var $$splitComponentImporter$9 = () => import("./routes-DCx8-9VX.mjs");
var Route$10 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "Πήλινη Μορφή — Χειροποίητα κεραμικά" },
		{
			name: "description",
			content: "Χειροποίητα κεραμικά από το εργαστήριο Πήλινη Μορφή και σεμινάρια αγγειοπλαστικής δια ζώσης και online."
		},
		{
			property: "og:title",
			content: "Πήλινη Μορφή — Χειροποίητα κεραμικά"
		},
		{
			property: "og:description",
			content: "Χειροποίητα κεραμικά και σεμινάρια αγγειοπλαστικής."
		}
	] }),
	loader: ({ context }) => context.queryClient.ensureQueryData(homeContentQuery),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./about-C0GVbWl-.mjs");
var Route$9 = createFileRoute("/about")({
	head: () => ({ meta: [
		{ title: "Σχετικά με εμάς — Πήλινη Μορφή" },
		{
			name: "description",
			content: "Η πορεία, το πάθος και η φιλοσοφία του εργαστηρίου κεραμικής Πήλινη Μορφή."
		},
		{
			property: "og:title",
			content: "Σχετικά με εμάς — Πήλινη Μορφή"
		},
		{
			property: "og:description",
			content: "Η πορεία και η φιλοσοφία του εργαστηρίου Πήλινη Μορφή."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	loader: ({ context }) => context.queryClient.ensureQueryData(aboutQuery),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./checkout-Dlf64X_N.mjs");
var Route$8 = createFileRoute("/checkout")({
	head: () => ({ meta: [{ title: "Ταμείο — Πήλινη Μορφή" }, {
		name: "description",
		content: "Ολοκλήρωση παραγγελίας στο e-shop Πήλινη Μορφή."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./contact-B6MBye3d.mjs");
var Route$7 = createFileRoute("/contact")({
	head: () => ({ meta: [
		{ title: "Επικοινωνία — Πήλινη Μορφή" },
		{
			name: "description",
			content: "Στείλτε μας την παραγγελία ή την ερώτησή σας μέσω της φόρμας επικοινωνίας του εργαστηρίου Πήλινη Μορφή."
		},
		{
			property: "og:title",
			content: "Επικοινωνία — Πήλινη Μορφή"
		},
		{
			property: "og:description",
			content: "Φόρμα επικοινωνίας για παραγγελίες και ερωτήσεις."
		}
	] }),
	loader: ({ context }) => context.queryClient.ensureQueryData(contactQuery),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./cookies-SnWEADrw.mjs");
var Route$6 = createFileRoute("/cookies")({
	head: () => ({
		meta: [
			{ title: "Πολιτική Cookies — Πήλινη Μορφή" },
			{
				name: "description",
				content: "Πολιτική cookies του ιστότοπου «Πήλινη Μορφή»: ποια cookies αποθηκεύονται, για ποιον λόγο και πώς τα διαχειρίζεστε."
			},
			{
				property: "og:title",
				content: "Πολιτική Cookies — Πήλινη Μορφή"
			},
			{
				property: "og:description",
				content: "Τι cookies χρησιμοποιεί το εργαστήριο Πήλινη Μορφή και πώς τα διαχειρίζεστε."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				property: "og:url",
				content: "/cookies"
			}
		],
		links: [{
			rel: "canonical",
			href: "/cookies"
		}]
	}),
	loader: ({ context }) => context.queryClient.ensureQueryData(cookiesQuery),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./privacy-BDAF5YVv.mjs");
var Route$5 = createFileRoute("/privacy")({
	head: () => ({
		meta: [
			{ title: "Πολιτική Απορρήτου — Πήλινη Μορφή" },
			{
				name: "description",
				content: "Πώς συλλέγει και χρησιμοποιεί τα προσωπικά σας δεδομένα το κατάστημα «Πήλινη Μορφή»: παραγγελίες, πληρωμές, αποστολή, cookies και τα δικαιώματά σας."
			},
			{
				property: "og:title",
				content: "Πολιτική Απορρήτου — Πήλινη Μορφή"
			},
			{
				property: "og:description",
				content: "Ποια δεδομένα συλλέγουμε, γιατί τα χρειάζεται η παραγγελία σας και ποια δικαιώματα έχετε."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				property: "og:url",
				content: "/privacy"
			}
		],
		links: [{
			rel: "canonical",
			href: "/privacy"
		}]
	}),
	loader: ({ context }) => context.queryClient.ensureQueryData(privacyQuery),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./seminar-terms-B61VfRh7.mjs");
var Route$4 = createFileRoute("/seminar-terms")({
	head: () => ({
		meta: [
			{ title: "Όροι Συμμετοχής Σεμιναρίων — Πήλινη Μορφή" },
			{
				name: "description",
				content: "Όροι συμμετοχής στα σεμινάρια αγγειοπλαστικής «Πήλινη Μορφή»: εγγραφή, προκαταβολή, ακύρωση από εσάς και από το εργαστήριο."
			},
			{
				property: "og:title",
				content: "Όροι Συμμετοχής Σεμιναρίων — Πήλινη Μορφή"
			},
			{
				property: "og:description",
				content: "Πώς κρατάτε τη θέση σας στο σεμινάριο και τι γίνεται σε περίπτωση ακύρωσης."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				property: "og:url",
				content: "/seminar-terms"
			}
		],
		links: [{
			rel: "canonical",
			href: "/seminar-terms"
		}]
	}),
	loader: ({ context }) => Promise.all([context.queryClient.ensureQueryData(seminarTermsQuery), context.queryClient.ensureQueryData(seminarsStatusQuery)]),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./seminars-QwArtOv9.mjs");
var Route$3 = createFileRoute("/seminars")({
	head: () => ({ meta: [
		{ title: "Σεμινάρια αγγειοπλαστικής — Πήλινη Μορφή" },
		{
			name: "description",
			content: "Σεμινάρια αγγειοπλαστικής δια ζώσης στο εργαστήριο και διαδικτυακά μέσω video."
		},
		{
			property: "og:title",
			content: "Σεμινάρια αγγειοπλαστικής — Πήλινη Μορφή"
		},
		{
			property: "og:description",
			content: "Δια ζώσης και online σεμινάρια μέσω video."
		}
	] }),
	loader: ({ context }) => Promise.all([context.queryClient.ensureQueryData(seminarsQuery), context.queryClient.ensureQueryData(seminarsStatusQuery)]),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./special-orders-DS7RaoH6.mjs");
var Route$2 = createFileRoute("/special-orders")({
	head: () => ({ meta: [
		{ title: "Ειδικές Παραγγελίες Χονδρικής — Πήλινη Μορφή" },
		{
			name: "description",
			content: "Δεχόμαστε παραγγελίες χονδρικής για χειροποίητα κεραμικά. Στείλτε μας τις ανάγκες και τις τεχνικές λεπτομέρειες."
		},
		{
			property: "og:title",
			content: "Ειδικές Παραγγελίες — Πήλινη Μορφή"
		},
		{
			property: "og:description",
			content: "Επικοινωνήστε μαζί μας για παραγγελίες χονδρικής και ειδικές κατασκευές."
		}
	] }),
	loader: ({ context }) => context.queryClient.ensureQueryData(specialOrdersQuery),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./terms-Dde8CBBM.mjs");
var Route$1 = createFileRoute("/terms")({
	head: () => ({
		meta: [
			{ title: "Όροι Χρήσης — Πήλινη Μορφή" },
			{
				name: "description",
				content: "Όροι χρήσης του καταστήματος «Πήλινη Μορφή»: το εργαστήριο, τα χειροποίητα προϊόντα, οι παραγγελίες, τα πνευματικά δικαιώματα και ο περιορισμός ευθύνης."
			},
			{
				property: "og:title",
				content: "Όροι Χρήσης — Πήλινη Μορφή"
			},
			{
				property: "og:description",
				content: "Το εργαστήριο, τα προϊόντα, οι παραγγελίες, τα πνευματικά δικαιώματα και ο περιορισμός ευθύνης."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				property: "og:url",
				content: "/terms"
			}
		],
		links: [{
			rel: "canonical",
			href: "/terms"
		}]
	}),
	loader: ({ context }) => context.queryClient.ensureQueryData(termsQuery),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var Route = createFileRoute("/ProductsPM/products")({});
var rootRouteChildren = {
	IndexRoute: Route$10.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$11
	}),
	AboutRoute: Route$9.update({
		id: "/about",
		path: "/about",
		getParentRoute: () => Route$11
	}),
	CheckoutRoute: Route$8.update({
		id: "/checkout",
		path: "/checkout",
		getParentRoute: () => Route$11
	}),
	ContactRoute: Route$7.update({
		id: "/contact",
		path: "/contact",
		getParentRoute: () => Route$11
	}),
	CookiesRoute: Route$6.update({
		id: "/cookies",
		path: "/cookies",
		getParentRoute: () => Route$11
	}),
	MockOrderJourneyRoute: Route$12.update({
		id: "/mock-order-journey",
		path: "/mock-order-journey",
		getParentRoute: () => Route$11
	}),
	MockPaymentRoute: Route$13.update({
		id: "/mock-payment",
		path: "/mock-payment",
		getParentRoute: () => Route$11
	}),
	OrderConfirmationRoute: Route$14.update({
		id: "/order-confirmation",
		path: "/order-confirmation",
		getParentRoute: () => Route$11
	}),
	PrivacyRoute: Route$5.update({
		id: "/privacy",
		path: "/privacy",
		getParentRoute: () => Route$11
	}),
	SeminarTermsRoute: Route$4.update({
		id: "/seminar-terms",
		path: "/seminar-terms",
		getParentRoute: () => Route$11
	}),
	SeminarsRoute: Route$3.update({
		id: "/seminars",
		path: "/seminars",
		getParentRoute: () => Route$11
	}),
	SpecialOrdersRoute: Route$2.update({
		id: "/special-orders",
		path: "/special-orders",
		getParentRoute: () => Route$11
	}),
	TermsRoute: Route$1.update({
		id: "/terms",
		path: "/terms",
		getParentRoute: () => Route$11
	}),
	ProductsPMProductsRoute: Route.update({
		id: "/ProductsPM/products",
		path: "/ProductsPM/products",
		getParentRoute: () => Route$11
	}).lazy(() => import("./products.lazy-D16SMRWs.mjs").then((d) => d.Route)),
	ProductHandleRoute: Route$15.update({
		id: "/product/$handle",
		path: "/product/$handle",
		getParentRoute: () => Route$11
	})
};
var routeTree = Route$11._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
