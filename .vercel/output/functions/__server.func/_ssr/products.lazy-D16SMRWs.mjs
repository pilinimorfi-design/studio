import { i as __toESM } from "../__23tanstack-start-server-fn-resolver-CyL0hehP.mjs";
import { x as Link, y as createLazyFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as supabase } from "./client-DBULuq1F.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { a as deleteManagedProduct, c as formatPrice, d as updateManagedProduct, i as createProductSku, l as listManagedProductCategories, n as createManagedProduct, r as createManagedProductCategory, t as DEFAULT_CARE_INSTRUCTIONS, u as listManagedProducts } from "./shopify-DxAwZw_j.mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { i as useQuery, o as useQueryClient } from "../_libs/tanstack__react-query.mjs";
import { l as productsQuery } from "./queries-BY9kcBNA.mjs";
import { t as Button } from "./button-B6-cMX0D.mjs";
import { n as Textarea, t as Input } from "./textarea-UK0c_a3Z.mjs";
import { d as Pencil, i as Upload, l as Plus, o as Trash2 } from "../_libs/lucide-react.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-BHgEEegB.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/products.lazy-D16SMRWs.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var emptyForm = () => ({
	title: "",
	description: "",
	price: "",
	stock: "1",
	categoryId: "",
	imageUrl: "",
	heightCm: "",
	lengthCm: "",
	widthCm: "",
	weightGrams: "",
	care: DEFAULT_CARE_INSTRUCTIONS,
	glazed: false,
	homeUse: false,
	fired: false,
	isPublished: true
});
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
var KNOWN_CATEGORY_SLUGS = {
	βαζα: "baza",
	βαζο: "baza",
	κουπες: "cups",
	κουπα: "cups",
	γλαστρες: "glastres",
	γλαστρα: "glastres",
	μπολ: "mpol",
	πιατα: "piata",
	πιατο: "piata",
	τασακια: "tasakia",
	τασακι: "tasakia",
	ρεσο: "reso",
	θηκες: "thikes",
	θηκη: "thikes"
};
function categoryToSlug(value) {
	const normalized = value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
	if (KNOWN_CATEGORY_SLUGS[normalized]) return KNOWN_CATEGORY_SLUGS[normalized];
	return normalized.replace(/[α-ως]/g, (char) => greekTransliteration[char] ?? char).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "general";
}
function FieldLabel({ htmlFor, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
		htmlFor,
		className: "mb-1.5 block text-sm font-medium",
		children
	});
}
function ProductManagementForm() {
	const queryClient = useQueryClient();
	const [adminPassword, setAdminPassword] = (0, import_react.useState)("");
	const [isAdmin, setIsAdmin] = (0, import_react.useState)(false);
	const [form, setForm] = (0, import_react.useState)(emptyForm);
	const [newCategoryName, setNewCategoryName] = (0, import_react.useState)("");
	const [isAddingCategory, setIsAddingCategory] = (0, import_react.useState)(false);
	const [categoryError, setCategoryError] = (0, import_react.useState)("");
	const [categorySuccess, setCategorySuccess] = (0, import_react.useState)("");
	const [sku, setSku] = (0, import_react.useState)(createProductSku);
	const [editingProductId, setEditingProductId] = (0, import_react.useState)(null);
	const [isSubmitting, setIsSubmitting] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [success, setSuccess] = (0, import_react.useState)("");
	const [isUploading, setIsUploading] = (0, import_react.useState)(false);
	const [uploadError, setUploadError] = (0, import_react.useState)("");
	const fileInputRef = (0, import_react.useRef)(null);
	const categorySelectRef = (0, import_react.useRef)(null);
	const products = useQuery({
		queryKey: ["admin-products"],
		queryFn: () => listManagedProducts({ data: { adminPassword } }),
		enabled: isAdmin,
		retry: false
	});
	const categories = useQuery({
		queryKey: ["admin-product-categories"],
		queryFn: () => listManagedProductCategories({ data: { adminPassword } }),
		enabled: isAdmin,
		retry: false
	});
	(0, import_react.useEffect)(() => {
		if (!isAdmin || !products.isSuccess || !categories.isSuccess) return;
		categorySelectRef.current?.scrollIntoView({
			behavior: "smooth",
			block: "center"
		});
		categorySelectRef.current?.focus({ preventScroll: true });
	}, [
		categories.isSuccess,
		isAdmin,
		products.isSuccess
	]);
	function resetForm() {
		setForm(emptyForm());
		setSku(createProductSku());
		setEditingProductId(null);
	}
	async function handleSubmit(event) {
		event.preventDefault();
		setError("");
		setSuccess("");
		if (!form.categoryId) {
			setError("Επιλέξτε κατηγορία για το προϊόν.");
			return;
		}
		setIsSubmitting(true);
		try {
			const input = {
				adminPassword,
				sku,
				...form
			};
			const product = editingProductId ? await updateManagedProduct({ data: {
				...input,
				id: editingProductId
			} }) : await createManagedProduct({ data: input });
			setSuccess(editingProductId ? `Οι αλλαγές στο «${product.title}» αποθηκεύτηκαν.` : `Το «${product.title}» προστέθηκε με κωδικό ${product.sku}.`);
			resetForm();
			await Promise.all([queryClient.invalidateQueries({ queryKey: ["admin-products"] }), queryClient.invalidateQueries({ queryKey: productsQuery.queryKey })]);
		} catch (submitError) {
			setError(submitError instanceof Error ? submitError.message : "Η αποθήκευση του προϊόντος απέτυχε.");
		} finally {
			setIsSubmitting(false);
		}
	}
	async function addCategory() {
		setCategoryError("");
		setCategorySuccess("");
		setIsAddingCategory(true);
		try {
			const category = await createManagedProductCategory({ data: {
				adminPassword,
				name: newCategoryName.trim()
			} });
			setForm((current) => ({
				...current,
				categoryId: category.id
			}));
			setNewCategoryName("");
			setCategorySuccess(`Η κατηγορία «${category.name}» είναι διαθέσιμη.`);
			await queryClient.invalidateQueries({ queryKey: ["admin-product-categories"] });
		} catch (addError) {
			setCategoryError(addError instanceof Error ? addError.message : "Η προσθήκη κατηγορίας απέτυχε.");
		} finally {
			setIsAddingCategory(false);
		}
	}
	function editProduct(product) {
		setEditingProductId(product.id);
		setSku(product.sku);
		const categoryId = product.categoryId ?? categories.data?.find((category) => category.name.trim().toLocaleLowerCase("el") === product.productType.trim().toLocaleLowerCase("el"))?.id ?? "";
		setForm({
			title: product.title,
			description: product.description,
			price: product.price.amount,
			stock: String(product.stock),
			categoryId,
			imageUrl: product.imageUrl ?? "",
			heightCm: product.heightCm === null || product.heightCm === void 0 ? "" : String(product.heightCm),
			lengthCm: product.lengthCm === null || product.lengthCm === void 0 ? "" : String(product.lengthCm),
			widthCm: product.widthCm === null || product.widthCm === void 0 ? "" : String(product.widthCm),
			weightGrams: product.weightGrams === null ? "" : String(product.weightGrams),
			care: product.care ?? "Πλύνετε στο χέρι με χλιαρό νερό και ήπιο απορρυπαντικό.\nΑποφύγετε τις απότομες αλλαγές θερμοκρασίας.\nΜη χρησιμοποιείτε σύρμα ή σκληρά σφουγγάρια.\nΑπαγορεύεται η εισαγωγή των κεραμικών στον φούρνο μικροκυμάτων.\nΚάθε κομμάτι είναι χειροποίητο· μικρές διαφορές στο σχήμα και το χρώμα είναι φυσικές.",
			glazed: product.glazed ?? false,
			homeUse: product.homeUse ?? false,
			fired: product.fired ?? false,
			isPublished: product.isPublished
		});
		setError("");
		setSuccess("");
		document.getElementById("product-form")?.scrollIntoView({ behavior: "smooth" });
	}
	async function removeProduct(product) {
		if (!window.confirm(`Να διαγραφεί οριστικά το «${product.title}»;`)) return;
		setError("");
		setSuccess("");
		try {
			await deleteManagedProduct({ data: {
				adminPassword,
				id: product.id
			} });
			if (editingProductId === product.id) resetForm();
			setSuccess(`Το «${product.title}» διαγράφηκε.`);
			await Promise.all([queryClient.invalidateQueries({ queryKey: ["admin-products"] }), queryClient.invalidateQueries({ queryKey: productsQuery.queryKey })]);
		} catch (deleteError) {
			setError(deleteError instanceof Error ? deleteError.message : "Η διαγραφή απέτυχε.");
		}
	}
	const normalizeCategoryName = (value) => value.trim().normalize("NFKC").toLocaleLowerCase("el");
	const categoryGroups = (categories.data ?? []).map((category) => ({
		...category,
		products: []
	}));
	if (products.isSuccess) for (const product of products.data) {
		const category = categoryGroups.find((group) => group.id === product.categoryId) ?? categoryGroups.find((group) => normalizeCategoryName(group.name) === normalizeCategoryName(product.productType));
		if (category) category.products.push(product);
	}
	const uncategorizedProducts = products.isSuccess ? products.data.filter((product) => !categoryGroups.some((category) => category.id === product.categoryId || normalizeCategoryName(category.name) === normalizeCategoryName(product.productType))) : [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-5 py-12 md:py-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "mb-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-medium uppercase tracking-[0.18em] text-primary",
						children: "Διαχειριση καταστηματος"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-3 font-display text-4xl text-foreground md:text-5xl",
						children: "Προϊόντα"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 max-w-2xl text-muted-foreground",
						children: [
							"Ο δημόσιος κατάλογος και τα προϊόντα του αποθηκεύονται στη Supabase. Βρες τα προϊόντα στη",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/",
								className: "underline underline-offset-4",
								children: "δημόσια σελίδα καταλόγου"
							}),
							". Το καλάθι είναι ενεργό· η ολοκλήρωση παραγγελιών θα ενεργοποιηθεί μετά τη σύνδεση EveryPay και των υπηρεσιών αποστολής."
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mb-10 rounded-lg border border-border bg-card p-6 shadow-soft md:p-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl",
						children: "Πρόσβαση διαχείρισης"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "mt-5 flex flex-col gap-3 sm:flex-row sm:items-end",
						onSubmit: (event) => {
							event.preventDefault();
							setError("");
							setIsAdmin(true);
							products.refetch();
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "w-full max-w-md",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldLabel, {
								htmlFor: "admin-password",
								children: "Κωδικός διαχείρισης"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "admin-password",
								type: "password",
								autoComplete: "current-password",
								value: adminPassword,
								onChange: (event) => setAdminPassword(event.target.value),
								required: true
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							disabled: products.isFetching,
							children: products.isFetching ? "Έλεγχος..." : "Φόρτωση καταλόγου"
						})]
					}),
					products.isError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "alert",
						className: "mt-4 text-sm text-destructive",
						children: products.error instanceof Error ? products.error.message : "Δεν ήταν δυνατή η φόρτωση των προϊόντων."
					}),
					isAdmin && products.isSuccess && categories.isSuccess && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "status",
						className: "mt-4 text-sm text-primary",
						children: "Η σύνδεση στο διαχειριστικό ολοκληρώθηκε. Η εστίαση μεταφέρθηκε στην κατηγορία."
					})
				]
			}),
			isAdmin && categories.isError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "mb-6 text-sm text-destructive",
				children: categories.error instanceof Error ? categories.error.message : "Δεν ήταν δυνατή η φόρτωση των κατηγοριών."
			}),
			isAdmin && products.isSuccess && categories.isSuccess && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "product-form",
					className: "rounded-lg border border-border bg-card p-6 shadow-soft md:p-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl",
							children: editingProductId ? "Επεξεργασία προϊόντος" : "Νέο προϊόν"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: "Ο μοναδικός κωδικός SKU δημιουργείται αυτόματα."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleSubmit,
							className: "mt-6 space-y-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldLabel, {
										htmlFor: "product-category",
										children: "Κατηγορία"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
										value: form.categoryId,
										onValueChange: (categoryId) => setForm({
											...form,
											categoryId
										}),
										required: true,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
											ref: categorySelectRef,
											id: "product-category",
											"aria-label": "Κατηγορία",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Επιλέξτε κατηγορία" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: categories.data.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: category.id,
											children: category.name
										}, category.id)) })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-3 flex gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											"aria-label": "Νέα κατηγορία",
											placeholder: "Προσθήκη νέας κατηγορίας",
											value: newCategoryName,
											onChange: (event) => setNewCategoryName(event.target.value),
											maxLength: 100
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "button",
											variant: "outline",
											disabled: isAddingCategory || !newCategoryName.trim(),
											onClick: () => void addCategory(),
											children: isAddingCategory ? "Προσθήκη..." : "Προσθήκη"
										})]
									}),
									categoryError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										role: "alert",
										className: "mt-2 text-sm text-destructive",
										children: categoryError
									}),
									categorySuccess && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										role: "status",
										className: "mt-2 text-sm text-muted-foreground",
										children: categorySuccess
									})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldLabel, {
									htmlFor: "product-image",
									children: "Φωτογραφία (προαιρετικό)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-1 flex flex-col gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "flex cursor-pointer items-center gap-2 rounded-md border border-dashed border-border p-3 text-sm text-muted-foreground hover:border-primary hover:text-primary transition-colors",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "size-4 shrink-0" }),
												isUploading ? "Μεταφόρτωση..." : "Επιλέξτε αρχείο εικόνας",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													ref: fileInputRef,
													type: "file",
													accept: "image/*",
													className: "sr-only",
													disabled: isUploading,
													onChange: async (e) => {
														const file = e.target.files?.[0];
														if (!file) return;
														setUploadError("");
														if (!form.categoryId) {
															setUploadError("Επιλέξτε πρώτα κατηγορία προϊόντος πριν ανεβάσετε φωτογραφία.");
															if (fileInputRef.current) fileInputRef.current.value = "";
															return;
														}
														setIsUploading(true);
														try {
															const selectedCat = categories.data?.find((c) => c.id === form.categoryId);
															const categorySlug = selectedCat ? categoryToSlug(selectedCat.name) : "general";
															const ext = file.name.split(".").pop() ?? "jpg";
															const path = `${categorySlug}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
															let bucketName = "images";
															let { error: uploadErr } = await supabase.storage.from(bucketName).upload(path, file, { upsert: false });
															if (uploadErr && (uploadErr.message?.includes("Bucket not found") || uploadErr.statusCode === "404")) {
																bucketName = "product-images";
																uploadErr = (await supabase.storage.from(bucketName).upload(path, file, { upsert: false })).error;
															}
															if (uploadErr) throw uploadErr;
															const { data: urlData } = supabase.storage.from(bucketName).getPublicUrl(path);
															setForm((f) => ({
																...f,
																imageUrl: urlData.publicUrl
															}));
														} catch (err) {
															setUploadError(err instanceof Error ? err.message : "Η μεταφόρτωση απέτυχε.");
														} finally {
															setIsUploading(false);
															if (fileInputRef.current) fileInputRef.current.value = "";
														}
													}
												})
											]
										}),
										uploadError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											role: "alert",
											className: "text-sm text-destructive",
											children: uploadError
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "product-image",
											type: "url",
											placeholder: "https://... (ή χρησιμοποιήστε το upload παραπάνω)",
											value: form.imageUrl,
											onChange: (event) => setForm({
												...form,
												imageUrl: event.target.value
											})
										}),
										form.imageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: form.imageUrl,
											alt: "Προεπισκόπηση",
											className: "mt-1 h-28 w-28 rounded-md object-cover border border-border",
											onError: (e) => {
												e.target.style.display = "none";
											}
										})
									]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldLabel, {
									htmlFor: "product-title",
									children: "Τίτλος"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "product-title",
									value: form.title,
									onChange: (event) => setForm({
										...form,
										title: event.target.value
									}),
									required: true,
									minLength: 2,
									maxLength: 150
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldLabel, {
									htmlFor: "product-description",
									children: "Περιγραφή"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									id: "product-description",
									value: form.description,
									onChange: (event) => setForm({
										...form,
										description: event.target.value
									}),
									required: true,
									maxLength: 5e3,
									rows: 5
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-5 sm:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldLabel, {
										htmlFor: "product-price",
										children: "Τιμή (€)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "product-price",
										type: "number",
										min: "0.01",
										step: "0.01",
										value: form.price,
										onChange: (event) => setForm({
											...form,
											price: event.target.value
										}),
										required: true
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldLabel, {
										htmlFor: "product-stock",
										children: "Απόθεμα (τεμάχια)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "product-stock",
										type: "number",
										min: "0",
										max: "999999",
										step: "1",
										value: form.stock,
										onChange: (event) => setForm({
											...form,
											stock: event.target.value
										}),
										required: true
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
										className: "mb-1.5 block text-sm font-medium",
										children: "Διαστάσεις (cm)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mb-3 text-xs text-muted-foreground",
										children: "Καταχωρίστε τις πραγματικές διαστάσεις του προϊόντος (επιτρέπονται και δεκαδικά, π.χ. 1.1). Για τη συσκευασία αποστολής προστίθεται αυτόματα +1 cm σε κάθε διάσταση."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-3 sm:grid-cols-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldLabel, {
												htmlFor: "product-height",
												children: "Ύψος"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "product-height",
												type: "number",
												min: "0.01",
												max: "500",
												step: "0.01",
												required: true,
												value: form.heightCm,
												onChange: (event) => setForm({
													...form,
													heightCm: event.target.value
												})
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldLabel, {
												htmlFor: "product-length",
												children: "Μήκος"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "product-length",
												type: "number",
												min: "0.01",
												max: "500",
												step: "0.01",
												required: true,
												value: form.lengthCm,
												onChange: (event) => setForm({
													...form,
													lengthCm: event.target.value
												})
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldLabel, {
												htmlFor: "product-width",
												children: "Πλάτος"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "product-width",
												type: "number",
												min: "0.01",
												max: "500",
												step: "0.01",
												required: true,
												value: form.widthCm,
												onChange: (event) => setForm({
													...form,
													widthCm: event.target.value
												})
											})] })
										]
									})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldLabel, {
									htmlFor: "product-weight",
									children: "Βάρος (g)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "product-weight",
									type: "number",
									min: "0",
									step: "0.01",
									placeholder: "π.χ. 350",
									value: form.weightGrams,
									onChange: (event) => setForm({
										...form,
										weightGrams: event.target.value
									})
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
									className: "space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
											className: "text-sm font-medium",
											children: "Χαρακτηριστικά κεραμικού"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "flex items-center gap-2 text-sm",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												id: "product-glazed",
												type: "checkbox",
												checked: form.glazed,
												onChange: (event) => setForm({
													...form,
													glazed: event.target.checked
												}),
												className: "size-4 accent-primary"
											}), "Υαλωμένο"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "flex items-center gap-2 text-sm",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												id: "product-home-use",
												type: "checkbox",
												checked: form.homeUse,
												onChange: (event) => setForm({
													...form,
													homeUse: event.target.checked
												}),
												className: "size-4 accent-primary"
											}), "Κατάλληλο για οικιακή χρήση"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "flex items-center gap-2 text-sm",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												id: "product-fired",
												type: "checkbox",
												checked: form.fired,
												onChange: (event) => setForm({
													...form,
													fired: event.target.checked
												}),
												className: "size-4 accent-primary"
											}), "Πυρίμαχο"]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldLabel, {
										htmlFor: "product-sku",
										children: "Μοναδικός κωδικός προϊόντος (SKU)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "product-sku",
										value: sku,
										readOnly: true,
										className: "font-mono"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-xs text-muted-foreground",
										children: "Δημιουργείται αυτόματα και είναι μοναδικός για κάθε προϊόν."
									})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center gap-2 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: form.isPublished,
										onChange: (event) => setForm({
											...form,
											isPublished: event.target.checked
										}),
										className: "size-4 accent-primary"
									}), "Δημοσίευση στον δημόσιο κατάλογο"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldLabel, {
									htmlFor: "product-care",
									children: "Οδηγίες φροντίδας"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									id: "product-care",
									value: form.care,
									placeholder: "Πλύνετε στο χέρι με χλιαρό νερό και ήπιο απορρυπαντικό.\nΑποφύγετε τις απότομες αλλαγές θερμοκρασίας.\nΜη χρησιμοποιείτε σύρμα ή σκληρά σφουγγάρια.\nΑπαγορεύεται η εισαγωγή των κεραμικών στον φούρνο μικροκυμάτων.\nΚάθε κομμάτι είναι χειροποίητο· μικρές διαφορές στο σχήμα και το χρώμα είναι φυσικές.",
									onChange: (event) => setForm({
										...form,
										care: event.target.value
									}),
									maxLength: 2e3,
									rows: 4
								})] }),
								error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									role: "alert",
									className: "rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive",
									children: error
								}),
								success && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									role: "status",
									className: "rounded-md border border-accent/40 bg-accent/10 p-3 text-sm",
									children: success
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "submit",
										disabled: isSubmitting,
										children: isSubmitting ? "Αποθήκευση..." : editingProductId ? "Αποθήκευση αλλαγών" : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), "Προσθήκη προϊόντος"] })
									}), editingProductId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										variant: "outline",
										onClick: resetForm,
										children: "Ακύρωση"
									})]
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-display text-2xl",
						children: [
							"Κατάλογος Supabase (",
							products.data.length,
							")"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: "Τα δημοσιευμένα προϊόντα εμφανίζονται στην αρχική σελίδα."
					}),
					(categoryGroups.length > 0 || uncategorizedProducts.length > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 max-w-sm border-b border-border pb-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							onValueChange: (targetId) => {
								document.getElementById(targetId)?.scrollIntoView({
									behavior: "smooth",
									block: "start"
								});
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								"aria-label": "Μετάβαση σε κατηγορία",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Μετάβαση σε κατηγορία" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [categoryGroups.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
								value: `category-${category.id}`,
								children: [
									category.name,
									" (",
									category.products.length,
									")"
								]
							}, category.id)), uncategorizedProducts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
								value: "category-uncategorized",
								children: [
									"Χωρίς κατηγορία (",
									uncategorizedProducts.length,
									")"
								]
							})] })]
						})
					}),
					categoryGroups.length || uncategorizedProducts.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 space-y-8",
						children: [categoryGroups.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							"aria-labelledby": `category-${category.id}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-3 flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									id: `category-${category.id}`,
									className: "font-display text-xl text-foreground",
									children: category.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-full bg-muted px-2.5 py-1 text-sm font-medium tabular-nums text-muted-foreground",
									children: category.products.length
								})]
							}), category.products.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "divide-y divide-border rounded-lg border border-border bg-card",
								children: category.products.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-4 p-4",
									children: [
										product.imageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: product.imageUrl,
											alt: product.title,
											className: "size-16 rounded-md object-cover"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "size-16 rounded-md bg-muted",
											"aria-hidden": "true"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "truncate font-medium",
													children: product.title
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "mt-1 text-sm text-muted-foreground",
													children: [
														formatPrice(product.price.amount, product.price.currencyCode),
														" ·",
														" ",
														product.isPublished ? "Δημοσιευμένο" : "Πρόχειρο",
														" · Απόθεμα:",
														" ",
														product.stock
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-muted-foreground",
													children: product.sku
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex shrink-0 gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												type: "button",
												variant: "ghost",
												size: "icon",
												onClick: () => editProduct(product),
												"aria-label": `Επεξεργασία ${product.title}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												type: "button",
												variant: "ghost",
												size: "icon",
												onClick: () => void removeProduct(product),
												"aria-label": `Διαγραφή ${product.title}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {})
											})]
										})
									]
								}, product.id))
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: "Δεν υπάρχουν προϊόντα."
							})]
						}, category.id)), uncategorizedProducts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							"aria-labelledby": "category-uncategorized",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-3 flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									id: "category-uncategorized",
									className: "font-display text-xl text-foreground",
									children: "Χωρίς κατηγορία"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-full bg-muted px-2.5 py-1 text-sm font-medium tabular-nums text-muted-foreground",
									children: uncategorizedProducts.length
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "divide-y divide-border rounded-lg border border-border bg-card",
								children: uncategorizedProducts.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-4 p-4",
									children: [
										product.imageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: product.imageUrl,
											alt: product.title,
											className: "size-16 rounded-md object-cover"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "size-16 rounded-md bg-muted",
											"aria-hidden": "true"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "truncate font-medium",
													children: product.title
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "mt-1 text-sm text-muted-foreground",
													children: [
														formatPrice(product.price.amount, product.price.currencyCode),
														" ·",
														" ",
														product.isPublished ? "Δημοσιευμένο" : "Πρόχειρο",
														" · Απόθεμα:",
														" ",
														product.stock
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-muted-foreground",
													children: product.sku
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex shrink-0 gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												type: "button",
												variant: "ghost",
												size: "icon",
												onClick: () => editProduct(product),
												"aria-label": `Επεξεργασία ${product.title}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												type: "button",
												variant: "ghost",
												size: "icon",
												onClick: () => void removeProduct(product),
												"aria-label": `Διαγραφή ${product.title}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {})
											})]
										})
									]
								}, product.id))
							})]
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-sm text-muted-foreground",
						children: "Δεν υπάρχουν προϊόντα ακόμη."
					})
				] })]
			})
		]
	});
}
var Route = createLazyFileRoute("/ProductsPM/products")({ component: ProductManagementPage });
function ProductManagementPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductManagementForm, {});
}
//#endregion
export { Route };
