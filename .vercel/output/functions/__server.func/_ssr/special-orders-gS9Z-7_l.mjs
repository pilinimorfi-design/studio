import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { a as numberType, c as ZodIssueCode, o as objectType, r as enumType, s as stringType } from "../_libs/zod.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/special-orders-gS9Z-7_l.js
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
var submitSpecialOrderInquiry_createServerFn_handler = createServerRpc({
	id: "f5e9ac2986cac751990d1808e30924f4f16732ca525200cfc107a8339f462f64",
	name: "submitSpecialOrderInquiry",
	filename: "src/lib/special-orders.ts"
}, (opts) => submitSpecialOrderInquiry.__executeServer(opts));
var submitSpecialOrderInquiry = createServerFn({ method: "POST" }).validator((input) => specialOrderSchema.parse(input)).handler(submitSpecialOrderInquiry_createServerFn_handler, async ({ data }) => {
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const { error } = await supabaseAdmin.from("special_order_inquiries").insert({
		full_name: data.fullName,
		phone: data.phone,
		email: data.email,
		quantity: data.quantity,
		technical_details: data.technicalDetails,
		delivery_window: data.deliveryWindow
	});
	if (error) {
		console.error("Failed to save special order inquiry:", error);
		throw new Error("Δεν ήταν δυνατή η αποστολή του αιτήματος. Δοκιμάστε ξανά.");
	}
	return { ok: true };
});
//#endregion
export { submitSpecialOrderInquiry_createServerFn_handler };
