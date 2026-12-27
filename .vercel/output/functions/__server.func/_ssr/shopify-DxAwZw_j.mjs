import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as supabase } from "./client-DBULuq1F.mjs";
import { t as createSsrRpc } from "./createSsrRpc-aFR0bMus.mjs";
import { t as createUuid } from "./uuid-D_GS_eNK.mjs";
import { i as literalType, n as booleanType, o as objectType, s as stringType } from "../_libs/zod.mjs";
import "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shopify-DxAwZw_j.js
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
var adminPasswordSchema = objectType({ adminPassword: stringType().min(1).max(256) });
var listManagedProductCategories = createServerFn({ method: "POST" }).validator((input) => adminPasswordSchema.parse(input)).handler(createSsrRpc("cc8d372fe0af8011e2cde1b797aad57e5697a4074b6cb98e87333cd5346acb14"));
var createCategorySchema = adminPasswordSchema.extend({ name: stringType().trim().min(1).max(100) });
var createManagedProductCategory = createServerFn({ method: "POST" }).validator((input) => createCategorySchema.parse(input)).handler(createSsrRpc("45485ec3b5f1f2b2f5df7b21f29ccba62e7589533eba204a5cd4c8dbbda157a6"));
var listManagedProducts = createServerFn({ method: "POST" }).validator((input) => adminPasswordSchema.parse(input)).handler(createSsrRpc("895ff108eaa6f91c0a2458c9be3646c40e85e0a7ab801d749d389afd8e2459be"));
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
var createProductSku = () => `PM-${createUuid()}`;
var createManagedProduct = createServerFn({ method: "POST" }).validator((input) => productInputSchema.parse(input)).handler(createSsrRpc("a06af6ff865b5e860a346d97fd512bc7bd318bbaecfe3f9ed4ae1b3eaca68bda"));
var updateManagedProduct = createServerFn({ method: "POST" }).validator((input) => updateProductSchema.parse(input)).handler(createSsrRpc("15136ba682bab98ae9b6e4482db97dfebad96ce0b3fb6ca3a45aec92b872673a"));
var deleteManagedProduct = createServerFn({ method: "POST" }).validator((input) => adminPasswordSchema.extend({ id: stringType().uuid() }).parse(input)).handler(createSsrRpc("53f98c442e3925ef5c9ff763fd7b1a203088fc1e04a6be90d9485defffb250d4"));
async function fetchProducts(first = 24) {
	const { data, error } = await supabase.from("products").select(PRODUCT_SELECT).eq("is_published", true).order("created_at", { ascending: false }).limit(first);
	if (error) throw new Error(`Η φόρτωση του καταλόγου απέτυχε: ${error.message}`);
	return (data ?? []).map((row) => mapCatalogProduct(row));
}
async function fetchProductByHandle(handle) {
	const { data, error } = await supabase.from("products").select(PRODUCT_SELECT).eq("handle", handle).eq("is_published", true).maybeSingle();
	if (error) throw new Error(`Η φόρτωση του προϊόντος απέτυχε: ${error.message}`);
	return data ? mapCatalogProduct(data) : null;
}
function formatPrice(amount, currencyCode) {
	return new Intl.NumberFormat("el-GR", {
		style: "currency",
		currency: currencyCode
	}).format(parseFloat(amount));
}
//#endregion
export { deleteManagedProduct as a, formatPrice as c, updateManagedProduct as d, createProductSku as i, listManagedProductCategories as l, createManagedProduct as n, fetchProductByHandle as o, createManagedProductCategory as r, fetchProducts as s, DEFAULT_CARE_INSTRUCTIONS as t, listManagedProducts as u };
