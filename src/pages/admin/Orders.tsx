
import { useMemo, useState } from "react";
import {
  Search,
  RefreshCw,
  ShoppingBag,
  Clock3,
  Truck,
  CheckCircle2,
  Trash2,
  AlertCircle,
} from "lucide-react";

import {
  useGetOrdersQuery,
  useUpdateOrderMutation,
  useDeleteOrderMutation,
} from "../../services/api/orderApi";

import type { Order, OrderStatus } from "../../services/api/orderApi";

const statuses: OrderStatus[] = [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
];

const statusStyles: Record<OrderStatus, string> = {
  pending:
    "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
  confirmed:
    "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400",
  processing:
    "bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-400",
  shipped:
    "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400",
  delivered:
    "bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-400",
  cancelled:
    "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400",
};

const inputClass =
  "rounded-lg border border-[#EAE7E3] bg-white px-3 py-2.5 text-sm text-[#202020] outline-none focus:border-[#A66D70] dark:border-[#383838] dark:bg-[#202020] dark:text-white dark:[color-scheme:dark]";

function formatAmount(amount: number | string) {
  return `Rs. ${Number(amount).toLocaleString("en-PK")}`;
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-PK", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function StatCard({
  title,
  value,
  icon: Icon,
}: {
  title: string;
  value: number;
  icon: typeof ShoppingBag;
}) {
  return (
    <div className="rounded-xl border border-[#EAE7E3] bg-white p-5 dark:border-[#383838] dark:bg-[#171717]">
      <div className="flex items-center justify-between">
        <p className="text-sm text-[#77716D] dark:text-[#A3A3A3]">
          {title}
        </p>
        <Icon size={20} className="text-[#A66D70]" />
      </div>
      <h3 className="mt-3 text-2xl font-semibold text-[#202020] dark:text-white">
        {value.toLocaleString()}
      </h3>
    </div>
  );
}

function Orders() {
  const { data, isLoading, isError, refetch } = useGetOrdersQuery();

  const [updateOrder, { isLoading: isUpdating }] =
    useUpdateOrderMutation();

  const [deleteOrder, { isLoading: isDeleting }] =
    useDeleteOrderMutation();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [actionError, setActionError] = useState("");

  const orders = data?.data ?? [];

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        String(order.orderNumber ?? "")
          .toLowerCase()
          .includes(searchValue) ||
        String(order.id).includes(searchValue) ||
        String(order.userId).includes(searchValue);

      const matchesFilter =
        filter === "all" || order.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [orders, search, filter]);

  const totalOrders = orders.length;

  const pendingOrders = orders.filter(
    (order) => order.status === "pending",
  ).length;

  const shippedOrders = orders.filter(
    (order) => order.status === "shipped",
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "delivered",
  ).length;

  const handleStatusChange = async (
    order: Order,
    status: OrderStatus,
  ) => {
    setActionError("");

    try {
      await updateOrder({
        id: order.id,
        body: { status },
      }).unwrap();
    } catch {
      setActionError(`Could not update order #${order.id}.`);
    }
  };

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete order #${id}?`,
    );

    if (!confirmed) return;

    setActionError("");

    try {
      await deleteOrder(id).unwrap();
    } catch {
      setActionError(`Could not delete order #${id}.`);
    }
  };

  if (isLoading) {
    return (
      <div className="p-6 text-sm text-[#77716D] dark:text-[#A3A3A3]">
        Loading orders...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="m-6 rounded-xl border border-red-200 bg-red-50 p-5 dark:border-red-900 dark:bg-red-950/30">
        <p className="text-sm text-red-700 dark:text-red-400">
          Failed to load orders from the server.
        </p>
        <button
          onClick={() => refetch()}
          className="mt-3 text-sm font-medium text-red-700 underline dark:text-red-400"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[#202020] dark:text-white">
            Orders
          </h1>
          <p className="mt-1 text-sm text-[#77716D] dark:text-[#A3A3A3]">
            Manage and track customer orders.
          </p>
        </div>

        <button
          onClick={() => refetch()}
          className="flex items-center gap-2 rounded-lg border border-[#EAE7E3] bg-white px-4 py-2.5 text-sm font-medium text-[#202020] hover:bg-[#F7F6F4] dark:border-[#383838] dark:bg-[#202020] dark:text-white dark:hover:bg-[#292929]"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Orders" value={totalOrders} icon={ShoppingBag} />
        <StatCard title="Pending Orders" value={pendingOrders} icon={Clock3} />
        <StatCard title="Shipped Orders" value={shippedOrders} icon={Truck} />
        <StatCard
          title="Delivered Orders"
          value={deliveredOrders}
          icon={CheckCircle2}
        />
      </div>

      {actionError && (
        <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-400">
          <AlertCircle size={17} />
          {actionError}
        </div>
      )}

      <div className="rounded-xl border border-[#EAE7E3] bg-white dark:border-[#383838] dark:bg-[#171717]">
        <div className="flex flex-col gap-3 border-b border-[#EAE7E3] p-4 lg:flex-row lg:items-center lg:justify-between dark:border-[#383838]">
          <div className="relative w-full lg:max-w-sm">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999]"
            />
            <input
              type="text"
              placeholder="Search order, ID or customer..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className={`${inputClass} w-full py-2.5 pl-10 pr-3`}
            />
          </div>

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            className={inputClass}
          >
            <option value="all">All Orders</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-[#F7F6F4] text-xs uppercase text-[#77716D] dark:bg-[#202020] dark:text-[#A3A3A3]">
              <tr>
                <th className="px-5 py-4">Order</th>
                <th className="px-5 py-4">Customer ID</th>
                <th className="px-5 py-4">Date</th>
                <th className="px-5 py-4">Total</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Update Status</th>
                <th className="px-5 py-4">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#F0EDE9] dark:divide-[#303030]">
              {filteredOrders.map((order) => (
                <tr
                  key={order.id}
                  className="text-sm hover:bg-[#FAF8F5] dark:hover:bg-[#222222]"
                >
                  <td className="px-5 py-4 font-medium text-[#202020] dark:text-white">
                    {order.orderNumber}
                  </td>

                  <td className="px-5 py-4 text-[#77716D] dark:text-[#D0D0D0]">
                    #{order.userId}
                  </td>

                  <td className="px-5 py-4 text-[#77716D] dark:text-[#D0D0D0]">
                    {formatDate(order.createdAt)}
                  </td>

                  <td className="px-5 py-4 font-medium text-[#202020] dark:text-white">
                    {formatAmount(order.finalAmount)}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${statusStyles[order.status]}`}
                    >
                      {order.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <select
                      value={order.status}
                      disabled={isUpdating || isDeleting}
                      onChange={(event) =>
                        handleStatusChange(
                          order,
                          event.target.value as OrderStatus,
                        )
                      }
                      className={`${inputClass} px-2 py-2 text-xs disabled:opacity-50`}
                    >
                      {statuses.map((status) => (
                        <option key={status} value={status}>
                          {status.charAt(0).toUpperCase() + status.slice(1)}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td className="px-5 py-4">
                    <button
                      onClick={() => handleDelete(order.id)}
                      disabled={isDeleting || isUpdating}
                      title="Delete order"
                      className="rounded-lg p-2 text-red-600 hover:bg-red-50 disabled:opacity-50 dark:text-red-400 dark:hover:bg-red-500/10"
                    >
                      <Trash2 size={17} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredOrders.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-12 text-center text-sm text-[#999] dark:text-[#A3A3A3]"
                  >
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-[#EAE7E3] px-5 py-4 text-sm text-[#77716D] dark:border-[#383838] dark:text-[#A3A3A3]">
          Showing {filteredOrders.length} of {totalOrders} orders
        </div>
      </div>
    </div>
  );
}

export default Orders;
