import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createSsrRpc } from "./createSsrRpc-aFR0bMus.mjs";
import { a as numberType, o as objectType, r as enumType, s as stringType, t as arrayType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/orders-CdJYzp9V.js
var orderConfirmationSchema = objectType({ orderId: stringType().uuid() });
var shipmentItemSchema = objectType({
	productId: stringType().uuid(),
	quantity: numberType().int().min(1).max(20)
});
var shippingPackageSchema = objectType({
	size: enumType([
		"small",
		"medium",
		"large",
		"acs"
	]),
	volumeCm3: numberType().positive().nullable(),
	items: arrayType(shipmentItemSchema).min(1),
	locker: objectType({
		id: stringType().min(1).max(100),
		name: stringType().min(1).max(300),
		addressLine: stringType().max(300),
		postalCode: stringType().max(32)
	}).nullable()
});
var simulatedOrderSchema = objectType({
	cartToken: stringType().uuid(),
	customerName: stringType().trim().min(2).max(150),
	email: stringType().trim().email().max(254),
	phone: stringType().trim().regex(/^\d{10}$/, "Το τηλέφωνο πρέπει να έχει 10 ψηφία."),
	shippingMethod: enumType(["boxnow", "acs"]),
	lockerId: stringType().max(100),
	lockerName: stringType().max(300),
	lockerAddressLine: stringType().max(300),
	lockerPostalCode: stringType().max(32),
	shippingPackages: arrayType(shippingPackageSchema).min(1).max(100),
	shippingAddress: stringType().max(300),
	shippingPostalCode: stringType().max(5),
	shippingCity: stringType().max(150),
	shippingCounty: stringType().max(150),
	shippingNotes: stringType().max(1e3)
}).superRefine((data, context) => {
	if (data.shippingMethod !== "acs") return;
	const [municipality, village] = data.shippingCity.split("/").map((part) => part.trim());
	if (!municipality || !village) context.addIssue({
		code: "custom",
		message: "Συμπληρώστε Δήμο/Πόλη και Χωριό.",
		path: ["shippingCity"]
	});
});
var simulatedPaymentResultSchema = objectType({
	orderId: stringType().uuid(),
	result: enumType(["success", "failure"])
});
var getOrderConfirmation = createServerFn({ method: "POST" }).validator((input) => orderConfirmationSchema.parse(input)).handler(createSsrRpc("5c7c929edf84a38aa812de8a2a1b46ec31aac5d925e702793b4d458b866d2475"));
var createSimulatedOrder = createServerFn({ method: "POST" }).validator((input) => simulatedOrderSchema.parse(input)).handler(createSsrRpc("8a58b6a18866994e6518cd9e194d935051f1100120fdc808bf8a60c6287ff8bd"));
var getSimulatedOrderJourney = createServerFn({ method: "POST" }).validator((input) => orderConfirmationSchema.parse(input)).handler(createSsrRpc("545df142c07bbdeb970b1130527e7b4bc34549f8623180c983cd79f24a31af14"));
var resolveSimulatedPayment = createServerFn({ method: "POST" }).validator((input) => simulatedPaymentResultSchema.parse(input)).handler(createSsrRpc("74e14cf711586d25b46d7b0b2c5c4d3ce63b7fe996ff26388bb221079ae1f7df"));
//#endregion
export { resolveSimulatedPayment as i, getOrderConfirmation as n, getSimulatedOrderJourney as r, createSimulatedOrder as t };
