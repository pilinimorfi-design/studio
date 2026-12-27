import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as supabase } from "./client-DBULuq1F.mjs";
import { a as numberType, o as objectType, s as stringType } from "../_libs/zod.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/reviews-DmFirQQl.js
var submitReviewSchema = objectType({
	orderId: stringType().uuid(),
	rating: numberType().int().min(1).max(5)
});
var submitOrderReview_createServerFn_handler = createServerRpc({
	id: "e7854d5d4cc9bef877c9aced17627870045fcc400f4b1ca2757ccd65e622d5f7",
	name: "submitOrderReview",
	filename: "src/lib/reviews.ts"
}, (opts) => submitOrderReview.__executeServer(opts));
var submitOrderReview = createServerFn({ method: "POST" }).validator((input) => submitReviewSchema.parse(input)).handler(submitOrderReview_createServerFn_handler, async ({ data }) => {
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const { data: order, error: orderError } = await supabaseAdmin.from("orders").select("payment_status, is_test").eq("id", data.orderId).maybeSingle();
	if (orderError) throw new Error(`Ο έλεγχος της παραγγελίας απέτυχε: ${orderError.message}`);
	if (!order || order.payment_status !== "paid" || order.is_test) throw new Error("Μπορείτε να αξιολογήσετε μόνο επιβεβαιωμένη, πληρωμένη παραγγελία.");
	const { error } = await supabaseAdmin.from("order_reviews").insert({
		order_id: data.orderId,
		rating: data.rating
	});
	if (error?.code === "23505") throw new Error("Έχει ήδη υποβληθεί αξιολόγηση για αυτή την παραγγελία.");
	if (error) throw new Error(`Η αποθήκευση της αξιολόγησης απέτυχε: ${error.message}`);
	return { rating: data.rating };
});
async function getDeviceReviewSummary() {
	const { data, error } = await supabase.rpc("get_device_review_summary");
	if (error) throw new Error(`Η φόρτωση της σύνοψης αξιολογήσεων απέτυχε: ${error.message}`);
	const summary = data?.[0];
	return {
		averageRating: summary?.average_rating ?? null,
		reviewCount: Number(summary?.review_count ?? 0)
	};
}
function isValidIpHash(hash) {
	if (!hash || hash === "unknown") return false;
	return true;
}
var submitDeviceReviewSchema = objectType({
	deviceId: stringType().min(1, "Το Αναγνωριστικό συσκευής είναι υποχρεωτικό."),
	rating: numberType().int().min(1).max(5),
	ipHash: stringType().optional()
});
var submitDeviceReview_createServerFn_handler = createServerRpc({
	id: "926ece309f2c0fb79825328eab39c730acf99228a645be0c20ad85de6261252c",
	name: "submitDeviceReview",
	filename: "src/lib/reviews.ts"
}, (opts) => submitDeviceReview.__executeServer(opts));
var submitDeviceReview = createServerFn({ method: "POST" }).validator((input) => submitDeviceReviewSchema.parse(input)).handler(submitDeviceReview_createServerFn_handler, async ({ data }) => {
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const { deviceId, rating, ipHash } = data;
	let existing = null;
	const { data: byDevice } = await supabaseAdmin.from("device_reviews").select("device_id, rating").eq("device_id", deviceId).maybeSingle();
	if (byDevice) existing = byDevice;
	else if (ipHash && isValidIpHash(ipHash)) {
		const { data: byIP } = await supabaseAdmin.from("device_reviews").select("device_id, rating").eq("ip_hash", ipHash).maybeSingle();
		if (byIP) existing = byIP;
	}
	if (existing) {
		const updateData = {
			rating,
			device_id: deviceId
		};
		if (ipHash && isValidIpHash(ipHash)) updateData.ip_hash = ipHash;
		const { error } = await supabaseAdmin.from("device_reviews").update(updateData).eq("device_id", existing.device_id);
		if (error) throw new Error(`Η ενημέρωση της αξιολόγησης απέτυχε: ${error.message}`);
	} else {
		const insertData = {
			device_id: deviceId,
			rating
		};
		if (ipHash && isValidIpHash(ipHash)) insertData.ip_hash = ipHash;
		const { error } = await supabaseAdmin.from("device_reviews").insert(insertData);
		if (error) throw new Error(`Η αποθήκευση της αξιολόγησης απέτυχε: ${error.message}`);
	}
	const summary = await getDeviceReviewSummary();
	return {
		rating,
		matchedBy: existing ? "device" : null,
		averageRating: summary.averageRating,
		reviewCount: summary.reviewCount
	};
});
//#endregion
export { submitDeviceReview_createServerFn_handler, submitOrderReview_createServerFn_handler };
