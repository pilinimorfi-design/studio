import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
import { o as objectType, s as stringType } from "../_libs/zod.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-BXkdVxbv.js
var contactSchema = objectType({
	name: stringType().trim().min(2, { message: "Γράψτε το όνομά σας" }).max(100, { message: "Το όνομα πρέπει να είναι έως 100 χαρακτήρες" }),
	phone: stringType().trim().regex(/^\+?[0-9\s-]{10,16}$/, { message: "Γράψτε έναν έγκυρο αριθμό τηλεφώνου" }),
	message: stringType().trim().min(10, { message: "Το μήνυμα πρέπει να έχει τουλάχιστον 10 χαρακτήρες" }).max(1e3, { message: "Το μήνυμα πρέπει να είναι έως 1000 χαρακτήρες" })
});
var submitContactMessage_createServerFn_handler = createServerRpc({
	id: "763f4af873b329f2b210c8fb443b7fa92683fdca550009f35b177622ffffb816",
	name: "submitContactMessage",
	filename: "src/lib/contact.ts"
}, (opts) => submitContactMessage.__executeServer(opts));
var submitContactMessage = createServerFn({ method: "POST" }).validator((input) => contactSchema.parse(input)).handler(submitContactMessage_createServerFn_handler, async ({ data }) => {
	const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
	const { error } = await createClient(process.env["SUPABASE_URL"], key, {
		auth: { persistSession: false },
		global: { fetch: (input, init) => {
			const h = new Headers(init?.headers);
			if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
			h.set("apikey", key);
			return fetch(input, {
				...init,
				headers: h
			});
		} }
	}).from("contact_submissions").insert({
		name: data.name,
		phone: data.phone,
		message: data.message
	});
	if (error) throw new Error("Η αποστολή απέτυχε. Δοκιμάστε ξανά.");
	return { ok: true };
});
//#endregion
export { submitContactMessage_createServerFn_handler };
