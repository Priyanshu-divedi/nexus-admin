import { useMemo, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";
import { IndianRupee, Users, TrendingUp } from "lucide-react";
import { Page, PageHeader, Card, Segmented, StatStrip } from "./ui";

const monthlyData = [
  { month: "Jan", revenue: 12000, users: 120 },
  { month: "Feb", revenue: 18000, users: 180 },
  { month: "Mar", revenue: 15000, users: 160 },
  { month: "Apr", revenue: 25000, users: 240 },
  { month: "May", revenue: 30000, users: 280 },
  { month: "Jun", revenue: 42000, users: 350 },
];

const ranges = [
  { label: "3 months", value: 3 },
  { label: "6 months", value: 6 },
];

const inr = (n) => `₹${n.toLocaleString("en-IN")}`;

const ChartTooltip = ({ active, payload, label, money }) => {
  if (!active || !payload?.length) return null;
  const v = payload[0].value;
  return (
    <div className="rounded-lg border border-line bg-surface px-3 py-2 shadow-lg">
      <p className="text-xs text-mute">{label}</p>
      <p className="text-sm font-medium tabular-nums text-ink">
        {money ? inr(v) : `${v} users`}
      </p>
    </div>
  );
};

const axis = { fill: "var(--color-faint)", fontSize: 12 };

const Analytics = () => {
  const [range, setRange] = useState(6);
  const data = useMemo(() => monthlyData.slice(-range), [range]);

  const summary = useMemo(() => {
    const first = data[0];
    const last = data[data.length - 1];
    return {
      total: data.reduce((s, d) => s + d.revenue, 0),
      users: last.users,
      growth: (((last.revenue - first.revenue) / first.revenue) * 100).toFixed(0),
    };
  }, [data]);

  const kpis = [
    { label: "Revenue", value: inr(summary.total), note: `last ${range} months`, icon: IndianRupee, tone: "emerald" },
    { label: "New users in latest month", value: summary.users.toLocaleString("en-IN"), icon: Users, tone: "indigo" },
    { label: "Revenue growth", value: `+${summary.growth}%`, note: `since ${data[0].month}`, icon: TrendingUp, tone: "amber" },
  ];

  return (
    <Page>
      <PageHeader
        title="Analytics"
        subtitle="Track your business performance."
        action={<Segmented label="Date range" options={ranges} value={range} onChange={setRange} />}
      />

      <StatStrip items={kpis} cols={3} />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <Card className="min-w-0 p-5">
          <p className="text-sm font-medium text-ink">Monthly revenue</p>
          <p className="mb-5 text-sm text-mute">Total sales per month</p>
          <div className="h-60 w-full min-w-0 sm:h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ left: -12, right: 16, top: 4 }}>
                <defs>
                  <linearGradient id="barFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#5b3df5" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="2 4" vertical={false} stroke="var(--color-line)" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tick={axis} />
                <YAxis tickLine={false} axisLine={false} tick={axis} tickFormatter={(v) => `${v / 1000}k`} />
                <Tooltip content={<ChartTooltip money />} cursor={{ fill: "var(--color-canvas)" }} />
                <Bar dataKey="revenue" fill="url(#barFill)" radius={[4, 4, 0, 0]} maxBarSize={36} isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="min-w-0 p-5">
          <p className="text-sm font-medium text-ink">New users</p>
          <p className="mb-5 text-sm text-mute">Sign-ups per month</p>
          <div className="h-60 w-full min-w-0 sm:h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ left: -12, right: 16, top: 4 }}>
                <CartesianGrid strokeDasharray="2 4" vertical={false} stroke="var(--color-line)" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tick={axis} />
                <YAxis tickLine={false} axisLine={false} tick={axis} />
                <Tooltip content={<ChartTooltip />} cursor={{ stroke: "#d0d5dd" }} />
                <Line
                  type="monotone"
                  dataKey="users"
                  stroke="#10b981"
                  strokeWidth={3}
                  dot={{ r: 4, fill: "var(--color-surface)", stroke: "#10b981", strokeWidth: 2 }}
                  activeDot={{ r: 5 }}
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </Page>
  );
};

export default Analytics;
