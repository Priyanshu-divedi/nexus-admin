import { useState } from "react";
import { Download, FileText } from "lucide-react";
import { Page, PageHeader, PrimaryButton, GhostButton, Card, Badge, Segmented, useToast } from "./ui";

const reports = [
  { id: 1, name: "Monthly Revenue Report", date: "01 Dec 2026", type: "Revenue" },
  { id: 2, name: "User Activity Report", date: "05 Dec 2026", type: "Users" },
  { id: 3, name: "Product Performance", date: "10 Dec 2026", type: "Products" },
];

const typeTone = { Revenue: "green", Users: "violet", Products: "blue" };

const downloadCSV = (list, filename) => {
  const headers = ["Report Name", "Date", "Type"];
  const rows = list.map((r) => [r.name, r.date, r.type]);

  const csvContent = [headers, ...rows]
    .map((row) => row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
    .join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
};

const Reports = () => {
  const [filter, setFilter] = useState("All");
  const [toast, showToast] = useToast();

  const visible = filter === "All" ? reports : reports.filter((r) => r.type === filter);

  const exportAll = () => {
    downloadCSV(visible, "nexus-admin-reports.csv");
    showToast("Reports exported");
  };

  const exportOne = (report) => {
    downloadCSV([report], `${report.name.toLowerCase().replace(/\s+/g, "-")}.csv`);
    showToast(`${report.name} downloaded`);
  };

  return (
    <Page>
      <PageHeader
        title="Reports"
        subtitle="View and download reports."
        action={
          <PrimaryButton onClick={exportAll}>
            <Download size={16} /> Export CSV
          </PrimaryButton>
        }
      />

      <Segmented
        label="Filter by type"
        options={["All", "Revenue", "Users", "Products"]}
        value={filter}
        onChange={setFilter}
      />

      <Card className="divide-y divide-line overflow-hidden">
        {visible.map((report) => (
          <div
            key={report.id}
            className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"
          >
            <div className="flex items-center gap-3.5">
              <div className="rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 p-2.5 text-white shadow-md">
                <FileText size={18} />
              </div>
              <div>
                <h3 className="text-sm font-medium text-ink">{report.name}</h3>
                <p className="text-sm text-mute">{report.date}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 pl-[54px] sm:pl-0">
              <Badge tone={typeTone[report.type]}>{report.type}</Badge>
              <GhostButton onClick={() => exportOne(report)} className="!h-9 !px-3">
                <Download size={15} /> Download
              </GhostButton>
            </div>
          </div>
        ))}
      </Card>

      {toast}
    </Page>
  );
};

export default Reports;