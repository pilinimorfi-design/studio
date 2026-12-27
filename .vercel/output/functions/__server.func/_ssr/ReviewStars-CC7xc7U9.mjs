import { i as __toESM } from "../__23tanstack-start-server-fn-resolver-CyL0hehP.mjs";
import { t as createUuid } from "./uuid-D_GS_eNK.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { s as Star } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ReviewStars-CC7xc7U9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var DEVICE_ID_KEY = "pilinimorfi_device_id";
var COOKIE_MAX_AGE = 31536e3;
function useDeviceId() {
	const [deviceId, setDeviceId] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		let existing = localStorage.getItem(DEVICE_ID_KEY);
		if (!existing) {
			existing = createUuid();
			localStorage.setItem(DEVICE_ID_KEY, existing);
		}
		document.cookie = `${DEVICE_ID_KEY}=${existing}; max-age=${COOKIE_MAX_AGE}; path=/; SameSite=Lax`;
		setDeviceId(existing);
	}, []);
	return deviceId;
}
function StarRatingPicker({ value, onChange, disabled = false, starSize = "small" }) {
	const [hoverRating, setHoverRating] = (0, import_react.useState)(null);
	const displayRating = hoverRating !== null ? hoverRating : value;
	const starCls = starSize === "large" ? "size-10" : "size-8";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "group",
		"aria-label": "Αξιολόγηση από 1 έως 5 αστέρια",
		className: "flex gap-1",
		children: [
			1,
			2,
			3,
			4,
			5
		].map((rating) => {
			const fill = rating <= (displayRating ?? 0);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-label": `${rating} ${rating === 1 ? "αστέρι" : "αστέρια"}`,
				"aria-pressed": value === rating,
				disabled,
				onClick: () => onChange(rating),
				onMouseEnter: () => setHoverRating(rating),
				onMouseLeave: () => setHoverRating(null),
				className: "rounded-sm p-1 text-amber-500 transition-all duration-200 hover:text-amber-600 hover:scale-125 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
					className: starCls,
					fill: fill ? "currentColor" : "none"
				})
			}, rating);
		})
	});
}
var USER_RATING_KEY = "pilinimorfi_user_rating";
function ReviewStarsWidget({ averageRating, reviewCount, userRating, onRate, submitting, showHint = true, starsFirst = false, starSize: starSizeProp = "small", ratingDisplay = true }) {
	const starCls = starSizeProp === "large" ? "w-6 h-6" : "w-5 h-5";
	const textCls = starSizeProp === "large" ? "text-xs text-muted-foreground" : "text-sm font-medium";
	const [hoverRating, setHoverRating] = (0, import_react.useState)(null);
	const [confirmation, setConfirmation] = (0, import_react.useState)(null);
	const [storedRating, setStoredRating] = (0, import_react.useState)(null);
	const starsRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		try {
			const saved = localStorage.getItem(USER_RATING_KEY);
			if (saved && userRating === null) setStoredRating(Number(saved));
		} catch {}
	}, [userRating]);
	(0, import_react.useEffect)(() => {
		if (userRating !== null) {
			setStoredRating(userRating);
			try {
				localStorage.setItem(USER_RATING_KEY, String(userRating));
			} catch {}
		}
	}, [userRating]);
	(0, import_react.useEffect)(() => {
		let timer = null;
		if (confirmation) timer = setTimeout(() => setConfirmation(null), 3e3);
		return () => {
			if (timer) clearTimeout(timer);
		};
	}, [confirmation]);
	const handleMouseMove = (e) => {
		if (!starsRef.current) return;
		const rect = starsRef.current.getBoundingClientRect();
		const x = e.clientX - rect.left;
		const starWidth = rect.width / 5;
		let rating = Math.ceil(x / starWidth);
		rating = Math.max(1, Math.min(5, rating));
		setHoverRating(rating);
	};
	const handleMouseLeave = () => {
		setHoverRating(null);
	};
	const handleClick = (rating) => {
		setHoverRating(null);
		onRate(rating);
		setConfirmation("Η αξιολόγηση σας καταχωρήθηκε!");
	};
	const showPreview = hoverRating !== null;
	const displayRating = showPreview ? hoverRating : averageRating ?? 0;
	const hint = userRating ?? storedRating ? "Άλλαξε την αξιολόγησή σου" : "Αξιολογήστε μας";
	const ratingText = averageRating != null ? averageRating.toLocaleString("el-GR", {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2
	}) + "/5" : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-2",
		children: [
			confirmation && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium text-primary",
				children: confirmation
			}),
			showHint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: textCls,
				children: hint
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "inline-flex items-center gap-2",
				children: starsFirst ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						ref: starsRef,
						role: "group",
						"aria-label": "Αξιολόγηση από 1 έως 5 αστέρια",
						className: "flex gap-1 cursor-pointer",
						onMouseMove: handleMouseMove,
						onMouseLeave: handleMouseLeave,
						children: [
							1,
							2,
							3,
							4,
							5
						].map((rating) => {
							const fill = showPreview ? rating <= (hoverRating ?? 0) ? 100 : 0 : Math.max(0, Math.min(100, (displayRating - (rating - 1)) * 100));
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: `relative inline-block ${starCls} transition-transform duration-200 hover:scale-125`,
								onClick: () => handleClick(rating),
								onMouseEnter: () => setHoverRating(rating),
								onMouseLeave: () => setHoverRating(null),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
									className: `${starCls} text-amber-400/40`,
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute top-0 left-0 h-full overflow-hidden",
									style: { width: `${fill}%` },
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
										className: `${starCls} shrink-0 fill-amber-400 text-amber-400`,
										"aria-hidden": "true"
									})
								})]
							}, rating);
						})
					}),
					ratingText && ratingDisplay && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: textCls + " text-muted-foreground",
						children: ratingText
					}),
					ratingDisplay && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: textCls,
						children: [
							"(",
							reviewCount,
							")"
						]
					})
				] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					ratingText && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: textCls + " text-muted-foreground",
						children: ratingText
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						ref: starsRef,
						role: "group",
						"aria-label": "Αξιολόγηση από 1 έως 5 αστέρια",
						className: "flex gap-1 cursor-pointer",
						onMouseMove: handleMouseMove,
						onMouseLeave: handleMouseLeave,
						children: [
							1,
							2,
							3,
							4,
							5
						].map((rating) => {
							const fill = showPreview ? rating <= (hoverRating ?? 0) ? 100 : 0 : Math.max(0, Math.min(100, (displayRating - (rating - 1)) * 100));
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: `relative inline-block ${starCls} transition-transform duration-200 hover:scale-125`,
								onClick: () => handleClick(rating),
								onMouseEnter: () => setHoverRating(rating),
								onMouseLeave: () => setHoverRating(null),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
									className: `${starCls} text-amber-400/40`,
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute top-0 left-0 h-full overflow-hidden",
									style: { width: `${fill}%` },
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
										className: `${starCls} shrink-0 fill-amber-400 text-amber-400`,
										"aria-hidden": "true"
									})
								})]
							}, rating);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: textCls,
						children: [
							"(",
							reviewCount,
							")"
						]
					})
				] })
			})
		]
	});
}
//#endregion
export { StarRatingPicker as n, useDeviceId as r, ReviewStarsWidget as t };
