import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { a as numberType, o as objectType, s as stringType } from "../_libs/zod.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
import { createHash } from "node:crypto";
//#region node_modules/.nitro/vite/services/ssr/assets/cart-Cp-aTplS.js
var cartTokenSchema = stringType().uuid();
var addItemSchema = objectType({
	cartToken: cartTokenSchema,
	productId: stringType().uuid(),
	quantity: numberType().int().min(1).max(20)
});
var changeItemSchema = objectType({
	cartToken: cartTokenSchema,
	productId: stringType().uuid(),
	quantity: numberType().int().min(1).max(20)
});
function hashCartToken(cartToken) {
	return createHash("sha256").update(cartToken).digest("hex");
}
async function loadCart(cartToken) {
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const { data: cartRows, error: cartError } = await supabaseAdmin.from("cart_items").select("product_id, quantity").eq("cart_token_hash", hashCartToken(cartToken)).order("created_at", { ascending: true });
	if (cartError) throw new Error(`Η φόρτωση του καλαθιού απέτυχε: ${cartError.message}`);
	if (!cartRows?.length) return [];
	const { data: products, error: productsError } = await supabaseAdmin.from("products").select("id, sku, stock, title, description, handle, product_type, price, image_url, dimensions, height_cm, length_cm, width_cm, weight_grams, care, glazed, home_use").in("id", cartRows.map((item) => item.product_id)).eq("is_published", true);
	if (productsError) throw new Error(`Η φόρτωση προϊόντων καλαθιού απέτυχε: ${productsError.message}`);
	const productById = new Map((products ?? []).map((product) => [product.id, product]));
	return cartRows.flatMap((item) => {
		const row = productById.get(item.product_id);
		if (!row) return [];
		return [{
			quantity: item.quantity,
			product: {
				id: row.id,
				sku: row.sku,
				stock: row.stock,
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
				heightCm: row.height_cm,
				lengthCm: row.length_cm,
				widthCm: row.width_cm,
				weightGrams: row.weight_grams,
				care: row.care,
				glazed: row.glazed,
				homeUse: row.home_use,
				fired: null
			}
		}];
	});
}
var getGuestCart_createServerFn_handler = createServerRpc({
	id: "cc909122aea5ee6c8e50d88d419d60c12847c5b42afe8c6aeea148ddff502b12",
	name: "getGuestCart",
	filename: "src/lib/cart.ts"
}, (opts) => getGuestCart.__executeServer(opts));
var getGuestCart = createServerFn({ method: "POST" }).validator((input) => objectType({ cartToken: cartTokenSchema }).parse(input)).handler(getGuestCart_createServerFn_handler, ({ data }) => loadCart(data.cartToken));
var addGuestCartItem_createServerFn_handler = createServerRpc({
	id: "3b5a3c54869bdf07886192477885bfe0d76a3a5db38cb1a14cfc10150d04d6e6",
	name: "addGuestCartItem",
	filename: "src/lib/cart.ts"
}, (opts) => addGuestCartItem.__executeServer(opts));
var addGuestCartItem = createServerFn({ method: "POST" }).validator((input) => addItemSchema.parse(input)).handler(addGuestCartItem_createServerFn_handler, async ({ data }) => {
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const { error } = await supabaseAdmin.rpc("add_cart_item", {
		p_cart_token_hash: hashCartToken(data.cartToken),
		p_product_id: data.productId,
		p_quantity: data.quantity
	});
	if (error) throw new Error(`Η προσθήκη στο καλάθι απέτυχε: ${error.message}`);
	return loadCart(data.cartToken);
});
var updateGuestCartItem_createServerFn_handler = createServerRpc({
	id: "1730ee7b2a4ba4a8f0ec0922ed08a41436dea18deecca42ed423b7c4ca96b448",
	name: "updateGuestCartItem",
	filename: "src/lib/cart.ts"
}, (opts) => updateGuestCartItem.__executeServer(opts));
var updateGuestCartItem = createServerFn({ method: "POST" }).validator((input) => changeItemSchema.parse(input)).handler(updateGuestCartItem_createServerFn_handler, async ({ data }) => {
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const { error } = await supabaseAdmin.rpc("update_cart_item_quantity", {
		p_cart_token_hash: hashCartToken(data.cartToken),
		p_product_id: data.productId,
		p_quantity: data.quantity
	});
	if (error) throw new Error(`Η ενημέρωση του καλαθιού απέτυχε: ${error.message}`);
	return loadCart(data.cartToken);
});
var removeGuestCartItem_createServerFn_handler = createServerRpc({
	id: "5dd8a300ea4630cd1e7eaf89f35e5428aeb4c6c06cef5653863f68f852fb7567",
	name: "removeGuestCartItem",
	filename: "src/lib/cart.ts"
}, (opts) => removeGuestCartItem.__executeServer(opts));
var removeGuestCartItem = createServerFn({ method: "POST" }).validator((input) => objectType({
	cartToken: cartTokenSchema,
	productId: stringType().uuid()
}).parse(input)).handler(removeGuestCartItem_createServerFn_handler, async ({ data }) => {
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const { error } = await supabaseAdmin.from("cart_items").delete().eq("cart_token_hash", hashCartToken(data.cartToken)).eq("product_id", data.productId);
	if (error) throw new Error(`Η αφαίρεση από το καλάθι απέτυχε: ${error.message}`);
	return loadCart(data.cartToken);
});
var clearGuestCart_createServerFn_handler = createServerRpc({
	id: "a53f6ec99ff4fd20b268794da288436e69d7a03a70ef7341d6bb4fa71c5250db",
	name: "clearGuestCart",
	filename: "src/lib/cart.ts"
}, (opts) => clearGuestCart.__executeServer(opts));
var clearGuestCart = createServerFn({ method: "POST" }).validator((input) => objectType({ cartToken: cartTokenSchema }).parse(input)).handler(clearGuestCart_createServerFn_handler, async ({ data }) => {
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const { error } = await supabaseAdmin.from("cart_items").delete().eq("cart_token_hash", hashCartToken(data.cartToken));
	if (error) throw new Error(`Η εκκαθάριση του καλαθιού απέτυχε: ${error.message}`);
});
//#endregion
export { addGuestCartItem_createServerFn_handler, clearGuestCart_createServerFn_handler, getGuestCart_createServerFn_handler, removeGuestCartItem_createServerFn_handler, updateGuestCartItem_createServerFn_handler };
