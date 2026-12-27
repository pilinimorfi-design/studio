import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { i as literalType, n as booleanType, o as objectType, s as stringType } from "../_libs/zod.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
import { createHash, timingSafeEqual } from "node:crypto";
//#region node_modules/.nitro/vite/services/ssr/assets/shopify-Cvcs4b9H.js
var DEFAULT_CARE_INSTRUCTIONS = "Πλύνετε στο χέρι με χλιαρό νερό και ήπιο απορρυπαντικό.\nΑποφύγετε τις απότομες αλλαγές θερμοκρασίας.\nΜη χρησιμοποιείτε σύρμα ή σκληρά σφουγγάρια.\nΑπαγορεύεται η εισαγωγή των κεραμικών στον φούρνο μικροκυμάτων.\nΚάθε κομμάτι είναι χειροποίητο· μικρές διαφορές στο σχήμα και το χρώμα είναι φυσικές.";
function mapCatalogProduct(row) {
	return {
		id: row.id,
		sku: row.sku,
		stock: row.stock,
		categoryId: row.category_id,
		title: row.title,
		description: row.description,
		handle: row.handle,
		productType: row.product_type,
		price: {
			amount: String(row.price),
			currencyCode: "EUR"
		},
		imageUrl: row.image_url,
		dimensions: row.dimensions,
		weightGrams: row.weight_grams,
		heightCm: row.height_cm,
		lengthCm: row.length_cm,
		widthCm: row.width_cm,
		care: row.care,
		glazed: row.glazed,
		homeUse: row.home_use,
		fired: row.fired,
		isPublished: row.is_published,
		createdAt: row.created_at,
		updatedAt: row.updated_at
	};
}
var PRODUCT_SELECT = "id, sku, stock, category_id, title, description, handle, product_type, price, image_url, dimensions, weight_grams, height_cm, length_cm, width_cm, care, glazed, fired, home_use, is_published, created_at, updated_at";
async function verifyProductAdminPassword(password) {
	const expectedPassword = process.env["PRODUCT_ADMIN_PASSWORD"];
	if (!expectedPassword) throw new Error("Ορίστε τη μεταβλητή PRODUCT_ADMIN_PASSWORD στον server για τη διαχείριση προϊόντων.");
	const submittedHash = createHash("sha256").update(password).digest();
	const expectedHash = createHash("sha256").update(expectedPassword).digest();
	if (!timingSafeEqual(submittedHash, expectedHash)) throw new Error("Ο κωδικός διαχείρισης δεν είναι σωστός.");
}
var adminPasswordSchema = objectType({ adminPassword: stringType().min(1).max(256) });
var listManagedProductCategories_createServerFn_handler = createServerRpc({
	id: "cc8d372fe0af8011e2cde1b797aad57e5697a4074b6cb98e87333cd5346acb14",
	name: "listManagedProductCategories",
	filename: "src/lib/shopify.ts"
}, (opts) => listManagedProductCategories.__executeServer(opts));
var listManagedProductCategories = createServerFn({ method: "POST" }).validator((input) => adminPasswordSchema.parse(input)).handler(listManagedProductCategories_createServerFn_handler, async ({ data }) => {
	await verifyProductAdminPassword(data.adminPassword);
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const { data: rows, error } = await supabaseAdmin.from("product_categories").select("id, name").order("name");
	if (error) throw new Error(`Η φόρτωση των κατηγοριών απέτυχε: ${error.message}`);
	return (rows?.map((row) => ({
		...row,
		name: row.name.trim().toLocaleLowerCase("el") === "βάζο" ? "Βάζα" : row.name
	})))?.filter((cat, index, self) => index === self.findIndex((c) => c.id === cat.id && c.name === cat.name));
});
var createCategorySchema = adminPasswordSchema.extend({ name: stringType().trim().min(1).max(100) });
var createManagedProductCategory_createServerFn_handler = createServerRpc({
	id: "45485ec3b5f1f2b2f5df7b21f29ccba62e7589533eba204a5cd4c8dbbda157a6",
	name: "createManagedProductCategory",
	filename: "src/lib/shopify.ts"
}, (opts) => createManagedProductCategory.__executeServer(opts));
var createManagedProductCategory = createServerFn({ method: "POST" }).validator((input) => createCategorySchema.parse(input)).handler(createManagedProductCategory_createServerFn_handler, async ({ data }) => {
	await verifyProductAdminPassword(data.adminPassword);
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const { data: category, error } = await supabaseAdmin.from("product_categories").insert({ name: data.name }).select("id, name").single();
	if (error?.code === "23505") {
		const { data: rows, error: lookupError } = await supabaseAdmin.from("product_categories").select("id, name");
		if (lookupError) throw new Error(`Η φόρτωση της υπάρχουσας κατηγορίας απέτυχε: ${lookupError.message}`);
		const existing = rows.find((row) => row.name.trim().toLocaleLowerCase("el") === data.name.trim().toLocaleLowerCase("el"));
		if (existing) return existing;
	}
	if (error) throw new Error(`Η αποθήκευση της κατηγορίας απέτυχε: ${error.message}`);
	return category;
});
var listManagedProducts_createServerFn_handler = createServerRpc({
	id: "895ff108eaa6f91c0a2458c9be3646c40e85e0a7ab801d749d389afd8e2459be",
	name: "listManagedProducts",
	filename: "src/lib/shopify.ts"
}, (opts) => listManagedProducts.__executeServer(opts));
var listManagedProducts = createServerFn({ method: "POST" }).validator((input) => adminPasswordSchema.parse(input)).handler(listManagedProducts_createServerFn_handler, async ({ data }) => {
	await verifyProductAdminPassword(data.adminPassword);
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const { data: rows, error } = await supabaseAdmin.from("products").select(PRODUCT_SELECT).order("created_at", { ascending: false });
	if (error) throw new Error(`Η φόρτωση των προϊόντων απέτυχε: ${error.message}`);
	return (rows ?? []).map((row) => mapCatalogProduct(row));
});
var productInputSchema = objectType({
	adminPassword: stringType().min(1).max(256),
	sku: stringType().regex(/^PM-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i),
	title: stringType().trim().min(2).max(150),
	description: stringType().trim().min(1).max(5e3),
	price: stringType().max(20).regex(/^\d+(?:\.\d{1,2})?$/).refine((value) => Number(value) > 0 && Number(value) <= 9999999999.99),
	categoryId: stringType().uuid(),
	imageUrl: stringType().trim().url().refine((value) => new URL(value).protocol === "https:").or(literalType("")),
	dimensions: stringType().trim().max(500).optional(),
	heightCm: stringType().regex(/^\d+(?:\.\d{1,2})?$/).refine((value) => Number(value) > 0 && Number(value) <= 500),
	lengthCm: stringType().regex(/^\d+(?:\.\d{1,2})?$/).refine((value) => Number(value) > 0 && Number(value) <= 500),
	widthCm: stringType().regex(/^\d+(?:\.\d{1,2})?$/).refine((value) => Number(value) > 0 && Number(value) <= 500),
	weightGrams: stringType().max(20).regex(/^\d*(?:\.\d{1,2})?$/).refine((value) => value === "" || Number.isFinite(Number(value)) && Number(value) <= 99999999.99),
	stock: stringType().regex(/^\d{1,6}$/).refine((value) => Number(value) <= 999999),
	care: stringType().trim().max(2e3),
	glazed: booleanType(),
	homeUse: booleanType(),
	fired: booleanType(),
	isPublished: booleanType()
});
var updateProductSchema = productInputSchema.extend({ id: stringType().uuid() });
var greekTransliteration = {
	α: "a",
	β: "v",
	γ: "g",
	δ: "d",
	ε: "e",
	ζ: "z",
	η: "i",
	θ: "th",
	ι: "i",
	κ: "k",
	λ: "l",
	μ: "m",
	ν: "n",
	ξ: "x",
	ο: "o",
	π: "p",
	ρ: "r",
	σ: "s",
	ς: "s",
	τ: "t",
	υ: "y",
	φ: "f",
	χ: "ch",
	ψ: "ps",
	ω: "o"
};
function slugify(value) {
	return value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[α-ως]/g, (character) => greekTransliteration[character] ?? character).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
function createProductHandle(categoryName, title, sku) {
	const descriptiveSlug = slugify(`${categoryName} ${title}`).slice(0, 120).replace(/-+$/g, "");
	const uniqueSkuSlug = slugify(sku);
	return `${descriptiveSlug || "product"}-${uniqueSkuSlug}`;
}
async function productValues(input) {
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const { data: category, error } = await supabaseAdmin.from("product_categories").select("id, name").eq("id", input.categoryId).single();
	if (error) throw new Error(`Η επιλεγμένη κατηγορία δεν είναι διαθέσιμη: ${error.message}`);
	return {
		title: input.title,
		description: input.description,
		price: Number(input.price),
		category_id: category.id,
		product_type: category.name,
		image_url: input.imageUrl || null,
		dimensions: input.dimensions || null,
		weight_grams: input.weightGrams === "" ? null : Number(input.weightGrams),
		height_cm: Number(input.heightCm),
		length_cm: Number(input.lengthCm),
		width_cm: Number(input.widthCm),
		care: input.care || DEFAULT_CARE_INSTRUCTIONS,
		glazed: input.glazed,
		home_use: input.homeUse,
		fired: input.fired,
		is_published: input.isPublished,
		stock: Number(input.stock),
		updated_at: (/* @__PURE__ */ new Date()).toISOString()
	};
}
var createManagedProduct_createServerFn_handler = createServerRpc({
	id: "a06af6ff865b5e860a346d97fd512bc7bd318bbaecfe3f9ed4ae1b3eaca68bda",
	name: "createManagedProduct",
	filename: "src/lib/shopify.ts"
}, (opts) => createManagedProduct.__executeServer(opts));
var createManagedProduct = createServerFn({ method: "POST" }).validator((input) => productInputSchema.parse(input)).handler(createManagedProduct_createServerFn_handler, async ({ data }) => {
	await verifyProductAdminPassword(data.adminPassword);
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const values = await productValues(data);
	const { data: row, error } = await supabaseAdmin.from("products").insert({
		...values,
		sku: data.sku,
		handle: createProductHandle(values.product_type, data.title, data.sku)
	}).select(PRODUCT_SELECT).single();
	if (error) throw new Error(`Η αποθήκευση του προϊόντος απέτυχε: ${error.message}`);
	return mapCatalogProduct(row);
});
var updateManagedProduct_createServerFn_handler = createServerRpc({
	id: "15136ba682bab98ae9b6e4482db97dfebad96ce0b3fb6ca3a45aec92b872673a",
	name: "updateManagedProduct",
	filename: "src/lib/shopify.ts"
}, (opts) => updateManagedProduct.__executeServer(opts));
var updateManagedProduct = createServerFn({ method: "POST" }).validator((input) => updateProductSchema.parse(input)).handler(updateManagedProduct_createServerFn_handler, async ({ data }) => {
	await verifyProductAdminPassword(data.adminPassword);
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const { data: row, error } = await supabaseAdmin.from("products").update(await productValues(data)).eq("id", data.id).select(PRODUCT_SELECT).single();
	if (error) throw new Error(`Η ενημέρωση του προϊόντος απέτυχε: ${error.message}`);
	return mapCatalogProduct(row);
});
var deleteManagedProduct_createServerFn_handler = createServerRpc({
	id: "53f98c442e3925ef5c9ff763fd7b1a203088fc1e04a6be90d9485defffb250d4",
	name: "deleteManagedProduct",
	filename: "src/lib/shopify.ts"
}, (opts) => deleteManagedProduct.__executeServer(opts));
var deleteManagedProduct = createServerFn({ method: "POST" }).validator((input) => adminPasswordSchema.extend({ id: stringType().uuid() }).parse(input)).handler(deleteManagedProduct_createServerFn_handler, async ({ data }) => {
	await verifyProductAdminPassword(data.adminPassword);
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const { error } = await supabaseAdmin.from("products").delete().eq("id", data.id);
	if (error) throw new Error(`Η διαγραφή του προϊόντος απέτυχε: ${error.message}`);
	return { ok: true };
});
//#endregion
export { createManagedProductCategory_createServerFn_handler, createManagedProduct_createServerFn_handler, deleteManagedProduct_createServerFn_handler, listManagedProductCategories_createServerFn_handler, listManagedProducts_createServerFn_handler, updateManagedProduct_createServerFn_handler };
