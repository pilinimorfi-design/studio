import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { o as objectType, s as stringType, t as arrayType } from "../_libs/zod.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/postal-code-1dqW8O0P.js
var postalCodeSchema = stringType().regex(/^\d{5}$/, "Ο ταχυδρομικός κώδικας πρέπει να έχει 5 ψηφία.");
var nominatimResultSchema = arrayType(objectType({ address: objectType({
	postcode: stringType().optional(),
	city: stringType().optional(),
	town: stringType().optional(),
	village: stringType().optional(),
	hamlet: stringType().optional(),
	municipality: stringType().optional(),
	city_district: stringType().optional(),
	county: stringType().optional(),
	state: stringType().optional()
}).passthrough().optional() }));
function parseGreekPostalCodeAddress(results, postalCode) {
	const parsed = nominatimResultSchema.safeParse(results);
	if (!parsed.success) return null;
	const address = parsed.data.find((item) => item.address?.postcode?.replace(/\D/g, "") === postalCode)?.address;
	if (!address) return null;
	const city = address.city?.trim() || address.town?.trim() || address.village?.trim() || address.hamlet?.trim() || address.municipality?.trim() || address.city_district?.trim() || null;
	const county = address.county?.trim() || address.state?.trim() || null;
	return city || county ? {
		city,
		county
	} : null;
}
var cache = /* @__PURE__ */ new Map();
var inFlightLookups = /* @__PURE__ */ new Map();
var nominatimSearchUrl = process.env["NOMINATIM_SEARCH_URL"] ?? "https://nominatim.openstreetmap.org/search";
var nextAllowedRequestAt = 0;
var requestQueue = Promise.resolve();
async function fetchGreekPostalCodeAddress(postalCode) {
	const request = requestQueue.then(async () => {
		const wait = Math.max(0, nextAllowedRequestAt - Date.now());
		if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait));
		nextAllowedRequestAt = Date.now() + 1e3;
		const url = new URL(nominatimSearchUrl);
		url.search = new URLSearchParams({
			postalcode: postalCode,
			country: "Greece",
			format: "jsonv2",
			addressdetails: "1",
			limit: "5",
			"accept-language": "el"
		}).toString();
		const response = await fetch(url, { headers: {
			Accept: "application/json",
			"User-Agent": "PilinimorfiStudio/1.0 (Greek postal-code city lookup)"
		} });
		if (!response.ok) throw new Error(`Η αναζήτηση ταχυδρομικού κώδικα απέτυχε (HTTP ${response.status}).`);
		return parseGreekPostalCodeAddress(await response.json(), postalCode);
	});
	requestQueue = request.then(() => void 0, () => void 0);
	return request;
}
var lookupGreekPostalCode_createServerFn_handler = createServerRpc({
	id: "8443cf6e8030bdb789b57feba807417ee74d701e1756617fdb7c64896976d582",
	name: "lookupGreekPostalCode",
	filename: "src/lib/postal-code.ts"
}, (opts) => lookupGreekPostalCode.__executeServer(opts));
var lookupGreekPostalCode = createServerFn({ method: "POST" }).validator((input) => postalCodeSchema.parse(input)).handler(lookupGreekPostalCode_createServerFn_handler, async ({ data }) => {
	const cached = cache.get(data);
	if (cached && cached.expiresAt > Date.now()) return cached.address;
	const existing = inFlightLookups.get(data);
	if (existing) return existing;
	const lookup = fetchGreekPostalCodeAddress(data).then((address) => {
		cache.set(data, {
			address,
			expiresAt: Date.now() + (address ? 864e5 : 6e5)
		});
		return address;
	}, (error) => {
		throw error;
	});
	inFlightLookups.set(data, lookup);
	try {
		return await lookup;
	} finally {
		inFlightLookups.delete(data);
	}
});
//#endregion
export { lookupGreekPostalCode_createServerFn_handler };
