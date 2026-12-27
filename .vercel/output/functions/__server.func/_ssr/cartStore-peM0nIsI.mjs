import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createSsrRpc } from "./createSsrRpc-aFR0bMus.mjs";
import { t as createUuid } from "./uuid-D_GS_eNK.mjs";
import { a as numberType, o as objectType, s as stringType } from "../_libs/zod.mjs";
import { n as persist, r as create, t as createJSONStorage } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cartStore-peM0nIsI.js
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
var getGuestCart = createServerFn({ method: "POST" }).validator((input) => objectType({ cartToken: cartTokenSchema }).parse(input)).handler(createSsrRpc("cc909122aea5ee6c8e50d88d419d60c12847c5b42afe8c6aeea148ddff502b12"));
var addGuestCartItem = createServerFn({ method: "POST" }).validator((input) => addItemSchema.parse(input)).handler(createSsrRpc("3b5a3c54869bdf07886192477885bfe0d76a3a5db38cb1a14cfc10150d04d6e6"));
var updateGuestCartItem = createServerFn({ method: "POST" }).validator((input) => changeItemSchema.parse(input)).handler(createSsrRpc("1730ee7b2a4ba4a8f0ec0922ed08a41436dea18deecca42ed423b7c4ca96b448"));
var removeGuestCartItem = createServerFn({ method: "POST" }).validator((input) => objectType({
	cartToken: cartTokenSchema,
	productId: stringType().uuid()
}).parse(input)).handler(createSsrRpc("5dd8a300ea4630cd1e7eaf89f35e5428aeb4c6c06cef5653863f68f852fb7567"));
createServerFn({ method: "POST" }).validator((input) => objectType({ cartToken: cartTokenSchema }).parse(input)).handler(createSsrRpc("a53f6ec99ff4fd20b268794da288436e69d7a03a70ef7341d6bb4fa71c5250db"));
function getOrCreateCartToken(cartToken) {
	return cartToken ?? createUuid();
}
var useCartStore = create()(persist((set, get) => ({
	cartToken: null,
	items: [],
	isLoading: false,
	error: null,
	clearLocalCart: () => set({
		items: [],
		error: null
	}),
	loadCart: async () => {
		const { cartToken } = get();
		if (!cartToken) return;
		try {
			set({
				items: await getGuestCart({ data: { cartToken } }),
				error: null
			});
		} catch (error) {
			console.error("Failed to load cart:", error);
			set({ error: "Δεν ήταν δυνατή η φόρτωση του καλαθιού." });
		}
	},
	addItem: async (product) => {
		set({
			isLoading: true,
			error: null
		});
		try {
			const cartToken = getOrCreateCartToken(get().cartToken);
			set({ cartToken });
			set({ items: await addGuestCartItem({ data: {
				cartToken,
				productId: product.id,
				quantity: 1
			} }) });
		} catch (error) {
			console.error("Failed to add cart item:", error);
			set({ error: error instanceof Error ? error.message : "Δεν ήταν δυνατή η προσθήκη του προϊόντος στο καλάθι." });
			throw error;
		} finally {
			set({ isLoading: false });
		}
	},
	updateQuantity: async (productId, quantity) => {
		const { cartToken } = get();
		if (!cartToken) return;
		if (quantity <= 0) return get().removeItem(productId);
		set({
			isLoading: true,
			error: null
		});
		try {
			set({ items: await updateGuestCartItem({ data: {
				cartToken,
				productId,
				quantity
			} }) });
		} catch (error) {
			console.error("Failed to update cart item:", error);
			set({ error: error instanceof Error ? error.message : "Δεν ήταν δυνατή η ενημέρωση της ποσότητας." });
			throw error;
		} finally {
			set({ isLoading: false });
		}
	},
	removeItem: async (productId) => {
		const { cartToken } = get();
		if (!cartToken) return;
		set({
			isLoading: true,
			error: null
		});
		try {
			set({ items: await removeGuestCartItem({ data: {
				cartToken,
				productId
			} }) });
		} catch (error) {
			console.error("Failed to remove cart item:", error);
			set({ error: "Δεν ήταν δυνατή η αφαίρεση του προϊόντος." });
			throw error;
		} finally {
			set({ isLoading: false });
		}
	}
}), {
	name: "guest-cart",
	storage: createJSONStorage(() => ({
		getItem: (name) => {
			try {
				return sessionStorage.getItem(name);
			} catch {
				return null;
			}
		},
		setItem: (name, value) => {
			try {
				sessionStorage.setItem(name, value);
			} catch {}
		},
		removeItem: (name) => {
			try {
				sessionStorage.removeItem(name);
			} catch {}
		}
	})),
	partialize: (state) => ({
		cartToken: state.cartToken,
		items: state.items
	})
}));
//#endregion
export { useCartStore as t };
