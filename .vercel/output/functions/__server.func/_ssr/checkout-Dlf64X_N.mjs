import { i as __toESM } from "../__23tanstack-start-server-fn-resolver-CyL0hehP.mjs";
import { S as useNavigate, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createSsrRpc } from "./createSsrRpc-aFR0bMus.mjs";
import { o as objectType, s as stringType, t as arrayType } from "../_libs/zod.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as formatPrice } from "./shopify-DxAwZw_j.mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { n as packBoxNowItems, t as BOXNOW_PACKAGES } from "./shipping-BBkZMeDC.mjs";
import { t as useCartStore } from "./cartStore-peM0nIsI.mjs";
import { n as cn, t as Button } from "./button-B6-cMX0D.mjs";
import { n as Textarea, t as Input } from "./textarea-UK0c_a3Z.mjs";
import { A as ArrowLeft, C as Circle, f as Package, g as MapPin, n as WalletCards, v as Info, x as CreditCard } from "../_libs/lucide-react.mjs";
import { i as useCookieConsent, n as CookieBanner, t as Checkbox } from "./consent-CHRqLszN.mjs";
import { t as createSimulatedOrder } from "./orders-CdJYzp9V.mjs";
import { n as RadioGroupIndicator, r as RadioGroupItem$1, t as RadioGroup$1 } from "../_libs/@radix-ui/react-radio-group+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/checkout-Dlf64X_N.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var RadioGroup = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroup$1, {
		className: cn("grid gap-2", className),
		...props,
		ref
	});
});
RadioGroup.displayName = RadioGroup$1.displayName;
var RadioGroupItem = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem$1, {
		ref,
		className: cn("aspect-square h-4 w-4 rounded-full border border-primary text-primary shadow cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50", className),
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupIndicator, {
			className: "flex items-center justify-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "h-3.5 w-3.5 fill-primary" })
		})
	});
});
RadioGroupItem.displayName = RadioGroupItem$1.displayName;
function parseBoxNowLocker(selected) {
	if (!selected || typeof selected !== "object") return null;
	const data = selected;
	const id = typeof data["boxnowLockerId"] === "string" ? data["boxnowLockerId"].trim() : "";
	const name = typeof data["boxnowLockerName"] === "string" ? data["boxnowLockerName"].trim() : "";
	if (!id || id.length > 100 || !name || name.length > 300) return null;
	const address = data["boxnowLockerAddressLine1"];
	const postalCode = data["boxnowLockerPostalCode"];
	return {
		id,
		name,
		addressLine: typeof address === "string" && address.trim().length <= 300 ? address.trim() || null : null,
		postalCode: typeof postalCode === "string" && postalCode.trim().length <= 32 ? postalCode.trim() || null : null
	};
}
function getBoxNowPartnerId(value) {
	if (!value || !/^\d+$/.test(value)) return null;
	const partnerId = Number(value);
	return Number.isSafeInteger(partnerId) && partnerId > 0 ? partnerId : null;
}
var BOXNOW_WIDGET_SCRIPT = "https://widget-cdn.boxnow.gr/map-widget/client/v5.js";
function BoxNowLockerPicker({ onSelect }) {
	const onSelectRef = (0, import_react.useRef)(onSelect);
	const [scriptError, setScriptError] = (0, import_react.useState)(false);
	const partnerIdValue = {
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SSR": true,
		"TSS_DEV_SERVER": "false",
		"TSS_DEV_SSR_STYLES_BASEPATH": "/",
		"TSS_DEV_SSR_STYLES_ENABLED": "true",
		"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
		"TSS_INLINE_CSS_ENABLED": "false",
		"TSS_ROUTER_BASEPATH": "",
		"TSS_SERVER_FN_BASE": "/_serverFn/",
		"VITE_SUPABASE_PROJECT_ID": "xhucnpfaihqclffmcapn",
		"VITE_SUPABASE_PUBLISHABLE_KEY": "sb_publishable_0vFjl_5UdyRaNR1ikqzzIw_cRW3eRkx",
		"VITE_SUPABASE_URL": "https://xhucnpfaihqclffmcapn.supabase.co"
	}["VITE_BOXNOW_PARTNER_ID"];
	const partnerId = getBoxNowPartnerId(partnerIdValue);
	const [selectionError, setSelectionError] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		onSelectRef.current = onSelect;
	}, [onSelect]);
	(0, import_react.useEffect)(() => {
		if (!partnerId) return;
		window._bn_map_widget_config = {
			type: "popup",
			partnerId,
			parentElement: "#boxnowmap",
			afterSelect: (selection) => {
				const locker = parseBoxNowLocker(selection);
				if (!locker) {
					setSelectionError("Δεν ήταν δυνατή η ανάγνωση των στοιχείων της επιλεγμένης θυρίδας.");
					return;
				}
				setSelectionError("");
				onSelectRef.current(locker);
			}
		};
		if (document.querySelector(`script[src="${BOXNOW_WIDGET_SCRIPT}"]`)) return;
		const script = document.createElement("script");
		script.src = BOXNOW_WIDGET_SCRIPT;
		script.async = true;
		script.defer = true;
		script.dataset["boxnowWidget"] = "true";
		const handleScriptError = () => setScriptError(true);
		script.addEventListener("error", handleScriptError, { once: true });
		document.head.appendChild(script);
		return () => script.removeEventListener("error", handleScriptError);
	}, [partnerId]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		id: "boxnowmap",
		className: "space-y-3",
		children: [
			!partnerId && !partnerIdValue && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "status",
				className: "text-sm text-muted-foreground",
				children: "Ο χάρτης BoxNow θα ενεργοποιηθεί μόλις ρυθμιστεί το Partner ID."
			}),
			!partnerId && partnerIdValue && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "text-sm text-destructive",
				children: "Το BoxNow Partner ID δεν είναι έγκυρο. Ελέγξτε τη ρύθμιση της εφαρμογής."
			}),
			scriptError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "text-sm text-destructive",
				children: "Δεν ήταν δυνατή η φόρτωση του χάρτη BoxNow. Δοκιμάστε ξανά αργότερα."
			}),
			selectionError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "text-sm text-destructive",
				children: selectionError
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				type: "button",
				variant: "outline",
				className: "boxnow-map-widget-button w-full",
				disabled: !partnerId || scriptError,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-4" }), "Επιλογή BoxNow Locker στον χάρτη"]
			})
		]
	});
}
var postalCodeSchema = stringType().regex(/^\d{5}$/, "Ο ταχυδρομικός κώδικας πρέπει να έχει 5 ψηφία.");
arrayType(objectType({ address: objectType({
	postcode: stringType().optional(),
	city: stringType().optional(),
	town: stringType().optional(),
	village: stringType().optional(),
	hamlet: stringType().optional(),
	municipality: stringType().optional(),
	city_district: stringType().optional(),
	county: stringType().optional(),
	state: stringType().optional()
}).passthrough().optional() }));
var lookupGreekPostalCode = createServerFn({ method: "POST" }).validator((input) => postalCodeSchema.parse(input)).handler(createSsrRpc("8443cf6e8030bdb789b57feba807417ee74d701e1756617fdb7c64896976d582"));
var CHECKOUT_DRAFT_KEY = "pilinimorfi_checkout_draft";
function loadDraft() {
	try {
		const raw = sessionStorage.getItem(CHECKOUT_DRAFT_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (parsed && typeof parsed === "object") return parsed;
		return null;
	} catch {
		return null;
	}
}
function saveDraft(draft) {
	try {
		sessionStorage.setItem(CHECKOUT_DRAFT_KEY, JSON.stringify(draft));
	} catch {}
}
function CheckoutPage() {
	const items = useCartStore((state) => state.items);
	const cartToken = useCartStore((state) => state.cartToken);
	const draft = loadDraft();
	const [paymentMethod, setPaymentMethod] = (0, import_react.useState)(draft?.paymentMethod ?? "everypay");
	const [shippingMethod, setShippingMethod] = (0, import_react.useState)(draft?.shippingMethod ?? "boxnow");
	const [selectedLockers, setSelectedLockers] = (0, import_react.useState)(draft?.selectedLockers ?? {});
	const [postalCode, setPostalCode] = (0, import_react.useState)(draft?.postalCode ?? "");
	const [city, setCity] = (0, import_react.useState)(draft?.city ?? "");
	const [village, setVillage] = (0, import_react.useState)(draft?.village ?? "");
	const [county, setCounty] = (0, import_react.useState)(draft?.county ?? "");
	const [postalCodeStatus, setPostalCodeStatus] = (0, import_react.useState)("");
	const [isSubmitting, setIsSubmitting] = (0, import_react.useState)(false);
	const [submitError, setSubmitError] = (0, import_react.useState)("");
	const [fieldErrors, setFieldErrors] = (0, import_react.useState)({});
	const [acceptPrivacy, setAcceptPrivacy] = (0, import_react.useState)(false);
	const [acceptTerms, setAcceptTerms] = (0, import_react.useState)(false);
	const [consentErrors, setConsentErrors] = (0, import_react.useState)({});
	const [customerName, setCustomerName] = (0, import_react.useState)(draft?.customerName ?? "");
	const [email, setEmail] = (0, import_react.useState)(draft?.email ?? "");
	const [phone, setPhone] = (0, import_react.useState)(draft?.phone ?? "");
	const [shippingAddress, setShippingAddress] = (0, import_react.useState)(draft?.shippingAddress ?? "");
	const [shippingNotes, setShippingNotes] = (0, import_react.useState)(draft?.shippingNotes ?? "");
	const navigate = useNavigate();
	const [hasConsent, updateConsent] = useCookieConsent();
	const acceptCookies = () => {
		updateConsent(true);
	};
	const goBack = () => {
		try {
			sessionStorage.setItem("open_cart_drawer", "true");
		} catch {}
		navigate({ to: "/" });
	};
	(0, import_react.useEffect)(() => {
		saveDraft({
			customerName,
			email,
			phone,
			shippingAddress,
			shippingNotes,
			shippingMethod,
			paymentMethod,
			postalCode,
			city,
			village,
			county,
			selectedLockers
		});
	}, [
		customerName,
		email,
		phone,
		shippingAddress,
		shippingNotes,
		shippingMethod,
		paymentMethod,
		postalCode,
		city,
		village,
		county,
		selectedLockers
	]);
	const cityWasEdited = (0, import_react.useRef)(false);
	const countyWasEdited = (0, import_react.useRef)(false);
	const subtotal = items.reduce((sum, item) => sum + Number(item.product.price.amount) * item.quantity, 0);
	const boxNowPacking = (0, import_react.useMemo)(() => packBoxNowItems(items.map(({ product, quantity }) => ({
		productId: product.id,
		title: product.title,
		quantity,
		heightCm: product.heightCm,
		lengthCm: product.lengthCm,
		widthCm: product.widthCm
	}))), [items]);
	const boxNowShipping = boxNowPacking.packages.reduce((total, parcel) => total + parcel.price, 0);
	const isFreeShipping = subtotal >= 70;
	const orderTotal = subtotal + (shippingMethod === "boxnow" ? isFreeShipping ? 0 : boxNowShipping : items.length > 0 ? 12 : 0);
	const boxNowPackageKey = JSON.stringify(boxNowPacking.packages.map((parcel) => [parcel.size, parcel.items.map(({ productId, quantity }) => [productId, quantity])]));
	const activeBoxNowPackage = boxNowPacking.packages.findIndex((_, index) => !selectedLockers[index]);
	function getFieldError(field, value, municipality = city, villageName = village) {
		const trimmed = value.trim();
		switch (field) {
			case "customerName": return trimmed.length < 2 || trimmed.length > 150 ? "Γράψτε το ονοματεπώνυμό σας." : "";
			case "email": return trimmed.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed) ? "Γράψτε ένα έγκυρο email." : "";
			case "phone": return /^\d{10}$/.test(trimmed) ? "" : "Το τηλέφωνο πρέπει να έχει 10 ψηφία.";
			case "shippingAddress": return trimmed.length < 3 || trimmed.length > 300 ? "Γράψτε Διεύθυνση" : "";
			case "postalCode": return /^\d{5}$/.test(trimmed) ? "" : "Γράψτε έγκυρο ΤΚ";
			case "city":
				if (trimmed.length < 2 || trimmed.length > 150) return "Συμπληρώστε τον Δήμο";
				return municipality.trim().length + villageName.trim().length + 3 > 150 ? "Ο Δήμος και η Πόλη πρέπει να έχουν έως 150 χαρακτήρες συνολικά." : "";
			case "village":
				if (trimmed.length < 2 || trimmed.length > 150) return "Συμπληρώστε την Πόλη";
				return municipality.trim().length + trimmed.length + 3 > 150 ? "Ο Δήμος και η Πόλη πρέπει να έχουν έως 150 χαρακτήρες συνολικά." : "";
			case "county": return trimmed.length > 150 ? "Ο Νομός πρέπει να έχει έως 150 χαρακτήρες." : "";
			case "shippingNotes": return trimmed.length > 1e3 ? "Τα σχόλια πρέπει να έχουν έως 1000 χαρακτήρες." : "";
			case "locker": return trimmed ? "" : "Επιλέξτε πρώτα θυρίδα BoxNow.";
		}
		return "";
	}
	function validateField(field, value) {
		setFieldErrors((current) => ({
			...current,
			[field]: getFieldError(field, value, field === "city" ? value : city, field === "village" ? value : village) || void 0
		}));
	}
	function updateFieldError(field, value) {
		if (!fieldErrors[field]) return;
		setFieldErrors((current) => {
			const municipality = field === "city" ? value : city;
			const villageName = field === "village" ? value : village;
			const next = {
				...current,
				[field]: getFieldError(field, value, municipality, villageName) || void 0
			};
			if (field === "city" || fieldErrors.city && field === "village") next.city = getFieldError("city", municipality, municipality, villageName) || void 0;
			if (field === "village" || fieldErrors.village && field === "city") next.village = getFieldError("village", villageName, municipality, villageName) || void 0;
			return next;
		});
	}
	function validateConsents(privacy, terms) {
		const next = {};
		if (!privacy) next.acceptPrivacy = "Πρέπει να αποδεχθείτε την Πολιτική Απορρήτου.";
		if (!terms) next.acceptTerms = "Πρέπει να αποδεχθείτε τους Όρους Χρήσης.";
		setConsentErrors(next);
		return next;
	}
	function renderFieldError(field) {
		const message = fieldErrors[field];
		return message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			id: `checkout-${field}-error`,
			role: "alert",
			className: "mt-1.5 text-sm text-destructive",
			children: message
		}) : null;
	}
	function getCheckoutErrorMessage(error) {
		if (error instanceof Error && error.message.toLocaleLowerCase("el").includes("απόθεμα")) return "Το απόθεμα άλλαξε. Ενημερώστε το καλάθι και δοκιμάστε ξανά.";
		return "Δεν ήταν δυνατή η δημιουργία της παραγγελίας. Ελέγξτε τα στοιχεία και δοκιμάστε ξανά.";
	}
	function getServerValidationErrors(error) {
		if (!(error instanceof Error)) return null;
		try {
			const details = JSON.parse(error.message);
			if (!Array.isArray(details)) return null;
			const fieldMap = {
				customerName: "customerName",
				email: "email",
				phone: "phone",
				shippingAddress: "shippingAddress",
				shippingPostalCode: "postalCode",
				shippingCity: "city",
				shippingCounty: "county",
				shippingNotes: "shippingNotes"
			};
			const messages = {
				customerName: "Γράψτε το ονοματεπώνυμό σας.",
				email: "Γράψτε ένα έγκυρο email.",
				phone: "Το τηλέφωνο πρέπει να έχει 10 ψηφία.",
				shippingAddress: "Γράψτε Διεύθυνση",
				postalCode: "Γράψτε έγκυρο ΤΚ",
				city: "Συμπληρώστε τον Δήμο και την Πόλη.",
				county: "Ελέγξτε τον Νομό.",
				shippingNotes: "Ελέγξτε τα σχόλια παράδοσης."
			};
			const errors = {};
			for (const issue of details) {
				if (typeof issue !== "object" || issue === null || !("path" in issue)) continue;
				const path = issue.path;
				if (!Array.isArray(path)) continue;
				const sourceField = path.find((part) => typeof part === "string");
				const field = sourceField ? fieldMap[sourceField] : void 0;
				if (field && messages[field]) errors[field] = messages[field];
			}
			return Object.keys(errors).length ? errors : null;
		} catch {
			return null;
		}
	}
	async function submitSimulatedCheckout(event) {
		event.preventDefault();
		setSubmitError("");
		setFieldErrors({});
		const missingConsents = validateConsents(acceptPrivacy, acceptTerms);
		if (Object.keys(missingConsents).length) {
			document.getElementById("checkout-consents")?.scrollIntoView({ behavior: "smooth" });
			return;
		}
		if (paymentMethod !== "everypay") {
			setSubmitError("Η προσομοίωση υποστηρίζει προσωρινά μόνο πληρωμή με κάρτα.");
			return;
		}
		if (!cartToken) {
			setSubmitError("Δεν βρέθηκε το ενεργό καλάθι. Ανανεώστε τη σελίδα και δοκιμάστε ξανά.");
			return;
		}
		const municipality = city.trim();
		const villageName = village.trim();
		const shippingCity = shippingMethod === "acs" ? `${municipality} / ${villageName}` : "";
		const shippingCounty = county.trim();
		const errors = {};
		const fieldValues = [
			["customerName", customerName.trim()],
			["email", email.trim()],
			["phone", phone.trim()]
		];
		if (shippingMethod === "acs") fieldValues.push(["shippingAddress", shippingAddress.trim()], ["postalCode", postalCode], ["city", municipality], ["village", villageName], ["county", shippingCounty]);
		else if (activeBoxNowPackage >= 0) errors.locker = getFieldError("locker", "");
		fieldValues.push(["shippingNotes", shippingNotes.trim()]);
		for (const [field, value] of fieldValues) {
			const message = getFieldError(field, value, municipality, villageName);
			if (message) errors[field] = message;
		}
		setFieldErrors(errors);
		if (Object.keys(errors).length) {
			const fieldIds = {
				customerName: "checkout-name",
				email: "checkout-email",
				phone: "checkout-phone",
				shippingAddress: "checkout-address",
				postalCode: "checkout-postal-code",
				city: "checkout-city",
				village: "checkout-village",
				county: "checkout-county",
				shippingNotes: "checkout-delivery-notes"
			};
			const invalidField = Object.keys(errors)[0];
			if (invalidField === "locker") document.getElementById("checkout-locker-picker")?.scrollIntoView({ behavior: "smooth" });
			else {
				const fieldId = invalidField ? fieldIds[invalidField] : void 0;
				if (fieldId) document.getElementById(fieldId)?.focus();
			}
			return;
		}
		setIsSubmitting(true);
		try {
			const checkout = await createSimulatedOrder({ data: {
				cartToken,
				customerName: customerName.trim(),
				email: email.trim(),
				phone: phone.trim(),
				shippingMethod,
				lockerId: selectedLockers[0]?.id ?? "",
				lockerName: selectedLockers[0]?.name ?? "",
				lockerAddressLine: selectedLockers[0]?.addressLine ?? "",
				lockerPostalCode: selectedLockers[0]?.postalCode ?? "",
				shippingPackages: shippingMethod === "boxnow" ? boxNowPacking.packages.map((parcel, index) => ({
					size: parcel.size,
					volumeCm3: parcel.volumeCm3,
					items: parcel.items.map(({ productId, quantity }) => ({
						productId,
						quantity
					})),
					locker: selectedLockers[index] ? {
						id: selectedLockers[index].id,
						name: selectedLockers[index].name,
						addressLine: selectedLockers[index].addressLine ?? "",
						postalCode: selectedLockers[index].postalCode ?? ""
					} : null
				})) : [{
					size: "acs",
					volumeCm3: null,
					items: items.map(({ product, quantity }) => ({
						productId: product.id,
						quantity
					})),
					locker: null
				}],
				shippingAddress: shippingAddress.trim(),
				shippingPostalCode: postalCode,
				shippingCity,
				shippingCounty,
				shippingNotes: shippingNotes.trim()
			} });
			saveDraft({
				customerName,
				email,
				phone,
				shippingAddress,
				shippingNotes,
				shippingMethod,
				paymentMethod,
				postalCode,
				city,
				village,
				county,
				selectedLockers
			});
			window.location.assign(checkout.paymentUrl);
		} catch (error) {
			const serverErrors = getServerValidationErrors(error);
			if (serverErrors) setFieldErrors(serverErrors);
			else setSubmitError(getCheckoutErrorMessage(error));
			setIsSubmitting(false);
		}
	}
	(0, import_react.useEffect)(() => {
		if (shippingMethod !== "acs" || !/^\d{5}$/.test(postalCode)) {
			setPostalCodeStatus("");
			return;
		}
		let active = true;
		const timeout = window.setTimeout(async () => {
			setPostalCodeStatus("Αναζητείται Δήμος/Πόλη και Νομός…");
			try {
				const address = await lookupGreekPostalCode({ data: postalCode });
				if (!active) return;
				if (!address) {
					setPostalCodeStatus("Δεν βρέθηκε αντιστοιχία. Συμπληρώστε Δήμο/Πόλη, Χωριό και Νομό χειροκίνητα.");
					return;
				}
				const cityFilled = Boolean(address.city && !cityWasEdited.current);
				const countyFilled = Boolean(address.county && !countyWasEdited.current);
				if (cityFilled) setCity(address.city ?? "");
				if (countyFilled) setCounty(address.county ?? "");
				if (cityFilled && countyFilled) setPostalCodeStatus("Ο Δήμος/Πόλη και ο Νομός συμπληρώθηκαν αυτόματα. Συμπληρώστε το Χωριό.");
				else if (cityFilled || countyFilled) setPostalCodeStatus(`Συμπληρώθηκε αυτόματα ${cityFilled ? "ο Δήμος/Πόλη" : "ο Νομός"}. Ελέγξτε και συμπληρώστε τα υπόλοιπα πεδία, μαζί με το Χωριό.`);
				else setPostalCodeStatus("Ελέγξτε και, αν χρειάζεται, συμπληρώστε Δήμο/Πόλη, Χωριό και Νομό.");
			} catch {
				if (active) setPostalCodeStatus("Η αυτόματη αναζήτηση δεν ήταν διαθέσιμη. Συμπληρώστε Δήμο/Πόλη, Χωριό και Νομό χειροκίνητα.");
			}
		}, 400);
		return () => {
			active = false;
			window.clearTimeout(timeout);
		};
	}, [postalCode, shippingMethod]);
	(0, import_react.useEffect)(() => {
		if (boxNowPacking.error && shippingMethod === "boxnow") setShippingMethod("acs");
	}, [boxNowPacking.error, shippingMethod]);
	(0, import_react.useEffect)(() => {
		setSelectedLockers({});
	}, [boxNowPackageKey]);
	if (!items.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-2xl px-5 py-20 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-3xl",
			children: "Το καλάθι είναι άδειο"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			className: "mt-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				children: "Επιστροφή στα προϊόντα"
			})
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "",
		style: { minHeight: "100vh" },
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-5 py-12 md:py-16",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "inline-flex items-center gap-2 text-sm text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), "Επιστροφή στα προϊόντα"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-5 font-display text-4xl",
					children: "Ταμείο"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "status",
					className: "mt-3 flex max-w-3xl gap-3 rounded-md border border-primary/30 bg-secondary p-4 text-sm text-secondary-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "mt-0.5 size-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Η ολοκλήρωση παραγγελίας και η πληρωμή δεν είναι διαθέσιμες σε αυτό το περιβάλλον. Δεν θα γίνει χρέωση ή αποστολή από αυτή τη σελίδα." })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-lg border border-border bg-card p-6 shadow-soft md:p-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl",
							children: "Στοιχεία επισκέπτη"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							className: "mt-6 space-y-7",
							noValidate: true,
							onSubmit: (event) => void submitSimulatedCheckout(event),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-xs text-muted-foreground",
									children: "Τα στοιχεία που συμπληρώνετε αποθηκεύονται προσωρινά στην μνήμη συνεδρίας του περιηγητή μόνο για να είναι εύκολη η επανάληψη στην περίπτωση αποτυχίας πληρωμής. Διαγράφονται αυτόματα μόλις ολοκληρωθεί επιτυχώς η πληρωμή ή κλείσετε την καρτέλα."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												htmlFor: "checkout-name",
												className: "mb-1.5 block text-sm font-medium",
												children: "Ονοματεπώνυμο"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "checkout-name",
												name: "customerName",
												autoComplete: "name",
												required: true,
												value: customerName,
												"aria-invalid": Boolean(fieldErrors.customerName),
												"aria-describedby": fieldErrors.customerName ? "checkout-customerName-error" : void 0,
												onBlur: (event) => validateField("customerName", event.target.value),
												onChange: (event) => {
													setCustomerName(event.target.value);
													updateFieldError("customerName", event.target.value);
												}
											}),
											renderFieldError("customerName")
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												htmlFor: "checkout-email",
												className: "mb-1.5 block text-sm font-medium",
												children: "Email"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "checkout-email",
												name: "email",
												type: "email",
												autoComplete: "email",
												required: true,
												value: email,
												"aria-invalid": Boolean(fieldErrors.email),
												"aria-describedby": fieldErrors.email ? "checkout-email-error" : void 0,
												onBlur: (event) => validateField("email", event.target.value),
												onChange: (event) => {
													setEmail(event.target.value);
													updateFieldError("email", event.target.value);
												}
											}),
											renderFieldError("email")
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												htmlFor: "checkout-phone",
												className: "mb-1.5 block text-sm font-medium",
												children: "Τηλέφωνο επικοινωνίας"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "checkout-phone",
												name: "phone",
												type: "tel",
												autoComplete: "tel",
												inputMode: "numeric",
												maxLength: 10,
												required: true,
												value: phone,
												"aria-invalid": Boolean(fieldErrors.phone),
												"aria-describedby": fieldErrors.phone ? "checkout-phone-error" : void 0,
												onBlur: (event) => validateField("phone", event.target.value),
												onChange: (event) => {
													const value = event.target.value.replace(/\D/g, "").slice(0, 10);
													setPhone(value);
													updateFieldError("phone", value);
												}
											}),
											renderFieldError("phone")
										] })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
									className: "font-display text-xl",
									children: "Τρόπος αποστολής"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(RadioGroup, {
									value: shippingMethod,
									onValueChange: (value) => {
										if (value === "boxnow" || value === "acs") {
											if (value === "boxnow" && boxNowPacking.error) return;
											setShippingMethod(value);
											setFieldErrors((current) => ({
												...current,
												locker: void 0
											}));
										}
									},
									className: "mt-3",
									"aria-label": "Τρόπος αποστολής",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										htmlFor: "shipping-boxnow",
										className: `flex items-start gap-3 rounded-md border border-border p-4 ${boxNowPacking.error ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, {
											id: "shipping-boxnow",
											value: "boxnow",
											className: "mt-1",
											disabled: Boolean(boxNowPacking.error)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block font-medium",
											children: "BoxNow Locker"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mt-1 block text-sm text-muted-foreground",
											children: boxNowPacking.error ? boxNowPacking.error : `${boxNowPacking.packages.length} ${boxNowPacking.packages.length === 1 ? "δέμα" : "δέματα"} — ${isFreeShipping ? "Δωρεάν" : formatPrice(boxNowShipping.toString(), "EUR") + ". Η χρέωση περιλαμβάνει συσκευασία."}`
										})] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										htmlFor: "shipping-acs",
										className: "flex cursor-pointer items-start gap-3 rounded-md border border-border p-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, {
											id: "shipping-acs",
											value: "acs",
											className: "mt-1"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block font-medium",
											children: "ACS Courier"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "mt-1 block text-sm text-muted-foreground",
											children: [
												"Παράδοση στη διεύθυνσή σας — προσωρινά",
												" ",
												formatPrice(12 .toString(), "EUR"),
												" ανά δέμα, συμπεριλαμβανομένης της συσκευασίας."
											]
										})] })]
									})]
								})] }),
								shippingMethod === "boxnow" && !boxNowPacking.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-4 p-3 rounded-lg border border-border bg-muted/50",
									children: isFreeShipping ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-medium text-foreground",
										children: "Κερδίσατε δωρεάν μεταφορικά με BoxNow!"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm font-medium text-foreground",
										children: [
											"Προσθέστε προϊόντα αξίας",
											" ",
											formatPrice((70 - subtotal).toFixed(2), "EUR"),
											" ακόμα για δωρεάν μεταφορικά με BoxNow!"
										]
									})
								}) : null,
								shippingMethod === "acs" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
									className: "space-y-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
											className: "font-display text-xl",
											children: "Διεύθυνση παράδοσης"
										}),
										boxNowPacking.error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-2 p-3 rounded-lg border border-border bg-muted/50",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-medium text-foreground",
												children: "Η αποστολή γίνεται αποκλειστικά με Courier λόγω των διαστάσεων του προϊόντος."
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												htmlFor: "checkout-postal-code",
												className: "mb-1.5 block text-sm font-medium",
												children: "Ταχυδρομικός κώδικας"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "checkout-postal-code",
												autoComplete: "postal-code",
												inputMode: "numeric",
												maxLength: 5,
												pattern: "[0-9]{5}",
												required: true,
												className: "sm:max-w-[calc(50%-0.625rem)]",
												value: postalCode,
												"aria-invalid": Boolean(fieldErrors.postalCode),
												"aria-describedby": fieldErrors.postalCode ? "checkout-postalCode-error" : void 0,
												onBlur: (event) => validateField("postalCode", event.target.value),
												onChange: (event) => {
													const value = event.target.value.replace(/\D/g, "").slice(0, 5);
													setPostalCode(value);
													updateFieldError("postalCode", value);
													setCity("");
													setVillage("");
													setCounty("");
													setFieldErrors((current) => ({
														...current,
														postalCode: current.postalCode ? getFieldError("postalCode", value) || void 0 : void 0,
														city: void 0,
														village: void 0,
														county: void 0
													}));
													cityWasEdited.current = false;
													countyWasEdited.current = false;
												}
											}),
											renderFieldError("postalCode"),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-1.5 text-xs text-muted-foreground",
												children: [
													"Η αναζήτηση περιοχής παρέχεται από",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
														href: "https://www.openstreetmap.org/copyright",
														target: "_blank",
														rel: "noreferrer",
														className: "underline underline-offset-2",
														children: "OpenStreetMap"
													}),
													"."
												]
											}),
											postalCodeStatus && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												role: "status",
												className: "mt-1.5 text-xs text-muted-foreground",
												children: postalCodeStatus
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												htmlFor: "checkout-county",
												className: "mb-1.5 block text-sm font-medium",
												children: "Νομός"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "checkout-county",
												autoComplete: "address-level1",
												value: county,
												"aria-invalid": Boolean(fieldErrors.county),
												"aria-describedby": fieldErrors.county ? "checkout-county-error" : void 0,
												onBlur: (event) => validateField("county", event.target.value),
												onChange: (event) => {
													countyWasEdited.current = true;
													setCounty(event.target.value);
													updateFieldError("county", event.target.value);
												}
											}),
											renderFieldError("county")
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid gap-5 sm:grid-cols-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													htmlFor: "checkout-city",
													className: "mb-1.5 block text-sm font-medium",
													children: "Δήμος"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "checkout-city",
													autoComplete: "address-level2",
													required: true,
													value: city,
													"aria-invalid": Boolean(fieldErrors.city),
													"aria-describedby": fieldErrors.city ? "checkout-city-error" : void 0,
													onBlur: (event) => validateField("city", event.target.value),
													onChange: (event) => {
														cityWasEdited.current = true;
														setCity(event.target.value);
														updateFieldError("city", event.target.value);
													}
												}),
												renderFieldError("city")
											] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													htmlFor: "checkout-village",
													className: "mb-1.5 block text-sm font-medium",
													children: "Πόλη"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "checkout-village",
													autoComplete: "address-level3",
													placeholder: "π.χ. Μπολάτι",
													required: true,
													value: village,
													"aria-invalid": Boolean(fieldErrors.village),
													"aria-describedby": fieldErrors.village ? "checkout-village-error" : void 0,
													onBlur: (event) => validateField("village", event.target.value),
													onChange: (event) => {
														setVillage(event.target.value);
														updateFieldError("village", event.target.value);
													}
												}),
												renderFieldError("village")
											] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												htmlFor: "checkout-address",
												className: "mb-1.5 block text-sm font-medium",
												children: "Οδός και αριθμός"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "checkout-address",
												name: "shippingAddress",
												autoComplete: "street-address",
												required: true,
												value: shippingAddress,
												"aria-invalid": Boolean(fieldErrors.shippingAddress),
												"aria-describedby": fieldErrors.shippingAddress ? "checkout-shippingAddress-error" : void 0,
												onBlur: (event) => validateField("shippingAddress", event.target.value),
												onChange: (event) => {
													setShippingAddress(event.target.value);
													updateFieldError("shippingAddress", event.target.value);
												}
											}),
											renderFieldError("shippingAddress")
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												htmlFor: "checkout-delivery-notes",
												className: "mb-1.5 block text-sm font-medium",
												children: "Σχόλια παράδοσης"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
												id: "checkout-delivery-notes",
												name: "shippingNotes",
												placeholder: "Πρόσθεσε σχόλια παράδοσης",
												autoComplete: "off",
												value: shippingNotes,
												"aria-invalid": Boolean(fieldErrors.shippingNotes),
												"aria-describedby": fieldErrors.shippingNotes ? "checkout-shippingNotes-error" : void 0,
												onBlur: (event) => validateField("shippingNotes", event.target.value),
												onChange: (event) => {
													setShippingNotes(event.target.value);
													updateFieldError("shippingNotes", event.target.value);
												}
											}),
											renderFieldError("shippingNotes")
										] })
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
									className: "min-w-0 space-y-4 rounded-md border border-border bg-muted/40 p-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
											className: "px-2 font-display text-xl",
											children: "Δέματα και lockers BoxNow"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Ο όγκος των συσκευασμένων προϊόντων χωρίζει αυτόματα την παραγγελία σε δέματα. Επιλέξτε ξεχωριστό locker για κάθε δέμα."
										}),
										boxNowPacking.packages.map((parcel, index) => {
											const parcelSize = BOXNOW_PACKAGES.find((size) => size.size === parcel.size);
											const locker = selectedLockers[index];
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-md border border-border bg-card p-4",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-start justify-between gap-3",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "font-medium",
														children: [
															"Δέμα ",
															index + 1,
															" — ",
															parcelSize.label,
															" (",
															parcelSize.heightCm,
															" ×",
															" ",
															parcelSize.lengthCm,
															" × ",
															parcelSize.widthCm,
															" cm)"
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-sm text-muted-foreground",
														children: [
															"Όγκος ",
															parcel.volumeCm3.toLocaleString("el-GR"),
															" cm³ ·",
															" ",
															formatPrice(parcel.price.toString(), "EUR")
														]
													})] }), locker && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-right text-sm",
														children: [
															locker.name,
															locker.addressLine && ` — ${locker.addressLine}`,
															locker.postalCode && `, ${locker.postalCode}`
														]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
													className: "mt-2 text-sm text-muted-foreground",
													children: parcel.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
														item.title,
														" × ",
														item.quantity
													] }, item.productId))
												})]
											}, index);
										}),
										activeBoxNowPackage >= 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											id: "checkout-locker-picker",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mb-3 text-sm font-medium",
												children: [
													"Επιλέξτε locker για το δέμα ",
													activeBoxNowPackage + 1,
													"."
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BoxNowLockerPicker, { onSelect: (locker) => {
												setSelectedLockers((current) => ({
													...current,
													[activeBoxNowPackage]: locker
												}));
												setFieldErrors((current) => ({
													...current,
													locker: void 0
												}));
											} })]
										}),
										renderFieldError("locker")
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
									className: "font-display text-xl",
									children: "Τρόπος πληρωμής"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(RadioGroup, {
									value: paymentMethod,
									onValueChange: (value) => {
										if (value === "everypay" || value === "cod") setPaymentMethod(value);
									},
									className: "mt-3",
									"aria-label": "Τρόπος πληρωμής",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										htmlFor: "payment-everypay",
										className: "flex cursor-pointer items-start gap-3 rounded-md border border-border p-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, {
												id: "payment-everypay",
												value: "everypay",
												className: "mt-1"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "mt-0.5 size-4 shrink-0 text-muted-foreground" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block font-medium",
												children: "Κάρτα μέσω EveryPay"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mt-1 block text-sm text-muted-foreground",
												children: "Η ανακατεύθυνση πληρωμής θα ενεργοποιηθεί μετά τη διασύνδεση EveryPay."
											})] })
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										htmlFor: "payment-cod",
										className: "flex cursor-pointer items-start gap-3 rounded-md border border-border p-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, {
												id: "payment-cod",
												value: "cod",
												className: "mt-1"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WalletCards, { className: "mt-0.5 size-4 shrink-0 text-muted-foreground" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block font-medium",
												children: "Αντικαταβολή"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mt-1 block text-sm text-muted-foreground",
												children: "Η διαθεσιμότητα, η χρέωση και η υποστήριξη από τον επιλεγμένο courier θα επιβεβαιωθούν πριν ενεργοποιηθεί."
											})] })
										]
									})]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
									id: "checkout-consents",
									className: "space-y-3",
									"aria-label": "Όροι αγοράς",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
											className: "sr-only",
											children: "Όροι αγοράς"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
												id: "checkout-accept-terms",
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
												"aria-describedby": consentErrors.acceptTerms ? "checkout-accept-terms-error" : void 0,
												className: "mt-0.5"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												htmlFor: "checkout-accept-terms",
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
											id: "checkout-accept-terms-error",
											role: "alert",
											className: "mt-1.5 text-sm text-destructive",
											children: consentErrors.acceptTerms
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
												id: "checkout-accept-privacy",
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
												"aria-describedby": consentErrors.acceptPrivacy ? "checkout-accept-privacy-error" : void 0,
												className: "mt-0.5"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												htmlFor: "checkout-accept-privacy",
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
											id: "checkout-accept-privacy-error",
											role: "alert",
											className: "mt-1.5 text-sm text-destructive",
											children: consentErrors.acceptPrivacy
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted-foreground",
											children: "* Υποχρεωτικά πεδία"
										})
									]
								}),
								submitError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									role: "alert",
									className: "text-sm text-destructive",
									children: submitError
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "submit",
									size: "lg",
									className: "w-full",
									disabled: true,
									children: isSubmitting ? "Δημιουργία δοκιμαστικής παραγγελίας..." : "Η ολοκλήρωση παραγγελίας δεν είναι ακόμη διαθέσιμη"
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl",
							children: "Η παραγγελία σας"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "mt-5 divide-y divide-border rounded-lg border border-border bg-card",
							children: [
								items.map(({ product, quantity }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start justify-between gap-4 p-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "shrink-0",
											children: product.imageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: product.imageUrl,
												alt: product.title,
												className: "w-14 h-14 rounded-lg object-cover border border-border/50 shrink-0"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-14 h-14 rounded-lg bg-border flex items-center justify-center border border-border/50 shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "size-6 text-muted-foreground" })
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-medium",
												children: product.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-sm text-muted-foreground",
												children: ["Ποσότητα: ", quantity]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-medium",
											children: formatPrice((Number(product.price.amount) * quantity).toString(), "EUR")
										})
									]
								}, product.id)),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex justify-between p-4 font-semibold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Μερικό σύνολο" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatPrice(subtotal.toString(), "EUR") })]
								}),
								shippingMethod === "boxnow" ? boxNowPacking.packages.map((parcel, index) => {
									const parcelSize = BOXNOW_PACKAGES.find((size) => size.size === parcel.size);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex justify-between gap-4 p-4 text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"Μεταφορικά BoxNow — δέμα ",
											index + 1,
											" (",
											parcelSize.label,
											")"
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isFreeShipping ? "Δωρεάν (0,00 €)" : formatPrice(parcel.price.toString(), "EUR") })]
									}, index);
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex justify-between gap-4 p-4 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Μεταφορικά ACS — 1 δέμα (περιλαμβάνεται η συσκευασία)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatPrice(12 .toString(), "EUR") })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex justify-between border-t border-border p-4 font-semibold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Σύνολο" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatPrice(orderTotal.toString(), "EUR") })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-muted-foreground",
							children: "Οι χρεώσεις αποστολής περιλαμβάνουν έξοδα συσκευασίας. Η χρέωση ACS είναι προσωρινή σταθερή τιμή ανά δέμα."
						})
					] })]
				})
			]
		})
	}), !hasConsent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CookieBanner, {
		open: true,
		onClose: goBack,
		showCookiePolicyLink: true,
		linkHref: "/cookies?from=modal",
		message: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-3 text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "leading-relaxed text-center",
				children: "Για να προχωρήσετε στο ταμείο και να ολοκληρώσετε την αγορά σας, απαιτείται η αποδοχή της Πολιτικής Cookies για τη λειτουργία του καλαθιού και την επεξεργασία των στοιχείων αποστολής."
			})]
		}),
		primaryLabel: "Αποδοχή και συνέχεια",
		primaryVariant: "default",
		primaryOnClick: acceptCookies,
		secondaryLabel: "Επιστροφή στο καλάθι",
		secondaryVariant: "outline",
		secondaryOnClick: goBack
	})] });
}
var SplitComponent = CheckoutPage;
//#endregion
export { SplitComponent as component };
