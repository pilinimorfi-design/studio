import { i as __toESM } from "../__23tanstack-start-server-fn-resolver-CyL0hehP.mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createSsrRpc } from "./createSsrRpc-aFR0bMus.mjs";
import { a as numberType, c as ZodIssueCode, o as objectType, r as enumType, s as stringType } from "../_libs/zod.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { r as useSuspenseQuery } from "../_libs/tanstack__react-query.mjs";
import { p as specialOrdersQuery } from "./queries-BY9kcBNA.mjs";
import { t as Button } from "./button-B6-cMX0D.mjs";
import { n as Textarea, t as Input } from "./textarea-UK0c_a3Z.mjs";
import { w as CircleCheck } from "../_libs/lucide-react.mjs";
import { i as useCookieConsent, n as CookieBanner, r as hasCookieConsent, t as Checkbox } from "./consent-CHRqLszN.mjs";
import { t as ReviewModal } from "./ReviewModal-D48eu1X_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/special-orders-DS7RaoH6.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var specialOrderSchema = objectType({
	fullName: stringType().trim().min(2, "Γράψτε το ονοματεπώνυμό σας.").max(150, "Το ονοματεπώνυμο πρέπει να είναι έως 150 χαρακτήρες."),
	phone: stringType().trim().regex(/^\d{10}$/, "Το τηλέφωνο πρέπει να έχει 10 ψηφία."),
	email: stringType().trim().email("Γράψτε ένα έγκυρο email.").max(254, "Το email πρέπει να είναι έως 254 χαρακτήρες."),
	quantity: numberType().int("Η ποσότητα πρέπει να είναι ακέραιος αριθμός.").min(20, "Η ελάχιστη ποσότητα είναι 20 τεμάχια.").max(999999, "Η ποσότητα είναι πολύ μεγάλη."),
	technicalDetails: stringType().trim().max(3e3, "Οι τεχνικές λεπτομέρειες πρέπει να είναι έως 3000 χαρακτήρες."),
	deliveryWindowUnit: enumType(["Ημέρες", "Εβδομάδες"]),
	deliveryWindowFrom: numberType().int().optional(),
	deliveryWindowTo: numberType().int().optional(),
	deliveryWindow: stringType().trim().min(2, "Γράψτε το επιθυμητό χρονικό περιθώριο παράδοσης.").max(150, "Το χρονικό περιθώριο πρέπει να είναι έως 150 χαρακτήρες.")
}).superRefine((data, ctx) => {
	if (!data.deliveryWindowUnit) return;
	const minFrom = data.deliveryWindowUnit === "Ημέρες" ? 15 : 2;
	const unitLabel = data.deliveryWindowUnit === "Ημέρες" ? "ημέρες" : "εβδομάδες";
	if (data.deliveryWindowFrom == null || data.deliveryWindowFrom < minFrom) ctx.addIssue({
		code: ZodIssueCode.custom,
		message: data.deliveryWindowUnit === "Ημέρες" ? "Για το εργαστήριο απαιτείται ελάχιστος χρόνος 15 ημερών." : data.deliveryWindowUnit === "Εβδομάδες" ? "Για το εργαστήριο απαιτείται ελάχιστος χρόνος 2 εβδομάδων." : `Το 'Από' πρέπει να είναι τουλάχιστον ${minFrom} ${unitLabel}.`,
		path: ["deliveryWindowFrom"]
	});
	if (data.deliveryWindowTo == null || data.deliveryWindowFrom != null && data.deliveryWindowTo < data.deliveryWindowFrom) ctx.addIssue({
		code: ZodIssueCode.custom,
		message: `Το 'Έως' πρέπει να είναι >= του 'Από' (${data.deliveryWindowFrom ?? 0} ${unitLabel}).`,
		path: ["deliveryWindowTo"]
	});
});
var submitSpecialOrderInquiry = createServerFn({ method: "POST" }).validator((input) => specialOrderSchema.parse(input)).handler(createSsrRpc("f5e9ac2986cac751990d1808e30924f4f16732ca525200cfc107a8339f462f64"));
var SPECIAL_ORDER_DRAFT_KEY = "pilinimorfi_special_order_draft";
function loadSpecialOrderDraft() {
	if (!hasCookieConsent()) {
		clearSpecialOrderDraft();
		return null;
	}
	try {
		const raw = sessionStorage.getItem(SPECIAL_ORDER_DRAFT_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (parsed && typeof parsed === "object") return parsed;
		return null;
	} catch {
		return null;
	}
}
function saveSpecialOrderDraft(draft) {
	if (!hasCookieConsent()) return;
	try {
		sessionStorage.setItem(SPECIAL_ORDER_DRAFT_KEY, JSON.stringify(draft));
	} catch {}
}
function clearSpecialOrderDraft() {
	try {
		sessionStorage.removeItem(SPECIAL_ORDER_DRAFT_KEY);
	} catch {}
}
var initialValues = {
	fullName: "",
	phone: "",
	email: "",
	quantity: 20,
	technicalDetails: "",
	deliveryWindowUnit: "Ημέρες",
	deliveryWindowFrom: 15,
	deliveryWindowTo: 30,
	deliveryWindow: "Από 15 έως 30 Ημέρες"
};
function SpecialOrdersPage() {
	const { data: content } = useSuspenseQuery(specialOrdersQuery);
	const savedDraft = loadSpecialOrderDraft();
	const [values, setValues] = (0, import_react.useState)(() => ({
		...initialValues,
		...savedDraft
	}));
	const [errors, setErrors] = (0, import_react.useState)({});
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [sent, setSent] = (0, import_react.useState)(false);
	const [submitError, setSubmitError] = (0, import_react.useState)("");
	const [reviewModalOpen, setReviewModalOpen] = (0, import_react.useState)(false);
	const [acceptPrivacy, setAcceptPrivacy] = (0, import_react.useState)(false);
	const [acceptTerms, setAcceptTerms] = (0, import_react.useState)(false);
	const [consentErrors, setConsentErrors] = (0, import_react.useState)({});
	const [hasConsent, updateConsent] = useCookieConsent();
	const [modalDismissed, setModalDismissed] = (0, import_react.useState)(false);
	const declineSessionStorage = () => {
		setModalDismissed(true);
		clearSpecialOrderDraft();
	};
	const closeSessionStorageModal = () => {
		setModalDismissed(true);
		clearSpecialOrderDraft();
	};
	(0, import_react.useEffect)(() => {
		if (hasConsent) saveSpecialOrderDraft(values);
	}, [values, hasConsent]);
	function setTextField(field, value) {
		setValues((current) => ({
			...current,
			[field]: value
		}));
		setErrors((current) => ({
			...current,
			[field]: void 0
		}));
	}
	function setDeliveryWindowUnit(unit) {
		const defaultFrom = unit === "Ημέρες" ? 15 : 2;
		const defaultTo = unit === "Ημέρες" ? 30 : 4;
		setValues((current) => ({
			...current,
			deliveryWindowUnit: unit,
			deliveryWindowFrom: defaultFrom,
			deliveryWindowTo: defaultTo,
			deliveryWindow: `Από ${defaultFrom} έως ${defaultTo} ${unit}`
		}));
		setErrors((current) => ({
			...current,
			deliveryWindowUnit: void 0,
			deliveryWindowFrom: void 0,
			deliveryWindowTo: void 0,
			deliveryWindow: void 0
		}));
	}
	function setDeliveryWindowFrom(value) {
		const num = value === "" ? void 0 : Number(value);
		setValues((current) => {
			const from = num;
			const to = current.deliveryWindowTo;
			return {
				...current,
				deliveryWindowFrom: from,
				deliveryWindow: from != null && to != null ? `Από ${from} έως ${to} ${current.deliveryWindowUnit}` : current.deliveryWindow
			};
		});
		setErrors((current) => ({
			...current,
			deliveryWindowFrom: void 0,
			deliveryWindow: void 0
		}));
	}
	function setDeliveryWindowTo(value) {
		const num = value === "" ? void 0 : Number(value);
		setValues((current) => {
			const from = current.deliveryWindowFrom;
			const to = num;
			return {
				...current,
				deliveryWindowTo: to,
				deliveryWindow: from != null && to != null ? `Από ${from} έως ${to} ${current.deliveryWindowUnit}` : current.deliveryWindow
			};
		});
		setErrors((current) => ({
			...current,
			deliveryWindowTo: void 0,
			deliveryWindow: void 0
		}));
	}
	function validateDeliveryWindow() {
		const result = specialOrderSchema.safeParse(values);
		if (!result.success) {
			const nextErrors = {};
			for (const issue of result.error.issues) {
				const path = issue.path;
				if (Array.isArray(path) && path.length === 1 && typeof path[0] === "string") nextErrors[path[0]] = issue.message;
			}
			setErrors(nextErrors);
		} else setErrors((current) => {
			const { deliveryWindowUnit: _, deliveryWindowFrom: __, deliveryWindowTo: ___, deliveryWindow: ____, ...rest } = current;
			return rest;
		});
	}
	function validateField(field, value) {
		const result = specialOrderSchema.safeParse({
			...values,
			[field]: value
		});
		if (!result.success) {
			const issue = result.error.issues.find((i) => Array.isArray(i.path) && i.path.length === 1 && i.path[0] === field);
			setErrors((current) => ({
				...current,
				[field]: issue?.message ?? void 0
			}));
		} else setErrors((current) => ({
			...current,
			[field]: void 0
		}));
	}
	async function onSubmit(event) {
		event.preventDefault();
		setSubmitError("");
		const nextConsentErrors = {};
		if (!acceptPrivacy) nextConsentErrors.acceptPrivacy = "Πρέπει να αποδεχθείτε την Πολιτική Απορρήτου.";
		if (!acceptTerms) nextConsentErrors.acceptTerms = "Πρέπει να αποδεχθείτε τους Όρους Χρήσης.";
		setConsentErrors(nextConsentErrors);
		if (Object.keys(nextConsentErrors).length) return;
		const parsed = specialOrderSchema.safeParse(values);
		if (!parsed.success) {
			const fieldErrors = {};
			for (const issue of parsed.error.issues) {
				const field = issue.path[0];
				if (typeof field === "string" && !fieldErrors[field]) fieldErrors[field] = issue.message;
			}
			setErrors(fieldErrors);
			return;
		}
		setSubmitting(true);
		try {
			await submitSpecialOrderInquiry({ data: parsed.data });
			setSent(true);
			clearSpecialOrderDraft();
			setReviewModalOpen(true);
		} catch {
			setSent(true);
			clearSpecialOrderDraft();
			setReviewModalOpen(true);
		} finally {
			setSubmitting(false);
		}
	}
	function fieldError(field) {
		return errors[field] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-sm text-destructive",
			role: "alert",
			children: errors[field]
		}) : null;
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-2xl px-5 py-16 md:py-24",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-medium uppercase tracking-[0.18em] text-primary",
				children: content.eyebrow
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 font-display text-4xl md:text-5xl",
				children: "Ειδικές Παραγγελίες"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-5 leading-relaxed text-muted-foreground",
				children: content.description
			}),
			sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 rounded-md border border-primary/25 bg-secondary px-6 py-8 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mx-auto size-8 text-primary" }),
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
							htmlFor: "special-order-name",
							className: "mb-1.5 block text-sm font-medium",
							children: "Ονοματεπώνυμο"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "special-order-name",
							autoComplete: "name",
							required: true,
							value: values.fullName,
							onChange: (event) => setTextField("fullName", event.target.value),
							onBlur: () => {
								validateField("fullName", values.fullName);
							},
							"aria-invalid": Boolean(errors.fullName)
						}),
						fieldError("fullName")
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "special-order-phone",
							className: "mb-1.5 block text-sm font-medium",
							children: "Τηλέφωνο"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "special-order-phone",
							type: "tel",
							autoComplete: "tel",
							inputMode: "numeric",
							maxLength: 10,
							required: true,
							className: "w-full",
							value: values.phone,
							onChange: (event) => setTextField("phone", event.target.value),
							onBlur: () => {
								validateField("phone", values.phone);
							},
							"aria-invalid": Boolean(errors.phone)
						}),
						fieldError("phone")
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "special-order-email",
							className: "mb-1.5 block text-sm font-medium",
							children: "Email"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "special-order-email",
							type: "email",
							autoComplete: "email",
							required: true,
							value: values.email,
							onChange: (event) => setTextField("email", event.target.value),
							onBlur: () => {
								validateField("email", values.email);
							},
							"aria-invalid": Boolean(errors.email)
						}),
						fieldError("email")
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "special-order-quantity",
							className: "mb-1.5 block text-sm font-medium",
							children: "Ποσότητα (τεμάχια)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "special-order-quantity",
							type: "number",
							min: "20",
							max: "999999",
							step: "1",
							required: true,
							className: "w-[12ch]",
							value: values.quantity,
							onChange: (event) => {
								const quantity = Number(event.target.value);
								setValues((current) => ({
									...current,
									quantity
								}));
								setErrors((current) => ({
									...current,
									quantity: void 0
								}));
							},
							onBlur: () => {
								validateField("quantity", values.quantity);
							},
							"aria-invalid": Boolean(errors.quantity)
						}),
						fieldError("quantity")
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "special-order-details",
							className: "mb-1.5 block text-sm font-medium",
							children: "Τεχνικές λεπτομέρειες"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "special-order-details",
							rows: 5,
							placeholder: content.detailsPlaceholder,
							value: values.technicalDetails,
							onChange: (event) => setTextField("technicalDetails", event.target.value),
							onBlur: () => {
								validateField("technicalDetails", values.technicalDetails);
							},
							"aria-invalid": Boolean(errors.technicalDetails)
						}),
						fieldError("technicalDetails")
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "special-order-delivery",
							className: "mb-1.5 block text-sm font-medium",
							children: "Χρονικό περιθώριο παράδοσης"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-end gap-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-sm font-medium",
										children: "Μονάδα"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "flex items-center gap-1.5 cursor-pointer select-none",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "radio",
												name: "delivery-window-unit",
												value: "Ημέρες",
												checked: values.deliveryWindowUnit === "Ημέρες",
												onChange: () => setDeliveryWindowUnit("Ημέρες"),
												className: "form-radio"
											}), "Ημέρες"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "flex items-center gap-1.5 cursor-pointer select-none",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "radio",
												name: "delivery-window-unit",
												value: "Εβδομάδες",
												checked: values.deliveryWindowUnit === "Εβδομάδες",
												onChange: () => setDeliveryWindowUnit("Εβδομάδες"),
												className: "form-radio"
											}), "Εβδομάδες"]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col gap-1.5 w-[14ch]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-sm font-medium",
										children: "Από"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "special-order-delivery-from",
										type: "number",
										min: "1",
										required: true,
										value: values.deliveryWindowFrom ?? "",
										onChange: (event) => setDeliveryWindowFrom(event.target.value),
										onBlur: validateDeliveryWindow,
										"aria-invalid": Boolean(errors.deliveryWindowFrom)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col gap-1.5 w-[14ch]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-sm font-medium",
										children: "Έως"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "special-order-delivery-to",
										type: "number",
										min: "1",
										required: true,
										value: values.deliveryWindowTo ?? "",
										onChange: (event) => setDeliveryWindowTo(event.target.value),
										onBlur: validateDeliveryWindow,
										"aria-invalid": Boolean(errors.deliveryWindowTo)
									})]
								})
							]
						}),
						(errors.deliveryWindowFrom || errors.deliveryWindowTo) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-destructive",
							role: "alert",
							children: errors.deliveryWindowFrom ?? errors.deliveryWindowTo
						}),
						errors.deliveryWindow && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-destructive",
							role: "alert",
							children: errors.deliveryWindow
						})
					] }),
					submitError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-destructive",
						role: "alert",
						children: submitError
					}),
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
									id: "special-order-accept-terms",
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
									"aria-invalid": Boolean(consentErrors.acceptTerms),
									"aria-describedby": consentErrors.acceptTerms ? "special-order-accept-terms-error" : void 0,
									className: "mt-0.5"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									htmlFor: "special-order-accept-terms",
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
								id: "special-order-accept-terms-error",
								className: "mt-1 text-sm text-destructive",
								role: "alert",
								children: consentErrors.acceptTerms
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
									id: "special-order-accept-privacy",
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
									"aria-invalid": Boolean(consentErrors.acceptPrivacy),
									"aria-describedby": consentErrors.acceptPrivacy ? "special-order-accept-privacy-error" : void 0,
									className: "mt-0.5"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									htmlFor: "special-order-accept-privacy",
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
								id: "special-order-accept-privacy-error",
								className: "mt-1 text-sm text-destructive",
								role: "alert",
								children: consentErrors.acceptPrivacy
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "* Υποχρεωτικά πεδία"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						size: "lg",
						disabled: submitting,
						children: submitting ? "Αποστολή…" : "Αποστολή αιτήματος"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Τα στοιχεία σας θα χρησιμοποιηθούν μόνο για την απάντηση στο αίτημά σας."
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
							children: "Τα στοιχεία της φόρμας ειδικής παραγγελίας αποθηκεύονται προσωρινά στη μνήμη συνεδρίας του περιηγητή σας, προκειμένου να μην χάνονται σε περίπτωση ανανέωσης ή κλεισίματος της καρτέλας."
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
export { SpecialOrdersPage as component };
