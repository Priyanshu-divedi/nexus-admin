import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Search,
  Plus,
  Trash2,
  Pencil,
  Mail,
  Lock,
  UserRound,
  UserCheck,
  UserX,
  AlertCircle,
  Users as UsersIcon,
} from "lucide-react";
import {
  Page,
  PageHeader,
  PrimaryButton,
  GhostButton,
  Card,
  Badge,
  Avatar,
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
const roleTone = { Admin: "violet", Editor: "blue", User: "slate" };
const emptyForm = { name: "", email: "", role: "User", password: "" };
const roles = ["All", "Admin", "Editor", "User"];

const Users = () => {
  const { items: users, setItems: setUsers, loading, error, reload } = useList("/api/users", "users");
  const [searchParams] = useSearchParams();
  const urlQuery = searchParams.get("q") ?? "";
  const [search, setSearch] = useState(urlQuery);
  const [roleFilter, setRoleFilter] = useState("All");
  const [sortKey, setSortKey] = useState(null);
  const [sortDir, setSortDir] = useState("asc");
  const [page, setPage] = useState(1);

  // The navbar search opens a page with ?q=..., so fill the page search box with it.
  useEffect(() => {
    setSearch(urlQuery);
    setPage(1);
  }, [urlQuery]);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null); // null = adding a new user
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);
  const [toast, showToast] = useToast();

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = users.filter(
      (u) =>
        (roleFilter === "All" || u.role === roleFilter) &&
        (!q || `${u.name} ${u.email}`.toLowerCase().includes(q))
    );
    if (!sortKey) return list;
    const dir = sortDir === "asc" ? 1 : -1;
    return [...list].sort((a, b) => a[sortKey].localeCompare(b[sortKey]) * dir);
  }, [users, search, roleFilter, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageRows = filteredUsers.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const activeCount = users.filter((u) => u.status === "Active").length;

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

  const openEdit = (user) => {
    setEditingId(user.id);
    setForm({ name: user.name, email: user.email, role: user.role, password: "" });
    setFormError("");
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setFormError("");
    setSaving(true);

    const payload = { name: form.name.trim(), email: form.email.trim(), role: form.role };
    if (form.password) payload.password = form.password;

    try {
      if (editingId) {
        const { user } = await api.put(`/api/users/${editingId}`, payload);
        setUsers((prev) => prev.map((u) => (u.id === editingId ? user : u)));
        showToast(`${user.name} updated`);
      } else {
        const { user } = await api.post("/api/users", payload);
        setUsers((prev) => [user, ...prev]);
        setPage(1);
        showToast(`${user.name} added`);
      }
      setModalOpen(false);
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    const target = userToDelete;
    setUserToDelete(null);
    try {
      await api.del(`/api/users/${target.id}`);
      setUsers((prev) => prev.filter((u) => u.id !== target.id));
      showToast(`${target.name} deleted`);
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  const toggleStatus = async (user) => {
    const status = user.status === "Active" ? "Inactive" : "Active";
    try {
      const { user: updated } = await api.put(`/api/users/${user.id}`, { status });
      setUsers((prev) => prev.map((u) => (u.id === user.id ? updated : u)));
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  const statusBadge = (user) => (
    <button onClick={() => toggleStatus(user)} title="Click to change status" className="rounded-md">
      <Badge tone={user.status === "Active" ? "green" : "red"} dot>
        {user.status}
      </Badge>
    </button>
  );

  const actions = (user) => (
    <div className="flex items-center justify-end gap-0.5">
      <button
        onClick={() => openEdit(user)}
        className="rounded-md p-2 text-faint transition hover:bg-accent/10 hover:text-accent"
        aria-label={`Edit ${user.name}`}
      >
        <Pencil size={16} />
      </button>
      <button
        onClick={() => setUserToDelete(user)}
        className="rounded-md p-2 text-faint transition hover:bg-rose-50 hover:text-rose-600"
        aria-label={`Delete ${user.name}`}
      >
        <Trash2 size={16} />
      </button>
    </div>
  );

  const sortProps = { sortKey, sortDir, onSort: toggleSort };

  if (loading || error) {
    return (
      <Page>
        <PageHeader title="Users" subtitle={loading ? "Loading your users..." : "Something went wrong."} />
        <Card className="overflow-hidden">
          {loading ? <TableSkeleton /> : <ErrorState message={error} onRetry={reload} />}
        </Card>
      </Page>
    );
  }

  return (
    <Page>
      <PageHeader
        title="Users"
        subtitle={`${users.length} users, ${activeCount} active`}
        action={
          <PrimaryButton onClick={openAdd}>
            <Plus size={16} /> Add user
          </PrimaryButton>
        }
      />

      <StatStrip
        cols={3}
        items={[
          { label: "Total users", value: users.length, icon: UsersIcon, tone: "indigo" },
          { label: "Active", value: activeCount, icon: UserCheck, tone: "emerald" },
          { label: "Inactive", value: users.length - activeCount, icon: UserX, tone: "rose" },
        ]}
      />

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
              placeholder="Search by name or email"
              className={inputClass}
            />
          </div>
          <Segmented
            label="Filter by role"
            options={roles}
            value={roleFilter}
            onChange={(v) => {
              setRoleFilter(v);
              setPage(1);
            }}
          />
        </div>

        {/* Desktop / tablet */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[620px] text-left text-sm">
            <thead className="bg-canvas/60 text-xs text-mute">
              <tr>
                <SortHeader label="User" k="name" {...sortProps} />
                <SortHeader label="Role" k="role" {...sortProps} />
                <SortHeader label="Status" k="status" {...sortProps} />
                <th className="px-5 py-3 text-right font-semibold">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {pageRows.map((user) => (
                <tr key={user.id} className="hover:bg-accent/5">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <Avatar name={user.name} />
                      <div>
                        <p className="font-semibold text-ink">{user.name}</p>
                        <p className="text-mute">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <Badge tone={roleTone[user.role]}>{user.role}</Badge>
                  </td>
                  <td className="px-5 py-3.5">{statusBadge(user)}</td>
                  <td className="px-5 py-3.5">{actions(user)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile */}
        <ul className="divide-y divide-line md:hidden">
          {pageRows.map((user) => (
            <li key={user.id} className="flex items-start gap-3 p-4">
              <Avatar name={user.name} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-ink">{user.name}</p>
                <p className="truncate text-sm text-mute">{user.email}</p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <Badge tone={roleTone[user.role]}>{user.role}</Badge>
                  {statusBadge(user)}
                </div>
              </div>
              {actions(user)}
            </li>
          ))}
        </ul>

        {filteredUsers.length === 0 && (
          <EmptyState icon={UsersIcon} title="No users found" text="Try a different name, email or role." />
        )}

        <Pagination
          page={currentPage}
          totalPages={totalPages}
          total={filteredUsers.length}
          pageSize={PAGE_SIZE}
          onChange={setPage}
        />
      </Card>

      {/* Add / edit user */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? "Edit user" : "Add user"}
        description={editingId ? "Change the details, then save." : "New users are active right away."}
      >
        <form onSubmit={handleSave} className="space-y-4">
          {formError && (
            <div role="alert" className="flex items-start gap-2.5 rounded-lg bg-rose-50 px-3.5 py-3 text-sm text-rose-700">
              <AlertCircle size={17} className="mt-0.5 shrink-0" />
              {formError}
            </div>
          )}
          <Field label="Full name" icon={UserRound}>
            <input
              required
              autoFocus
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Anjali Mehta"
              className={inputClass}
            />
          </Field>
          <Field label="Email" icon={Mail}>
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => {
                setForm({ ...form, email: e.target.value });
                setFormError("");
              }}
              placeholder="anjali@example.com"
              className={inputClass}
            />
          </Field>
          <Field
            label={editingId ? "New password" : "Password"}
            icon={Lock}
            hint={editingId ? "Leave blank to keep the current password." : "Use at least 8 characters."}
          >
            <input
              type="password"
              autoComplete="new-password"
              required={!editingId}
              minLength={8}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder={editingId ? "Leave blank to keep it" : "At least 8 characters"}
              className={inputClass}
            />
          </Field>
          <Field label="Role">
            <select
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              className={`${inputClass} pl-3!`}
            >
              <option>User</option>
              <option>Editor</option>
              <option>Admin</option>
            </select>
          </Field>
          <div className="flex justify-end gap-2 pt-2">
            <GhostButton type="button" onClick={() => setModalOpen(false)}>
              Cancel
            </GhostButton>
            <PrimaryButton type="submit" disabled={saving}>
              {saving ? "Saving..." : editingId ? "Save changes" : "Add user"}
            </PrimaryButton>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!userToDelete}
        onClose={() => setUserToDelete(null)}
        onConfirm={confirmDelete}
        title="Delete this user?"
        description={`${userToDelete?.name} will lose access immediately. This can't be undone.`}
      />

      {toast}
    </Page>
  );
};

export default Users;
