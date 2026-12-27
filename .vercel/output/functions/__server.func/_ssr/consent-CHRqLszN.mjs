import { i as __toESM } from "../__23tanstack-start-server-fn-resolver-CyL0hehP.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as CheckboxIndicator, p as require_jsx_runtime, t as Checkbox$1 } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { n as cn, t as Button } from "./button-B6-cMX0D.mjs";
import { k as Check } from "../_libs/lucide-react.mjs";
import { a as DialogTitle, i as DialogFooter, n as DialogContent, r as DialogDescription, t as Dialog } from "./dialog-CYvQbxgv.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/consent-CHRqLszN.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Checkbox = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox$1, {
	ref,
	className: cn("grid place-content-center peer h-4 w-4 shrink-0 rounded-sm border border-primary shadow cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckboxIndicator, {
		className: cn("grid place-content-center text-current"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" })
	})
}));
Checkbox.displayName = Checkbox$1.displayName;
function CookieBanner({ open, onClose, message, primaryLabel, primaryVariant, primaryOnClick, secondaryLabel, secondaryVariant, secondaryOnClick, showCookiePolicyLink = false, linkHref = "/cookies?from=modal", showSettings = false }) {
	const [settingsOpen, setSettingsOpen] = (0, import_react.useState)(false);
	const openSettings = () => {
		setSettingsOpen(true);
	};
	if (!open && !settingsOpen) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "fixed inset-0 z-[100] flex items-center justify-center p-4 pointer-events-none",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-auto backdrop-blur-sm bg-black/40 fixed inset-0",
				onClick: onClose
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-auto flex flex-col gap-4 w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-xl bg-card border border-border shadow-2xl px-6 pb-6 pt-10 sm:px-8 sm:pt-11 text-sm sm:text-[15px] leading-relaxed text-card-foreground relative z-10 my-auto font-rounded",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center leading-relaxed px-2 sm:px-4 pt-1 sm:pt-1.5",
					children: [message, showCookiePolicyLink && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 text-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: linkHref,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "inline-block text-primary underline underline-offset-4 hover:text-primary/80 hover:scale-105 transform-gpu transition-all duration-200 font-medium cursor-pointer text-center",
							onClick: () => {
								try {
									sessionStorage.setItem("cookies_from_modal", "true");
								} catch {}
							},
							children: "Πολιτική Cookies"
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-center gap-3 mt-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: secondaryVariant,
						size: "sm",
						onClick: secondaryOnClick,
						className: "w-full sm:w-auto cursor-pointer transition-all duration-200 hover:scale-105 transform-gpu border border-border bg-background text-foreground hover:bg-muted hover:border-border hover:text-foreground shadow-sm",
						children: secondaryLabel
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: primaryVariant,
						size: "sm",
						onClick: primaryOnClick,
						className: "w-full sm:w-auto cursor-pointer transition-all duration-200 hover:scale-105 transform-gpu bg-primary text-primary-foreground hover:bg-[#9c4524] hover:shadow-md hover:brightness-105",
						children: primaryLabel
					})]
				})]
			})]
		}),
		showSettings && settingsOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: settingsOpen,
			onOpenChange: setSettingsOpen,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
				className: "sm:max-w-md p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						className: "font-bold text-xl text-stone-900",
						children: "Ρυθμίσεις Cookies"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
						className: "mt-2 text-sm text-muted-foreground leading-relaxed",
						children: "Επιλέξτε ποιες κατηγορίες cookies να ενεργοποιήσετε. Τα「Απολύτως απαραίτητα」είναι μόνιμα ενεργοποιημένα για τη λειτουργία του ιστότοπου."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center justify-between p-3 rounded-lg border border-input bg-background",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium",
										children: "Απολύτως απαραίτητα"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-medium text-primary",
										children: "Μόνιμο"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: "Απαιτούμενα για καλάθι, φόρμες επικοινώνησης και βασική λειτουργία του ιστότοπου."
								})]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center justify-between p-3 rounded-lg border border-input bg-background opacity-50 pointer-events-none",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium",
										children: "Αναλυτική και προσαρμοσμένη εμπειρία"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-medium text-muted-foreground",
										children: "Ανενεργό"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: "Μελλοντικές επιλογές για προσαρμοσμένο περιεχόμενο. Δεν ενεργοποιείται προς το παρόν."
								})]
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						onClick: () => setSettingsOpen(false),
						className: "w-full sm:w-auto",
						children: "Ακύρωση"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "default",
						onClick: () => {
							setSettingsOpen(false);
							onClose();
						},
						className: "w-full sm:w-auto",
						children: "Αποθήκευση επιλογής"
					})] })
				]
			})
		}),
		!open && !settingsOpen && showSettings && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			onClick: openSettings,
			className: "fixed bottom-4 left-4 z-50 rounded-full border border-input bg-background px-3 py-1.5 text-xs text-stone-900 shadow-sm hover:bg-muted hover:text-primary transition-colors cursor-pointer",
			"aria-label": "Ρυθμίσεις cookies",
			children: "Ρυθμίσεις cookies"
		})
	] });
}
var COOKIE_CONSENT_KEY = "pilinimorfi_cookie_consent";
function hasCookieConsent() {
	try {
		return sessionStorage.getItem(COOKIE_CONSENT_KEY) === "true";
	} catch {
		return false;
	}
}
function setCookieConsent(accepted) {
	try {
		if (accepted) sessionStorage.setItem(COOKIE_CONSENT_KEY, "true");
		else sessionStorage.removeItem(COOKIE_CONSENT_KEY);
		if (typeof window !== "undefined") window.dispatchEvent(new Event("cookie-consent-changed"));
	} catch {}
}
function useCookieConsent() {
	const [accepted, setAcceptedState] = (0, import_react.useState)(() => hasCookieConsent());
	(0, import_react.useEffect)(() => {
		const handleConsentChange = () => {
			setAcceptedState(hasCookieConsent());
		};
		window.addEventListener("cookie-consent-changed", handleConsentChange);
		window.addEventListener("storage", handleConsentChange);
		return () => {
			window.removeEventListener("cookie-consent-changed", handleConsentChange);
			window.removeEventListener("storage", handleConsentChange);
		};
	}, []);
	const updateConsent = (val) => {
		setCookieConsent(val);
		setAcceptedState(val);
	};
	return [accepted, updateConsent];
}
//#endregion
export { useCookieConsent as i, CookieBanner as n, hasCookieConsent as r, Checkbox as t };
