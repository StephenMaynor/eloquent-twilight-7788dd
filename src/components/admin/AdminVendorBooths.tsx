import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Download, Search } from "lucide-react";
import { exportToCSV } from "@/lib/csvExport";

export const AdminVendorBooths = () => {
  const [registrations, setRegistrations] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase
        .from("registrations")
        .select("*, vendor_booths(*)")
        .eq("type", "VENDOR")
        .order("created_at", { ascending: false });
      if (data) setRegistrations(data);
      setLoading(false);
    };
    load();
  }, []);

  const filtered = registrations.filter((r) => {
    const q = search.toLowerCase();
    const matchesSearch = !q || `${r.first_name} ${r.last_name} ${r.email} ${r.organization_or_business || ""}`.toLowerCase().includes(q);
    const matchesStatus = statusFilter === "all" || r.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const statusColor = (s: string) => {
    switch (s) {
      case "PAID": return "default";
      case "PENDING_PAYMENT": return "secondary";
      case "CANCELLED": case "REFUNDED": return "destructive";
      default: return "outline";
    }
  };

  const exportData = filtered.map((r) => ({
    Name: `${r.first_name} ${r.last_name}`,
    Email: r.email,
    Phone: r.phone || "",
    Organization: r.organization_or_business || "",
    "Tribal Affiliation": r.tribal_affiliation || "",
    Booths: r.vendor_booths?.[0]?.booth_quantity || 1,
    "Amount Due": r.amount_due,
    "Amount Paid": r.amount_paid || 0,
    "Payment Method": r.payment_method || "—",
    Status: r.status,
    Date: new Date(r.created_at).toLocaleDateString(),
  }));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search vendors..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[180px]"><SelectValue placeholder="Filter status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="PAID">Paid</SelectItem>
            <SelectItem value="PENDING_PAYMENT">Pending</SelectItem>
            <SelectItem value="DRAFT">Draft</SelectItem>
            <SelectItem value="CANCELLED">Cancelled</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" size="sm" onClick={() => exportToCSV(exportData, "vendor-booths")}>
          <Download className="w-4 h-4 mr-1" /> Export CSV
        </Button>
      </div>

      {loading ? (
        <p className="text-muted-foreground text-center py-8">Loading...</p>
      ) : (
        <div className="rounded-lg border overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Organization</TableHead>
                <TableHead>Booths</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Payment</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((r) => (
                <TableRow key={r.id}>
                  <TableCell className="font-medium">{r.first_name} {r.last_name}</TableCell>
                  <TableCell>{r.email}</TableCell>
                  <TableCell>{r.organization_or_business || "—"}</TableCell>
                  <TableCell>{r.vendor_booths?.[0]?.booth_quantity || 1}</TableCell>
                  <TableCell>${r.amount_due?.toFixed(2)}</TableCell>
                  <TableCell><span className={`capitalize text-xs font-medium px-2 py-0.5 rounded ${r.payment_method === "check" ? "bg-amber-100 text-amber-700" : "bg-blue-100 text-blue-700"}`}>{r.payment_method || "—"}</span></TableCell>
                  <TableCell><Badge variant={statusColor(r.status)}>{r.status}</Badge></TableCell>
                  <TableCell className="whitespace-nowrap">{new Date(r.created_at).toLocaleDateString()}</TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 && (
                <TableRow><TableCell colSpan={8} className="text-center text-muted-foreground py-8">No vendor registrations found</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
};
