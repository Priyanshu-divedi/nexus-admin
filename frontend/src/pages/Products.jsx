import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Plus,
  Trash2,
  Pencil,
  Package,
  PackageCheck,
  AlertTriangle,
  PackageX,
  Search,
  AlertCircle,
} from "lucide-react";
import {
  Page,
  PageHeader,
  PrimaryButton,
  GhostButton,
  Card,
  Badge,
  Segmented,
  StatStrip,
  Modal,
  ConfirmDialog,
  Field,
  EmptyState,
  SortHeader,
  Pagination,
  TableSkeleton,
  ErrorState,
  inputClass,
  useToast,
} from "./ui";
import useList from "../hooks/useList";
import { api } from "../services/api";

const PAGE_SIZE = 5;
const categories = ["Electronics", "Accessories", "Office", "General"];
const LOW_STOCK = 15;
const emptyForm = { name: "", category: "Electronics", price: "", stock: "10" };

const stockInfo = (stock) => {
  if (stock === 0) return { tone: "red", label: "Out of stock" };
  if (stock <= LOW_STOCK) return { tone: "amber", label: `Low, ${stock} left` };
  return { tone: "green", label: `${stock} in stock` };
};

const Products = () => {
  const { items: products, setItems: setProducts, loading, error, reload } = useList("/api/products", "products");
  const [searchParams] = useSearchParams();
  const urlQuery = searchParams.get("q") ?? "";
  const [search, setSearch] = useState(urlQuery);
  const [category, setCategory] = useState("All");
  const [sortKey, setSortKey] = useState(null);
  const [sortDir, setSortDir] = useState("asc");
  const [page, setPage] = useState(1);

  // The navbar search opens a page with ?q=..., so fill the page search box with it.
  useEffect(() => {
    setSearch(urlQuery);
    setPage(1);
  }, [urlQuery]);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null); // null = adding a new product
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const [toast, showToast] = useToast();

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = products.filter(
      (p) => (!q || p.name.toLowerCase().includes(q)) && (category === "All" || p.category === category)
    );
    if (!sortKey) return list;
    const dir = sortDir === "asc" ? 1 : -1;
    return [...list].sort((a, b) =>
      typeof a[sortKey] === "number" ? (a[sortKey] - b[sortKey]) * dir : a[sortKey].localeCompare(b[sortKey]) * dir
    );
  }, [products, search, category, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageRows = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const stats = [
    { label: "Products", value: products.length, icon: Package, tone: "indigo" },
    { label: "In stock", value: products.filter((p) => p.stock > LOW_STOCK).length, icon: PackageCheck, tone: "emerald" },
    { label: "Low stock", value: products.filter((p) => p.stock > 0 && p.stock <= LOW_STOCK).length, icon: AlertTriangle, tone: "amber" },
    { label: "Out of stock", value: products.filter((p) => p.stock === 0).length, icon: PackageX, tone: "rose" },
  ];

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const openAdd = () => {
    setEditingId(null);
    setForm(emptyForm);
    setFormError("");
    setModalOpen(true);
  };

  const openEdit = (p) => {
    setEditingId(p.id);
    setForm({ name: p.name, category: p.category, price: String(p.price), stock: String(p.stock) });
    setFormError("");
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setFormError("");
    setSaving(true);

    const payload = {
      name: form.name.trim(),
      category: form.category,
      price: Number(form.price),
      stock: Number(form.stock),
    };

    try {
      if (editingId) {
        const { product } = await api.put(`/api/products/${editingId}`, payload);
        setProducts((prev) => prev.map((p) => (p.id === editingId ? product : p)));
        showToast(`${product.name} updated`);
      } else {
        const { product } = await api.post("/api/products", payload);
        setProducts((prev) => [product, ...prev]);
        setPage(1);
        showToast(`${product.name} added`);
      }
      setModalOpen(false);
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    const target = toDelete;
    setToDelete(null);
    try {
      await api.del(`/api/products/${target.id}`);
      setProducts((prev) => prev.filter((p) => p.id !== target.id));
      showToast(`${target.name} deleted`);
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  const actions = (p) => (
    <div className="flex items-center justify-end gap-0.5">
      <button
        onClick={() => openEdit(p)}
        className="rounded-md p-2 text-faint transition hover:bg-accent/10 hover:text-accent"
        aria-label={`Edit ${p.name}`}
      >
        <Pencil size={16} />
      </button>
      <button
        onClick={() => setToDelete(p)}
        className="rounded-md p-2 text-faint transition hover:bg-rose-50 hover:text-rose-600"
        aria-label={`Delete ${p.name}`}
      >
        <Trash2 size={16} />
      </button>
    </div>
  );

  const sortProps = { sortKey, sortDir, onSort: toggleSort };

  if (loading || error) {
    return (
      <Page>
        <PageHeader title="Products" subtitle={loading ? "Loading your products..." : "Something went wrong."} />
        <Card className="overflow-hidden">
          {loading ? <TableSkeleton /> : <ErrorState message={error} onRetry={reload} />}
        </Card>
      </Page>
    );
  }

  return (
    <Page>
      <PageHeader
        title="Products"
        subtitle="Manage your products and inventory."
        action={
          <PrimaryButton onClick={openAdd}>
            <Plus size={16} /> Add product
          </PrimaryButton>
        }
      />

      <StatStrip items={stats} cols={4} />

      <Card className="overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-line p-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-faint" size={16} />
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search products"
              className={inputClass}
            />
          </div>
          <Segmented
            label="Filter by category"
            options={["All", ...categories]}
            value={category}
            onChange={(v) => {
              setCategory(v);
              setPage(1);
            }}
          />
        </div>

        {/* Desktop / tablet */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-canvas/60 text-xs text-mute">
              <tr>
                <SortHeader label="Product" k="name" {...sortProps} />
                <SortHeader label="Category" k="category" {...sortProps} />
                <SortHeader label="Price" k="price" align="right" {...sortProps} />
                <SortHeader label="Stock" k="stock" {...sortProps} />
                <th className="px-5 py-3 text-right font-semibold">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {pageRows.map((p) => {
                const s = stockInfo(p.stock);
                return (
                  <tr key={p.id} className="hover:bg-accent/5">
                    <td className="px-5 py-3.5 font-semibold text-ink">{p.name}</td>
                    <td className="px-5 py-3.5">
                      <Badge>{p.category}</Badge>
                    </td>
                    <td className="px-5 py-3.5 text-right tabular-nums">₹{p.price.toLocaleString("en-IN")}</td>
                    <td className="px-5 py-3.5">
                      <Badge tone={s.tone} dot>{s.label}</Badge>
                    </td>
                    <td className="px-5 py-3.5">{actions(p)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile */}
        <ul className="divide-y divide-line md:hidden">
          {pageRows.map((p) => {
            const s = stockInfo(p.stock);
            return (
              <li key={p.id} className="flex items-start gap-3 p-4">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-ink">{p.name}</p>
                  <p className="text-sm tabular-nums text-mute">₹{p.price.toLocaleString("en-IN")}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <Badge>{p.category}</Badge>
                    <Badge tone={s.tone} dot>{s.label}</Badge>
                  </div>
                </div>
                {actions(p)}
              </li>
            );
          })}
        </ul>

        {filtered.length === 0 && (
          <EmptyState icon={Package} title="No products found" text="Try a different name or category." />
        )}

        <Pagination
          page={currentPage}
          totalPages={totalPages}
          total={filtered.length}
          pageSize={PAGE_SIZE}
          onChange={setPage}
        />
      </Card>

      {/* Add / edit product */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? "Edit product" : "Add product"}
        description={editingId ? "Change the details, then save." : "It appears in your inventory right away."}
      >
        <form onSubmit={handleSave} className="space-y-4">
          {formError && (
            <div role="alert" className="flex items-start gap-2.5 rounded-lg bg-rose-50 px-3.5 py-3 text-sm text-rose-700">
              <AlertCircle size={17} className="mt-0.5 shrink-0" />
              {formError}
            </div>
          )}
          <Field label="Product name" icon={Package}>
            <input
              required
              autoFocus
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Mechanical Keyboard"
              className={inputClass}
            />
          </Field>
          <Field label="Category">
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className={`${inputClass} pl-3!`}
            >
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Price (₹)">
              <input
                required
                type="number"
                min="1"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                placeholder="999"
                className={`${inputClass} pl-3!`}
              />
            </Field>
            <Field label="Stock">
              <input
                required
                type="number"
                min="0"
                step="1"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
                className={`${inputClass} pl-3!`}
              />
            </Field>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <GhostButton type="button" onClick={() => setModalOpen(false)}>
              Cancel
            </GhostButton>
            <PrimaryButton type="submit" disabled={saving}>
              {saving ? "Saving..." : editingId ? "Save changes" : "Add product"}
            </PrimaryButton>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!toDelete}
        onClose={() => setToDelete(null)}
        onConfirm={confirmDelete}
        title="Delete this product?"
        description={`${toDelete?.name} will be removed from your inventory.`}
      />

      {toast}
    </Page>
  );
};

export default Products;
