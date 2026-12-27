//#region node_modules/.nitro/vite/services/ssr/assets/shipping-BBkZMeDC.js
var BOXNOW_PACKAGES = [
	{
		size: "small",
		label: "Μικρό",
		heightCm: 7,
		lengthCm: 44,
		widthCm: 59,
		price: 4
	},
	{
		size: "medium",
		label: "Μεσαίο",
		heightCm: 16,
		lengthCm: 44,
		widthCm: 59,
		price: 5
	},
	{
		size: "large",
		label: "Μεγάλο",
		heightCm: 35,
		lengthCm: 44,
		widthCm: 59,
		price: 10
	}
];
function fitsLocker(dimensions, locker) {
	const itemSides = [...dimensions].sort((first, second) => second - first);
	const lockerSides = [
		locker.heightCm,
		locker.lengthCm,
		locker.widthCm
	].sort((first, second) => second - first);
	return itemSides.every((side, index) => side <= lockerSides[index]);
}
function packBoxNowItems(items) {
	const units = [];
	for (const item of items) {
		if ([
			item.heightCm,
			item.lengthCm,
			item.widthCm
		].some((dimension) => !dimension || !Number.isFinite(dimension) || dimension <= 0)) return {
			packages: [],
			error: `Δεν υπάρχουν έγκυρες διαστάσεις συσκευασίας για το προϊόν «${item.title}».`
		};
		const packedDimensions = [
			Number((item.heightCm + 1).toFixed(2)),
			Number((item.lengthCm + 1).toFixed(2)),
			Number((item.widthCm + 1).toFixed(2))
		];
		const volumeCm3 = packedDimensions.reduce((volume, dimension) => volume * dimension, 1);
		if (volumeCm3 > BOXNOW_PACKAGES[2].heightCm * BOXNOW_PACKAGES[2].lengthCm * BOXNOW_PACKAGES[2].widthCm || !BOXNOW_PACKAGES.some((locker) => fitsLocker(packedDimensions, locker))) return {
			packages: [],
			error: `Το προϊόν «${item.title}» δεν χωράει στη μεγαλύτερη θυρίδα BoxNow.`
		};
		for (let index = 0; index < item.quantity; index += 1) units.push({
			productId: item.productId,
			title: item.title,
			volumeCm3,
			dimensions: packedDimensions
		});
	}
	units.sort((first, second) => second.volumeCm3 - first.volumeCm3 || first.productId.localeCompare(second.productId));
	const packages = [];
	for (const unit of units) {
		const fittingPackage = packages.map((parcel) => {
			const totalVolume = parcel.volumeCm3 + unit.volumeCm3;
			const largestItemVolume = Math.max(parcel.largestItemVolumeCm3, unit.volumeCm3);
			const size = BOXNOW_PACKAGES.find((candidate) => candidate.heightCm * candidate.lengthCm * candidate.widthCm * .7 >= Math.max(totalVolume, largestItemVolume) && [...parcel.itemDimensions, unit.dimensions].every((dimensions) => fitsLocker(dimensions, candidate)) && fitsLocker(unit.dimensions, candidate));
			return size ? {
				parcel,
				size,
				remaining: size.heightCm * size.lengthCm * size.widthCm - totalVolume
			} : null;
		}).filter((candidate) => candidate !== null).sort((first, second) => first.remaining - second.remaining)[0];
		const parcel = fittingPackage?.parcel ?? (() => {
			const created = {
				size: BOXNOW_PACKAGES.find((size) => size.heightCm * size.lengthCm * size.widthCm * .7 >= unit.volumeCm3 && fitsLocker(unit.dimensions, size)).size,
				volumeCm3: 0,
				largestItemVolumeCm3: 0,
				itemDimensions: [],
				items: /* @__PURE__ */ new Map()
			};
			packages.push(created);
			return created;
		})();
		if (fittingPackage) parcel.size = fittingPackage.size.size;
		parcel.volumeCm3 += unit.volumeCm3;
		parcel.largestItemVolumeCm3 = Math.max(parcel.largestItemVolumeCm3, unit.volumeCm3);
		parcel.itemDimensions.push(unit.dimensions);
		const parcelItem = parcel.items.get(unit.productId);
		if (parcelItem) parcelItem.quantity += 1;
		else parcel.items.set(unit.productId, {
			title: unit.title,
			quantity: 1
		});
	}
	return {
		packages: packages.map((parcel) => ({
			size: parcel.size,
			volumeCm3: parcel.volumeCm3,
			price: BOXNOW_PACKAGES.find((size) => size.size === parcel.size).price,
			items: [...parcel.items].map(([productId, item]) => ({
				productId,
				title: item.title,
				quantity: item.quantity
			}))
		})),
		error: null
	};
}
//#endregion
export { packBoxNowItems as n, BOXNOW_PACKAGES as t };
