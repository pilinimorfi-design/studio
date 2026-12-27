//#region node_modules/.nitro/vite/services/ssr/assets/uuid-D_GS_eNK.js
function createUuid() {
	const cryptoApi = globalThis.crypto;
	if (!cryptoApi) throw new Error("Secure random number generation is unavailable.");
	if (typeof cryptoApi.randomUUID === "function") return cryptoApi.randomUUID();
	if (typeof cryptoApi.getRandomValues !== "function") throw new Error("Secure random number generation is unavailable.");
	const bytes = cryptoApi.getRandomValues(/* @__PURE__ */ new Uint8Array(16));
	bytes[6] = bytes[6] & 15 | 64;
	bytes[8] = bytes[8] & 63 | 128;
	const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
	return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}
//#endregion
export { createUuid as t };
