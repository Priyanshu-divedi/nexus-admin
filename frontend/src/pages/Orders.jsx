import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Search,
  ShoppingBag,
  Clock,
  Truck,
  IndianRupee,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  ChevronsUpDown,
  Download,
} from "lucide-react";
import {
  Page,
  PageHeader,
  GhostButton,
  PrimaryButton,
  Card,
  Badge,
  Avatar,
  Segmented,
  StatStrip,
  Modal,
  EmptyState,
  TableSkeleton,
  ErrorState,
  inputClass,
  useToast,
} from "./ui";
import useList from "../hooks/useList";
import { api } from "../services/api";
import { orderTotal, orderStatuses, statusTone, formatDate } from "../data/orders";

const PAGE_SIZE = 6;
const inr = (n) => `₹${n.toLocaleString("en-IN")}`;
const filters = ["All", ...orderStatuses];

const downloadCSV = (rows, filename) => {
  const headers = ["Order", "Customer", "Email", "Date", "Items", "Payment", "Status", "Total"];
  const lines = rows.map((o) => [
    o.id,
    o.customer,
    o.email,
    o.date,
    o.items.reduce((s, i) => s + i.qty, 0),
    o.payment,
    o.status,
    orderTotal(o),
  ]);
  const csv = [headers, ...lines]
    .map((row) => row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};

const Orders = () => {
  const { items: orders, setItems: setOrders, loading, error, reload } = useList("/api/orders", "orders");
  const [searchParams] = useSearchParams();
  const urlQuery = searchParams.get("q") ?? "";
  const [search, setSearch] = useState(urlQuery);
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortKey, setSortKey] = useState("date");
  const [sortDir, setSortDir] = useState("desc");
  const [page, setPage] = useState(1);

  // The navbar search opens a page with ?q=..., so fill the page search box with it.
  useEffect(() => {
    setSearch(urlQuery);
    setPage(1);
  }, [urlQuery]);
  const [selectedId, setSelectedId] = useState(null);
  const [toast, showToast] = useToast();

  const selected = orders.find((o) => o.id === selectedId) ?? null;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = orders.filter(
      (o) =>
        (statusFilter === "All" || o.status === statusFilter) &&
        (!q || o.id.toLowerCase().includes(q) || o.customer.toLowerCase().includes(q))
    );
    const dir = sortDir === "asc" ? 1 : -1;
    return [...list].sort((a, b) =>
      sortKey === "total" ? (orderTotal(a) - orderTotal(b)) * dir : a.date.localeCompare(b.date) * dir
    );
  }, [orders, search, statusFilter, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * PAGE_SIZE;
  const pageRows = filtered.slice(start, start + PAGE_SIZE);

  const stats = [
    { label: "Orders", value: orders.length, icon: ShoppingBag, tone: "indigo" },
    { label: "Pending", value: orders.filter((o) => o.status === "Pending").length, icon: Clock, tone: "amber" },
    { label: "Shipped", value: orders.filter((o) => o.status === "Shipped").length, icon: Truck, tone: "sky" },
    {
      label: "Revenue from delivered",
      value: inr(orders.filter((o) => o.status === "Delivered").reduce((s, o) => s + orderTotal(o), 0)),
      icon: IndianRupee,
      tone: "emerald",
    },
  ];

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("desc");
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const { order } = await api.put(`/api/orders/${encodeURIComponent(id)}`, { status });
      setOrders((prev) => prev.map((o) => (o.id === id ? order : o)));
      showToast(`${id} marked as ${status}`);
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  const SortHeader = ({ label, k, align = "left" }) => {
    const active = sortKey === k;
    const Icon = !active ? ChevronsUpDown : sortDir === "asc" ? ChevronUp : ChevronDown;
    return (
      <th
        className={`px-5 py-3 font-semibold ${align === "right" ? "text-right" : ""}`}
        aria-sort={active ? (sortDir === "asc" ? "ascending" : "descending") : "none"}
      >
        <button
          onClick={() => toggleSort(k)}
          className={`inline-flex items-center gap-1 ${active ? "text-accent" : "hover:text-ink"}`}
        >
          {label}
          <Icon size={14} />
        </button>
      </th>
    );
  };

  const itemCount = (o) => o.items.reduce((s, i) => s + i.qty, 0);

  if (loading || error) {
    return (
      <Page>
        <PageHeader title="Orders" subtitle={loading ? "Loading your orders..." : "Something went wrong."} />
        <Card className="overflow-hidden">
          {loading ? <TableSkeleton /> : <ErrorState message={error} onRetry={reload} />}
        </Card>
        {toast}
      </Page>
    );
  }

  return (
    <Page>
      <PageHeader
        title="Orders"
        subtitle={`${orders.length} orders in total`}
        action={
          <GhostButton
            onClick={() => {
              downloadCSV(filtered, "nexus-orders.csv");
              showToast(`${filtered.length} orders exported`);
            }}
          >
            <Download size={16} /> Export CSV
          </GhostButton>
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
              placeholder="Search by order or customer"
              className={inputClass}
            />
          </div>
          <Segmented
            label="Filter by status"
            options={filters}
            value={statusFilter}
            onChange={(v) => {
              setStatusFilter(v);
              setPage(1);
            }}
          />
        </div>

        {/* Desktop / tablet */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-canvas/60 text-xs text-mute">
              <tr>
                <th className="px-5 py-3 font-semibold">Order</th>
                <th className="px-5 py-3 font-semibold">Customer</th>
                <SortHeader label="Date" k="date" />
                <th className="px-5 py-3 font-semibold">Status</th>
                <SortHeader label="Total" k="total" align="right" />
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {pageRows.map((o) => (
                <tr
                  key={o.id}
                  onClick={() => setSelectedId(o.id)}
                  className="cursor-pointer hover:bg-accent/5"
                >
                  <td className="px-5 py-3.5">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedId(o.id);
                      }}
                      className="font-semibold tabular-nums text-accent hover:underline"
                    >
                      {o.id}
                    </button>
                    <p className="text-xs text-mute">{itemCount(o)} {itemCount(o) === 1 ? "item" : "items"}</p>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <Avatar name={o.customer} />
                      <div>
                        <p className="font-semibold text-ink">{o.customer}</p>
                        <p className="text-mute">{o.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-mute">{formatDate(o.date)}</td>
                  <td className="px-5 py-3.5">
                    <Badge tone={statusTone[o.status]} dot>{o.status}</Badge>
                  </td>
                  <td className="px-5 py-3.5 text-right font-semibold tabular-nums">{inr(orderTotal(o))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile */}
        <ul className="divide-y divide-line md:hidden">
          {pageRows.map((o) => (
            <li key={o.id}>
              <button
                onClick={() => setSelectedId(o.id)}
                className="flex w-full items-center gap-3 px-4 py-3.5 text-left hover:bg-accent/5"
              >
                <Avatar name={o.customer} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-ink">{o.customer}</p>
                  <p className="text-xs text-mute">{o.id}, {formatDate(o.date)}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <p className="text-sm font-semibold tabular-nums">{inr(orderTotal(o))}</p>
                  <Badge tone={statusTone[o.status]} dot>{o.status}</Badge>
                </div>
              </button>
            </li>
          ))}
        </ul>

        {filtered.length === 0 && (
          <EmptyState icon={ShoppingBag} title="No orders found" text="Try a different order number, name or status." />
        )}

        {filtered.length > 0 && (
          <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-3 sm:px-5">
            <p className="text-xs text-mute">
              Showing {start + 1} to {Math.min(start + PAGE_SIZE, filtered.length)} of {filtered.length}
            </p>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setPage(currentPage - 1)}
                disabled={currentPage === 1}
                aria-label="Previous page"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-mute transition hover:border-accent/40 hover:text-accent disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-line disabled:hover:text-mute"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="min-w-[72px] text-center text-xs font-medium text-ink">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() => setPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                aria-label="Next page"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-mute transition hover:border-accent/40 hover:text-accent disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-line disabled:hover:text-mute"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </Card>

      {/* Order details */}
      <Modal
        open={!!selected}
        onClose={() => setSelectedId(null)}
        title={selected ? `Order ${selected.id}` : ""}
        description={selected ? `Placed on ${formatDate(selected.date)}` : ""}
      >
        {selected && (
          <div className="space-y-5">
            <div className="flex items-center gap-3 rounded-xl bg-canvas p-3">
              <Avatar name={selected.customer} size="h-10 w-10" text="text-sm" />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-ink">{selected.customer}</p>
                <p className="truncate text-sm text-mute">{selected.email}</p>
              </div>
            </div>

            <ul className="divide-y divide-line rounded-xl border border-line">
              {selected.items.map((item) => (
                <li key={item.name} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                  <div className="min-w-0">
                    <p className="truncate font-medium text-ink">{item.name}</p>
                    <p className="text-mute">{item.qty} × {inr(item.price)}</p>
                  </div>
                  <p className="font-semibold tabular-nums">{inr(item.qty * item.price)}</p>
                </li>
              ))}
              <li className="flex items-center justify-between bg-canvas/60 px-4 py-3 text-sm">
                <span className="font-semibold text-ink">Total</span>
                <span className="text-base font-bold tabular-nums text-ink">{inr(orderTotal(selected))}</span>
              </li>
            </ul>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="mb-1.5 text-sm font-medium text-ink">Payment</p>
                <p className="flex h-10 items-center rounded-lg border border-line bg-canvas px-3 text-sm text-mute">
                  {selected.payment}
                </p>
              </div>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-ink">Status</span>
                <select
                  value={selected.status}
                  onChange={(e) => updateStatus(selected.id, e.target.value)}
                  className={`${inputClass} pl-3!`}
                >
                  {orderStatuses.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="flex justify-end">
              <PrimaryButton onClick={() => setSelectedId(null)}>Done</PrimaryButton>
            </div>
          </div>
        )}
      </Modal>

      {toast}
    </Page>
  );
};

export default Orders;
