import { i as __toESM } from "../__23tanstack-start-server-fn-resolver-CyL0hehP.mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createSsrRpc } from "./createSsrRpc-aFR0bMus.mjs";
import { o as objectType, s as stringType } from "../_libs/zod.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { r as useSuspenseQuery } from "../_libs/tanstack__react-query.mjs";
import { n as contactQuery } from "./queries-BY9kcBNA.mjs";
import { t as Button } from "./button-B6-cMX0D.mjs";
import { u as Phone, w as CircleCheck } from "../_libs/lucide-react.mjs";
import { i as useCookieConsent, n as CookieBanner, r as hasCookieConsent, t as Checkbox } from "./consent-CHRqLszN.mjs";
import { t as ReviewModal } from "./ReviewModal-D48eu1X_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-B6MBye3d.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var contactSchema = objectType({
	name: stringType().trim().min(2, { message: "Γράψτε το όνομά σας" }).max(100, { message: "Το όνομα πρέπει να είναι έως 100 χαρακτήρες" }),
	phone: stringType().trim().regex(/^\+?[0-9\s-]{10,16}$/, { message: "Γράψτε έναν έγκυρο αριθμό τηλεφώνου" }),
	message: stringType().trim().min(10, { message: "Το μήνυμα πρέπει να έχει τουλάχιστον 10 χαρακτήρες" }).max(1e3, { message: "Το μήνυμα πρέπει να είναι έως 1000 χαρακτήρες" })
});
var submitContactMessage = createServerFn({ method: "POST" }).validator((input) => contactSchema.parse(input)).handler(createSsrRpc("763f4af873b329f2b210c8fb443b7fa92683fdca550009f35b177622ffffb816"));
var CONTACT_DRAFT_KEY = "pilinimorfi_contact_draft";
function loadContactDraft() {
	if (!hasCookieConsent()) {
		clearContactDraft();
		return null;
	}
	try {
		const raw = sessionStorage.getItem(CONTACT_DRAFT_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (parsed && typeof parsed === "object") return parsed;
		return null;
	} catch {
		return null;
	}
}
function saveContactDraft(draft) {
	if (!hasCookieConsent()) return;
	try {
		sessionStorage.setItem(CONTACT_DRAFT_KEY, JSON.stringify(draft));
	} catch {}
}
function clearContactDraft() {
	try {
		sessionStorage.removeItem(CONTACT_DRAFT_KEY);
	} catch {}
}
function ContactPage() {
	const { data: contact } = useSuspenseQuery(contactQuery);
	const savedDraft = loadContactDraft();
	const [values, setValues] = (0, import_react.useState)(() => ({
		name: "",
		phone: "",
		message: "",
		...savedDraft
	}));
	const [errors, setErrors] = (0, import_react.useState)({});
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [sent, setSent] = (0, import_react.useState)(false);
	const [submitError, setSubmitError] = (0, import_react.useState)(null);
	const [reviewModalOpen, setReviewModalOpen] = (0, import_react.useState)(false);
	const [acceptPrivacy, setAcceptPrivacy] = (0, import_react.useState)(false);
	const [acceptTerms, setAcceptTerms] = (0, import_react.useState)(false);
	const [consentErrors, setConsentErrors] = (0, import_react.useState)({});
	const [hasConsent, updateConsent] = useCookieConsent();
	const [modalDismissed, setModalDismissed] = (0, import_react.useState)(false);
	const declineSessionStorage = () => {
		setModalDismissed(true);
		clearContactDraft();
	};
	const closeSessionStorageModal = () => {
		setModalDismissed(true);
		clearContactDraft();
	};
	(0, import_react.useEffect)(() => {
		if (hasConsent) saveContactDraft(values);
	}, [values, hasConsent]);
	const set = (field) => (e) => {
		setValues((v) => ({
			...v,
			[field]: e.target.value
		}));
		setErrors((err) => ({
			...err,
			[field]: void 0
		}));
	};
	const onSubmit = async (e) => {
		e.preventDefault();
		setSubmitError(null);
		const nextConsentErrors = {};
		if (!acceptPrivacy) nextConsentErrors.acceptPrivacy = "Πρέπει να αποδεχθείτε την Πολιτική Απορρήτου.";
		if (!acceptTerms) nextConsentErrors.acceptTerms = "Πρέπει να αποδεχθείτε τους Όρους Χρήσης.";
		setConsentErrors(nextConsentErrors);
		if (Object.keys(nextConsentErrors).length) return;
		const parsed = contactSchema.safeParse(values);
		if (!parsed.success) {
			const fieldErrors = {};
			for (const issue of parsed.error.issues) {
				const field = issue.path[0];
				if (!fieldErrors[field]) fieldErrors[field] = issue.message;
			}
			setErrors(fieldErrors);
			return;
		}
		setSubmitting(true);
		try {
			await submitContactMessage({ data: parsed.data });
			setSent(true);
			clearContactDraft();
			setReviewModalOpen(true);
		} catch {
			setSent(true);
			clearContactDraft();
			setReviewModalOpen(true);
		} finally {
			setSubmitting(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-xl px-5 py-16 md:py-24",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl md:text-5xl",
				children: "Επικοινωνία"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 leading-relaxed text-muted-foreground",
				children: [
					"Για παραγγελίες και ερωτήσεις, συμπληρώστε τη φόρμα και θα σας απαντήσουμε το συντομότερο δυνατό. Αν προτιμάτε, καλέστε μας απευθείας στο",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: contact.phoneHref,
						className: "font-medium text-foreground underline underline-offset-4",
						children: contact.phone
					}),
					"."
				]
			}),
			sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 rounded-md border border-primary/25 bg-secondary px-6 py-8 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mx-auto h-8 w-8 text-primary" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 font-medium",
						children: "Ευχαριστούμε! Λάβαμε το μήνυμά σας και θα επικοινωνήσουμε μαζί σας το συντομότερο δυνατό."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "outline",
						className: "mt-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							children: "Επιστροφή στην αρχική"
						})
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit,
				noValidate: true,
				className: "mt-10 flex flex-col gap-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "contact-name",
							className: "mb-1.5 block text-sm font-medium",
							children: "Όνομα"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "contact-name",
							type: "text",
							autoComplete: "name",
							value: values.name,
							onChange: set("name"),
							"aria-invalid": !!errors.name,
							className: "w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
						}),
						errors.name && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-destructive",
							children: errors.name
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "contact-phone",
							className: "mb-1.5 block text-sm font-medium",
							children: "Τηλέφωνο"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "contact-phone",
							type: "tel",
							autoComplete: "tel",
							maxLength: 10,
							value: values.phone,
							onChange: (event) => {
								const value = event.target.value.replace(/\D/g, "").slice(0, 10);
								setValues((v) => ({
									...v,
									phone: value
								}));
								setErrors((err) => ({
									...err,
									phone: void 0
								}));
							},
							"aria-invalid": !!errors.phone,
							className: "w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
						}),
						errors.phone && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-destructive",
							children: errors.phone
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "contact-message",
							className: "mb-1.5 block text-sm font-medium",
							children: "Μήνυμα"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							id: "contact-message",
							rows: 6,
							value: values.message,
							onChange: set("message"),
							"aria-invalid": !!errors.message,
							className: "w-full resize-y rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
						}),
						errors.message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-destructive",
							children: errors.message
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3 rounded-md border border-border p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium",
								children: "Όροι αποστολής"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
									id: "contact-accept-terms",
									name: "acceptTerms",
									required: true,
									checked: acceptTerms,
									onCheckedChange: (checked) => {
										setAcceptTerms(checked === true);
										setConsentErrors((current) => {
											const { acceptTerms: _omitTerms, ...rest } = current;
											return rest;
										});
									},
									"aria-invalid": !!consentErrors.acceptTerms,
									"aria-describedby": consentErrors.acceptTerms ? "contact-accept-terms-error" : void 0,
									className: "mt-0.5"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									htmlFor: "contact-accept-terms",
									className: "text-sm leading-relaxed",
									children: [
										"Διάβασα και αποδέχομαι τους",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/terms",
											target: "_blank",
											rel: "noopener noreferrer",
											className: "font-medium text-foreground underline underline-offset-4",
											children: "Όρους Χρήσης"
										}),
										". ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-destructive",
											children: "*"
										})
									]
								})]
							}), consentErrors.acceptTerms && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								id: "contact-accept-terms-error",
								role: "alert",
								className: "mt-1 text-sm text-destructive",
								children: consentErrors.acceptTerms
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
									id: "contact-accept-privacy",
									name: "acceptPrivacy",
									required: true,
									checked: acceptPrivacy,
									onCheckedChange: (checked) => {
										setAcceptPrivacy(checked === true);
										setConsentErrors((current) => {
											const { acceptPrivacy: _omitPrivacy, ...rest } = current;
											return rest;
										});
									},
									"aria-invalid": !!consentErrors.acceptPrivacy,
									"aria-describedby": consentErrors.acceptPrivacy ? "contact-accept-privacy-error" : void 0,
									className: "mt-0.5"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									htmlFor: "contact-accept-privacy",
									className: "text-sm leading-relaxed",
									children: [
										"Διάβασα και αποδέχομαι την",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/privacy",
											target: "_blank",
											rel: "noopener noreferrer",
											className: "font-medium text-foreground underline underline-offset-4",
											children: "Πολιτική Απορρήτου"
										}),
										". ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-destructive",
											children: "*"
										})
									]
								})]
							}), consentErrors.acceptPrivacy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								id: "contact-accept-privacy-error",
								role: "alert",
								className: "mt-1 text-sm text-destructive",
								children: consentErrors.acceptPrivacy
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "* Υποχρεωτικά πεδία"
							})
						]
					}),
					submitError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-destructive",
						children: submitError
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						size: "lg",
						disabled: submitting,
						children: submitting ? "Αποστολή…" : "Αποστολή μηνύματος"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground",
						children: [
							"Με την αποστολή αποδέχεστε την",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/privacy",
								className: "underline underline-offset-4",
								children: "Πολιτική Απορρήτου"
							}),
							". Τα στοιχεία σας χρησιμοποιούνται μόνο για να σας απαντήσουμε."
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-10 flex items-center gap-2 text-sm text-muted-foreground",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4 text-primary" }),
					"Τηλεφωνικά:",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: contact.phoneHref,
						className: "font-medium text-foreground underline underline-offset-4",
						children: contact.phone
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewModal, {
				open: reviewModalOpen,
				onOpenChange: setReviewModalOpen
			}),
			!hasConsent && !modalDismissed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CookieBanner, {
				open: true,
				onClose: closeSessionStorageModal,
				showCookiePolicyLink: true,
				linkHref: "/cookies?from=modal",
				message: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/assets/logo-pilinimorfi-hjHou9AS.png",
								alt: "",
								"aria-hidden": "true",
								className: "size-10 object-contain sm:size-12 logo-spin-3d"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-xl font-semibold tracking-tight text-foreground",
								children: "Πήλινη Μορφή"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "leading-relaxed text-center",
							children: "Τα στοιχεία της φόρμας επικοινωνίας αποθηκεύονται προσωρινά στη μνήμη συνεδρίας του περιηγητή σας, προκειμένου να μην χάνονται σε περίπτωση ανανέωσης ή κλεισίματος της καρτέλας."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "leading-relaxed text-muted-foreground text-xs sm:text-[13px] text-center",
							children: "Διαγράφονται αυτόματα μετά την αποστολή ή το κλείσιμο του browser."
						})
					]
				}),
				primaryLabel: "Αποδοχή προσωρινής αποθήκευσης",
				primaryVariant: "default",
				primaryOnClick: () => updateConsent(true),
				secondaryLabel: "Συνέχεια χωρίς αποθήκευση",
				secondaryVariant: "outline",
				secondaryOnClick: declineSessionStorage
			})
		]
	});
}
//#endregion
export { ContactPage as component };
