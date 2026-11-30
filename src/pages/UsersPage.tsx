
import { useEffect, useMemo, useState } from "react";
import { Download, Plus, MoreHorizontal } from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { SearchInput } from "../components/ui/SearchInput";
// import { StatusBadge } from "../components/ui/StatusBadge";
import api from "../api/BaseUlr";

interface User {
  id: number;
  name: string | null;
  email: string | null;
  phone: string | null;
  date_of_birth: string | null;
  role?: string | null;
  status?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
}

export function UsersPage() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    getUser();
  }, []);

  const getUser = async () => {
    try {
      setLoading(true);

      const response = await api.get("/admin/users");

      console.log("user response", response.data.data);

      setUsers(response.data.data.data || []);
      setTotal(response.data.data.total || 0);
    } catch (error) {
      console.log("User fetch error:", error);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  const filtered = useMemo(() => {
    return users.filter((user) => {
      const searchText = search.toLowerCase();

      const matchSearch =
        (user.name || "").toLowerCase().includes(searchText) ||
        (user.email || "").toLowerCase().includes(searchText) ||
        (user.phone || "").toLowerCase().includes(searchText);

      const matchRole =
        roleFilter === "all" ||
        (user.role || "").toLowerCase() === roleFilter;

      return matchSearch && matchRole;
    });
  }, [users, search, roleFilter]);

  const formatDate = (date?: string | null) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div>
      <PageHeader
        title="User management"
        description="Admins, support staff, and platform accounts"
        actions={
          <>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-lg border border-border-default px-3 py-2 text-sm text-zinc-300 hover:bg-surface-800"
            >
              <Download className="h-4 w-4" />
              Export
            </button>

            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-3 py-2 text-sm font-medium text-black hover:bg-accent-hover"
            >
              <Plus className="h-4 w-4" />
              Add user
            </button>
          </>
        }
      />

      {/* Total Users */}
      <div className="mb-4">
        <p className="text-sm text-zinc-500">
          Total Users: <span className="font-semibold text-white">{total}</span>
        </p>
      </div>

      {/* Search and Filter */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <SearchInput
          value={search}
          onChange={setSearch}
          className="sm:max-w-xs"
        />

        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="rounded-lg border border-border-subtle bg-surface-800 px-3 py-2 text-sm text-zinc-200 focus:border-accent/50 focus:outline-none"
        >
          <option value="all">All roles</option>
          <option value="admin">Admin</option>
          <option value="support">Support</option>
          <option value="driver">Driver</option>
          <option value="passenger">Passenger</option>
        </select>
      </div>

      {/* Users Table */}
      <div className="overflow-hidden rounded-xl border border-border-subtle bg-surface-850">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-[12px]">
            <thead>
              <tr className="border-b border-border-subtle bg-surface-800/50 text-xs text-zinc-500">
                <th className="px-5 py-3 font-medium">User ID</th>
                <th className="px-5 py-3 font-medium">User</th>
                <th className="px-5 py-3 font-medium">Contact</th>
                <th className="px-5 py-3 font-medium">Date of Birth</th>
                <th className="px-5 py-3 font-medium">Role</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Created At</th>
                <th className="px-5 py-3 font-medium text-right">Action</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={8} className="px-5 py-10 text-center text-zinc-400">
                    Loading users...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-5 py-10 text-center text-zinc-400">
                    No users found.
                  </td>
                </tr>
              ) : (
                filtered.map((user) => (
                  <tr
                    key={user.id}
                    className="border-b border-border-subtle/50 hover:bg-surface-800/30"
                  >
                    <td className="px-5 py-4 text-zinc-400">
                      #{user.id}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-700 text-xs font-medium text-zinc-300">
                          {(user.name || "U")
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .slice(0, 2)
                            .toUpperCase()}
                        </div>

                        <span className="font-medium text-white">
                          {user.name || "-"}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-zinc-300">
                        {user.email || "-"}
                      </p>
                      <p className="text-zinc-500">
                        {user.phone || "-"}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-zinc-400">
                      {formatDate(user.date_of_birth)}
                    </td>

                    <td className="px-5 py-4 capitalize text-zinc-400">
                      {user.role || "-"}
                    </td>

                    <td className="px-5 py-4">
                      {/* {user.status ? (
                        // <StatusBadge status={user.status} />
                      ) : (
                        <span className="text-zinc-500">-</span>
                      )} */}
                    </td>

                    <td className="px-5 py-4 text-zinc-500">
                      {formatDate(user.created_at)}
                    </td>

                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => console.log("User ID:", user.id)}
                        className="rounded p-1 text-zinc-500 hover:bg-surface-700 hover:text-zinc-300"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
