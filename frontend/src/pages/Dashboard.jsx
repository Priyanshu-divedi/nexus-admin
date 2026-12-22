import { Link } from "react-router-dom";
import useLocalStorage from "../hooks/useLocalStorage";
import { initialOrders, orderTotal, statusTone } from "../data/orders";
import { ArrowUpRight, IndianRupee, ShoppingBag, Users, TrendingUp, FileText } from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { useAuth } from "../context/AuthContext";
import { Page, Card, Badge, Avatar, StatStrip } from "./ui";

const kpis = [
  { label: "Total revenue", value: "₹4,50,000", delta: "+15.3%", note: "vs last month", icon: IndianRupee, tone: "emerald" },
  { label: "Orders", value: "1,240", delta: "+8.2%", note: "vs last month", icon: ShoppingBag, tone: "sky" },
  { label: "Users", value: "2,450", delta: "+12.5%", note: "vs last month", icon: Users, tone: "indigo" },
  { label: "Growth rate", value: "24.8%", delta: "+5.4%", note: "vs last month", icon: TrendingUp, tone: "amber" },
];

const revenue = [
  { day: "Mon", value: 32000 },
  { day: "Tue", value: 41000 },
  { day: "Wed", value: 38000 },
  { day: "Thu", value: 52000 },
  { day: "Fri", value: 61000 },
  { day: "Sat", value: 49000 },
  { day: "Sun", value: 57000 },
];

const topProducts = [
  { name: "Wireless Headphones", sales: 320, bar: "from-indigo-500 to-violet-500" },
  { name: "Bluetooth Speaker", sales: 245, bar: "from-sky-400 to-blue-500" },
  { name: "Smart Watch", sales: 180, bar: "from-emerald-400 to-teal-500" },
  { name: "Laptop Stand", sales: 96, bar: "from-amber-400 to-orange-500" },
];

const inr = (n) => `₹${n.toLocaleString("en-IN")}`;

const getGreeting = () => {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
};

const today = new Date().toLocaleDateString("en-IN", {
  weekday: "long",
  day: "numeric",
  month: "long",
});

const ChartTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-line bg-surface px-3 py-2 shadow-lg">
      <p className="text-xs text-mute">{label}</p>
      <p className="text-sm font-semibold tabular-nums text-ink">{inr(payload[0].value)}</p>
    </div>
  );
};

const Dashboard = () => {
  const { user } = useAuth();
  const [orders] = useLocalStorage("nexus_orders", initialOrders);
  const recentOrders = [...orders]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 4)
    .map((o) => ({ id: o.id, customer: o.customer, amount: orderTotal(o), status: o.status }));
  const weekTotal = revenue.reduce((s, d) => s + d.value, 0);
  const maxSales = Math.max(...topProducts.map((p) => p.sales));

  return (
    <Page>
      {/* Welcome banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#4f35f0] via-[#6b42f5] to-[#b14bf0] p-6 text-white shadow-xl shadow-accent/25 sm:p-8">
        <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full bg-white/10" />
        <div className="pointer-events-none absolute -bottom-20 right-28 h-52 w-52 rounded-full bg-fuchsia-300/20" />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-medium text-violet-100">{today}</p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
              {getGreeting()}, {user?.name.split(" ")[0]}
            </h1>
            <p className="mt-2 max-w-md text-violet-100">
              Revenue is up <span className="font-bold text-white">15.3%</span> this month, with
              1,240 orders so far.
            </p>
          </div>

          <Link
            to="/reports"
            className="inline-flex h-11 w-fit items-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-accent shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
          >
            <FileText size={17} /> View reports
          </Link>
        </div>
      </div>

      <StatStrip items={kpis} cols={4} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Revenue */}
        <Card className="min-w-0 p-5 lg:col-span-2">
          <div className="mb-5 flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-mute">Revenue, last 7 days</p>
              <p className="mt-1 text-2xl font-bold tracking-tight tabular-nums">{inr(weekTotal)}</p>
            </div>
            <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700">
              <ArrowUpRight size={14} /> 9.4% vs last week
            </span>
          </div>
          <div className="h-60 w-full min-w-0 sm:h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenue} margin={{ left: -12, right: 16, top: 4 }}>
                <defs>
                  <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6b42f5" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#6b42f5" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="2 4" vertical={false} stroke="var(--color-line)" />
                <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: "var(--color-faint)", fontSize: 12 }} />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "var(--color-faint)", fontSize: 12 }}
                  tickFormatter={(v) => `${v / 1000}k`}
                />
                <Tooltip content={<ChartTooltip />} cursor={{ stroke: "#c4b5fd" }} />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#5b3df5"
                  strokeWidth={3}
                  fill="url(#revFill)"
                  activeDot={{ r: 5, strokeWidth: 0, fill: "#5b3df5" }}
                  isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Top products */}
        <Card className="p-5">
          <p className="text-sm font-semibold text-ink">Top products</p>
          <p className="mb-5 text-sm text-mute">Units sold this month</p>
          <ul className="space-y-5">
            {topProducts.map((p) => (
              <li key={p.name}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="font-medium text-ink">{p.name}</span>
                  <span className="font-semibold tabular-nums text-mute">{p.sales}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-canvas">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${p.bar}`}
                    style={{ width: `${(p.sales / maxSales) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Recent orders */}
      <Card className="overflow-hidden">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <p className="text-sm font-semibold text-ink">Recent orders</p>
          <Link to="/orders" className="text-sm font-semibold text-accent hover:underline">
            View all
          </Link>
        </div>

        <div className="hidden md:block">
          <table className="w-full text-left text-sm">
            <thead className="bg-canvas/60 text-xs text-mute">
              <tr>
                <th className="px-5 py-3 font-semibold">Customer</th>
                <th className="px-5 py-3 font-semibold">Order</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 text-right font-semibold">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {recentOrders.map((o) => (
                <tr key={o.id} className="hover:bg-accent/5">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <Avatar name={o.customer} />
                      <span className="font-semibold text-ink">{o.customer}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 tabular-nums text-mute">{o.id}</td>
                  <td className="px-5 py-3.5">
                    <Badge tone={statusTone[o.status]} dot>{o.status}</Badge>
                  </td>
                  <td className="px-5 py-3.5 text-right font-semibold tabular-nums">{inr(o.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <ul className="divide-y divide-line md:hidden">
          {recentOrders.map((o) => (
            <li key={o.id} className="flex items-center gap-3 px-4 py-3.5">
              <Avatar name={o.customer} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-ink">{o.customer}</p>
                <p className="text-xs text-mute">{o.id}</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <p className="text-sm font-semibold tabular-nums">{inr(o.amount)}</p>
                <Badge tone={statusTone[o.status]} dot>{o.status}</Badge>
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </Page>
  );
};

export default Dashboard;
