import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as supabase } from "./client-DBULuq1F.mjs";
import { t as createSsrRpc } from "./createSsrRpc-aFR0bMus.mjs";
import { a as numberType, o as objectType, s as stringType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/reviews-BlQ6AkrV.js
async function getReviewSummary() {
	const { data, error } = await supabase.rpc("get_order_review_summary");
	if (error) throw new Error(`Η φόρτωση των αξιολογήσεων απέτυχε: ${error.message}`);
	const summary = data[0];
	return {
		averageRating: summary?.average_rating ?? null,
		reviewCount: Number(summary?.review_count ?? 0)
	};
}
var submitReviewSchema = objectType({
	orderId: stringType().uuid(),
	rating: numberType().int().min(1).max(5)
});
var submitOrderReview = createServerFn({ method: "POST" }).validator((input) => submitReviewSchema.parse(input)).handler(createSsrRpc("e7854d5d4cc9bef877c9aced17627870045fcc400f4b1ca2757ccd65e622d5f7"));
function getGoogleReviewUrl() {
	const value = {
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
	}["VITE_GOOGLE_REVIEW_URL"]?.trim();
	if (!value) return null;
	try {
		const url = new URL(value);
		const isGoogleHost = url.hostname === "google.com" || url.hostname.endsWith(".google.com") || url.hostname === "g.page" || url.hostname === "maps.app.goo.gl";
		return url.protocol === "https:" && isGoogleHost ? url.toString() : null;
	} catch {
		return null;
	}
}
async function getDeviceReviewSummary() {
	const { data, error } = await supabase.rpc("get_device_review_summary");
	if (error) throw new Error(`Η φόρτωση της σύνοψης αξιολογήσεων απέτυχε: ${error.message}`);
	const summary = data?.[0];
	return {
		averageRating: summary?.average_rating ?? null,
		reviewCount: Number(summary?.review_count ?? 0)
	};
}
function fnv1a32(text) {
	let hash = 2166136261;
	for (let i = 0; i < text.length; i++) {
		hash ^= text.charCodeAt(i);
		hash = hash * 16777619 >>> 0;
	}
	return String(hash >>> 0);
}
function isValidIpHash(hash) {
	if (!hash || hash === "unknown") return false;
	return true;
}
var IPHY_TIMEOUT_MS = 2e3;
async function fetchIpFromIpify() {
	const controller = new AbortController();
	const timeout = setTimeout(() => controller.abort(), IPHY_TIMEOUT_MS);
	try {
		return (await (await fetch("https://api.ipify.org?format=json", { signal: controller.signal })).json()).ip ?? "unknown";
	} catch {
		return "unknown";
	} finally {
		clearTimeout(timeout);
	}
}
async function getClientIpHash() {
	const ip = await fetchIpFromIpify();
	if (ip === "unknown") return "unknown";
	return fnv1a32(ip);
}
async function getDeviceReview(deviceId, ipHash) {
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const { data: byDevice } = await supabaseAdmin.from("device_reviews").select("rating").eq("device_id", deviceId).maybeSingle();
	if (byDevice) return {
		rating: byDevice.rating,
		matchedBy: "device"
	};
	if (ipHash && isValidIpHash(ipHash)) {
		const { data: byIP } = await supabaseAdmin.from("device_reviews").select("rating").eq("ip_hash", ipHash).maybeSingle();
		if (byIP) return {
			rating: byIP.rating,
			matchedBy: "ip"
		};
	}
	return {
		rating: null,
		matchedBy: null
	};
}
var submitDeviceReviewSchema = objectType({
	deviceId: stringType().min(1, "Το Αναγνωριστικό συσκευής είναι υποχρεωτικό."),
	rating: numberType().int().min(1).max(5),
	ipHash: stringType().optional()
});
var submitDeviceReview = createServerFn({ method: "POST" }).validator((input) => submitDeviceReviewSchema.parse(input)).handler(createSsrRpc("926ece309f2c0fb79825328eab39c730acf99228a645be0c20ad85de6261252c"));
//#endregion
export { getReviewSummary as a, getGoogleReviewUrl as i, getDeviceReview as n, submitDeviceReview as o, getDeviceReviewSummary as r, submitOrderReview as s, getClientIpHash as t };
