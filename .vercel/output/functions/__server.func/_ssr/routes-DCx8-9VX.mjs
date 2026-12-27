import { i as __toESM } from "../__23tanstack-start-server-fn-resolver-CyL0hehP.mjs";
import { S as useNavigate, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { c as formatPrice } from "./shopify-DxAwZw_j.mjs";
import { i as getGoogleReviewUrl, n as getDeviceReview, o as submitDeviceReview, t as getClientIpHash } from "./reviews-BlQ6AkrV.mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { i as useQuery, o as useQueryClient, r as useSuspenseQuery } from "../_libs/tanstack__react-query.mjs";
import { a as homeContentQuery, i as deviceReviewSummaryQuery, l as productsQuery } from "./queries-BY9kcBNA.mjs";
import { t as useCartStore } from "./cartStore-peM0nIsI.mjs";
import { t as Button } from "./button-B6-cMX0D.mjs";
import { D as ChevronLeft, E as ChevronRight, S as Clock, b as ExternalLink, g as MapPin, r as Video } from "../_libs/lucide-react.mjs";
import { r as useDeviceId, t as ReviewStarsWidget } from "./ReviewStars-CC7xc7U9.mjs";
import { n as ShareProductButton, t as ProductAttributes } from "./ShareProductButton-Dn8CCCYT.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-BHgEEegB.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DCx8-9VX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProductCard({ product }) {
	const image = product.imageUrl;
	const navigate = useNavigate();
	const addItem = useCartStore((state) => state.addItem);
	const isLoading = useCartStore((state) => state.isLoading);
	const cartItems = useCartStore((state) => state.items) ?? [];
	const cartQuantity = cartItems.find((item) => item.product.id === product.id)?.quantity ?? 0;
	const atMaxStock = product.stock > 0 && cartQuantity >= product.stock;
	async function addToCart() {
		try {
			await addItem(product);
			toast.success("Προστέθηκε στο καλάθι", { description: product.title });
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Δεν ήταν δυνατή η προσθήκη στο καλάθι.");
		}
	}
	async function buyNow() {
		if (!cartItems.some((item) => item.product.id === product.id)) await addItem(product);
		navigate({ to: "/checkout" });
	}
	function saveScrollAndNavigate() {
		try {
			sessionStorage.setItem("pilinimorfi_home_scroll", String(window.scrollY));
		} catch {}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "product-card group relative flex h-full flex-col border-[#C27D5E]/50 hover:border-[#C27D5E] border-[1px] rounded-xl bg-transparent p-4 shadow-soft",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/product/$handle",
			params: { handle: product.handle },
			tabIndex: -1,
			"aria-hidden": "true",
			onClick: saveScrollAndNavigate,
			className: "relative block aspect-square w-full overflow-hidden rounded-lg bg-muted shadow-soft",
			children: image ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: image,
				alt: product.title,
				loading: "lazy",
				width: 1e3,
				height: 1e3,
				className: "h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-full w-full bg-muted flex items-center justify-center text-muted-foreground/40" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex flex-1 flex-col",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-h-12 items-baseline justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/product/$handle",
						params: { handle: product.handle },
						onClick: saveScrollAndNavigate,
						className: "font-display text-lg leading-snug after:absolute after:inset-0 after:content-[''] hover:text-primary",
						children: product.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "shrink-0 font-semibold",
						children: formatPrice(product.price.amount, product.price.currencyCode)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareProductButton, {
						product,
						className: "relative z-10"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductAttributes, { product })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-auto flex flex-col gap-1 pt-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "default",
						className: "relative z-10 border border-input bg-background text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground disabled:bg-muted disabled:text-muted-foreground disabled:cursor-not-allowed text-sm add-to-cart-btn",
						onClick: () => void addToCart(),
						disabled: isLoading || product.stock <= 0 || atMaxStock,
						children: atMaxStock ? "Βρίσκεται στο καλάθι" : "Προσθήκη στο καλάθι"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "default",
						className: "relative z-10 h-8 border border-input bg-background text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground disabled:bg-muted disabled:text-muted-foreground disabled:cursor-not-allowed text-sm buy-now-btn",
						onClick: () => void buyNow(),
						disabled: isLoading || product.stock <= 0,
						children: "Αγορά Τώρα"
					})]
				})
			]
		})]
	}) });
}
/**
* Common product categories. The catalog also includes product types managed
* from the admin form, so new categories do not require a code change.
*/
var CATEGORIES = [
	"Μπολ",
	"Βάζα",
	"Πιάτα",
	"Κούπες",
	"Τασάκια",
	"Ρεσό"
];
var ALL = "Όλα";
var PAGE_SIZE = 6;
function Index() {
	const { data: content } = useSuspenseQuery(homeContentQuery);
	const { hero, about, seminarsStatus, seminarsCta } = content;
	const products = useQuery(productsQuery);
	const deviceReviews = useQuery(deviceReviewSummaryQuery);
	const googleReviewUrl = getGoogleReviewUrl();
	const deviceId = useDeviceId();
	const queryClient = useQueryClient();
	const [userRating, setUserRating] = (0, import_react.useState)(null);
	const [ipHash, setIpHash] = (0, import_react.useState)(null);
	const [submittingReview, setSubmittingReview] = (0, import_react.useState)(false);
	const [category, setCategory] = (0, import_react.useState)(ALL);
	const [page, setPage] = (0, import_react.useState)(1);
	(0, import_react.useEffect)(() => {
		const savedScroll = sessionStorage.getItem("pilinimorfi_home_scroll");
		if (savedScroll && !products.isLoading && products.data) {
			window.scrollTo({
				top: Number(savedScroll),
				behavior: "instant"
			});
			sessionStorage.removeItem("pilinimorfi_home_scroll");
		}
	}, [products.isLoading, products.data]);
	(0, import_react.useEffect)(() => {
		let mounted = true;
		getClientIpHash().then((hash) => {
			if (mounted) setIpHash(hash);
		});
		if (deviceId) getDeviceReview(deviceId).then((result) => {
			if (mounted) setUserRating(result.rating);
		}).catch(() => {});
		return () => {
			mounted = false;
		};
	}, [deviceId]);
	const handleRate = async (rating) => {
		if (!deviceId) return;
		setSubmittingReview(true);
		try {
			const result = await submitDeviceReview({ data: {
				deviceId,
				rating,
				ipHash: ipHash ?? void 0
			} });
			setUserRating(rating);
			if (result.averageRating !== null) queryClient.setQueryData(deviceReviewSummaryQuery.queryKey, {
				averageRating: result.averageRating,
				reviewCount: result.reviewCount
			});
			queryClient.invalidateQueries({ queryKey: ["reviews", "device-summary"] });
		} finally {
			setSubmittingReview(false);
		}
	};
	const productTypes = (products.data ?? []).map((product) => product.productType).filter((type) => Boolean(type));
	const normalizeCategory = (name) => {
		if (name.trim().toLocaleLowerCase("el") === "βάζο") return "Βάζα";
		return name;
	};
	const rawCategories = [.../* @__PURE__ */ new Set([...CATEGORIES, ...productTypes])];
	const categories = [...new Set(rawCategories.map(normalizeCategory))];
	const visible = (products.data ?? []).filter((p) => {
		const prodCat = normalizeCategory(p.productType ?? "");
		return category === ALL || prodCat === category;
	});
	const pageCount = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
	const currentPage = Math.min(page, pageCount);
	const paged = visible.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
	const selectCategory = (c) => {
		setCategory(c);
		setPage(1);
	};
	const goToPage = (n) => {
		setPage(n);
		document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: hero.image,
					alt: "",
					width: 1600,
					height: 1008,
					className: "absolute inset-0 h-full w-full object-cover"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-clay-deep/80 via-clay-deep/40 to-transparent" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-end px-5 pb-14 pt-24 text-clay-deep-foreground md:justify-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "inline-block w-fit px-2 py-1.5 rounded-full border border-amber-200/50 bg-transparent backdrop-blur-[2px] text-amber-100 text-xs uppercase tracking-widest",
							children: hero.eyebrow
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-3 max-w-xl font-display text-5xl font-medium leading-[1.05] md:text-7xl",
							children: hero.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 max-w-md text-base opacity-90 md:text-lg",
							children: hero.subtitle
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								size: "lg",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#products",
									children: "Δείτε τα προϊόντα"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								size: "lg",
								variant: "secondary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/seminars",
									children: "Σεμινάρια"
								})
							})]
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			"aria-labelledby": "reviews-heading",
			className: "border-b border-border bg-secondary",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-5 py-4 md:py-5 text-left",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3 md:flex-row md:items-start md:justify-between w-full",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-start gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium uppercase tracking-wider text-primary pl-[2px]",
							children: "Η ΓΝΩΜΗ ΣΑΣ ΜΕΤΡΑΕΙ"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: "reviews-heading",
							className: "mt-0 font-display text-2xl md:text-3xl",
							children: "Η εμπιστοσύνη σας μας εμπνέει"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-start gap-1",
						children: [deviceReviews.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium uppercase tracking-wider text-primary transition-opacity opacity-75 pl-[2px]",
							children: "ΑΞΙΟΛΟΓΗΣΤΕ ΜΑΣ"
						}) : deviceReviews.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "alert",
							className: "text-sm text-destructive pl-[2px]",
							children: "Δεν ήταν δυνατή η φόρτωση των αξιολογήσεων."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium uppercase tracking-wider text-primary transition-opacity opacity-75 pl-[2px]",
							children: "ΑΞΙΟΛΟΓΗΣΤΕ ΜΑΣ"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "inline-flex items-center gap-2 mt-2.5",
							children: !deviceReviews.isPending && !deviceReviews.isError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewStarsWidget, {
								averageRating: deviceReviews.data?.averageRating ?? null,
								reviewCount: deviceReviews.data?.reviewCount ?? 0,
								userRating,
								onRate: handleRate,
								submitting: submittingReview,
								showHint: false,
								starsFirst: true,
								starSize: "large",
								ratingDisplay: true
							})
						})]
					})]
				}), googleReviewUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "link",
					className: "h-auto p-0 mt-4 md:mt-0 md:ml-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: googleReviewUrl,
						target: "_blank",
						rel: "noopener noreferrer",
						children: ["Αξιολογήστε μας στο Google", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
							className: "ml-1 size-4",
							"aria-hidden": "true"
						})]
					})
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "products",
			className: "mx-auto max-w-6xl scroll-mt-20 px-5 py-20",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mb-6 flex items-end justify-between",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-3xl md:text-4xl",
						children: "Τα κεραμικά μας"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-6 text-sm text-muted-foreground",
					children: "Προσθέστε τα αγαπημένα σας στο καλάθι και συνεχίστε στο ταμείο."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-10 flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "category",
						className: "text-base font-bold text-primary",
						children: "Κατηγορία:"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: category,
						onValueChange: selectCategory,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							id: "category",
							className: "w-56",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
							className: "bg-background",
							children: [ALL, ...categories].map((c) => {
								const count = c === ALL ? products.data?.length ?? 0 : (products.data ?? []).filter((p) => normalizeCategory(p.productType ?? "") === c).length;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
									value: c,
									className: "focus:bg-primary focus:text-primary-foreground",
									children: [
										c,
										" (",
										count,
										")"
									]
								}, c);
							})
						})]
					})]
				}),
				products.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3",
					children: [
						0,
						1,
						2,
						3,
						4,
						5
					].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "aspect-square animate-pulse rounded-md bg-muted" }, i))
				}) : products.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					role: "alert",
					className: "rounded-md border border-destructive/30 p-6 text-center text-destructive",
					children: "Δεν ήταν δυνατή η φόρτωση του καταλόγου. Δοκιμάστε ξανά αργότερα."
				}) : visible.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3",
					children: paged.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product: p }, p.id))
				}), pageCount > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					"aria-label": "Σελιδοποίηση προϊόντων",
					className: "mt-12 flex items-center justify-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "icon",
							onClick: () => goToPage(currentPage - 1),
							disabled: currentPage === 1,
							"aria-label": "Προηγούμενη σελίδα",
							className: "hover:border-primary hover:bg-primary/10 hover:text-primary transition-colors",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {})
						}),
						Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: n === currentPage ? "default" : "outline",
							size: "icon",
							onClick: () => goToPage(n),
							"aria-label": `Σελίδα ${n}`,
							"aria-current": n === currentPage ? "page" : void 0,
							className: n === currentPage ? "bg-primary text-primary-foreground hover:bg-primary/90" : "hover:border-primary hover:bg-primary/10 hover:text-primary transition-colors",
							children: n
						}, n)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "icon",
							onClick: () => goToPage(currentPage + 1),
							disabled: currentPage === pageCount,
							"aria-label": "Επόμενη σελίδα",
							className: "hover:border-primary hover:bg-primary/10 hover:text-primary transition-colors",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {})
						})
					]
				})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-md border border-dashed py-16 text-center text-muted-foreground",
					children: "Δεν βρέθηκαν προϊόντα ακόμη."
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-secondary",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: about.image,
					alt: "Χέρια που πλάθουν πηλό στον τροχό",
					loading: "lazy",
					width: 1008,
					height: 1200,
					className: "aspect-[4/5] w-full rounded-md object-cover shadow-soft"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-3xl md:text-4xl",
						children: about.title
					}),
					about.paragraphs.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 leading-relaxed text-secondary-foreground/85",
						children: t
					}, i)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-8 border-t border-border pt-5 leading-relaxed text-secondary-foreground/85",
						children: [
							"Ευχαριστούμε το",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: about.sponsor.href,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "inline-block align-middle overflow-hidden rounded-full border border-primary transition-all duration-200 hover:scale-105 hover:opacity-90 hover:shadow-md",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: "/spin.png",
									alt: about.sponsor.name,
									className: "h-3.5 w-auto overflow-hidden rounded-full"
								})
							}),
							" ",
							"για την ευγενή χορηγία στα πρώτα μας βήματα."
						]
					})
				] })]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-5 py-20 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl md:text-4xl",
					children: seminarsCta.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mx-auto mt-4 max-w-lg text-muted-foreground",
					children: seminarsCta.subtitle
				}),
				!seminarsStatus.available && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto mt-6 max-w-lg rounded-md border border-primary/25 bg-secondary px-5 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-center justify-center gap-2 text-sm font-medium text-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4 text-primary" }), seminarsStatus.notice]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: [
							"Για ενημέρωση όταν ξεκινήσουν ξανά, καλέστε στο",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: seminarsStatus.contact.phoneHref,
								className: "font-medium text-foreground underline underline-offset-4",
								children: seminarsStatus.contact.phone
							}),
							"."
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-col justify-center gap-3 sm:flex-row",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						size: "lg",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/seminars",
							hash: "in-person",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {}), "Σεμινάρια δια ζώσης"]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						size: "lg",
						variant: "outline",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/seminars",
							hash: "online",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, {}), "Online σεμινάρια μέσω video"]
						})
					})]
				})
			]
		})
	] });
}
//#endregion
export { Index as component };
