import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { exportToCSV } from "@/lib/csvExport";

export const AdminPageantApplications = () => {
  const { data: apps, isLoading } = useQuery({
    queryKey: ["admin-pageant-apps"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("registrations")
        .select("*")
        .eq("type", "PAGEANT")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const handleExport = () => {
    if (!apps) return;
    exportToCSV(
      apps.map((r) => ({
        Name: `${r.first_name} ${r.last_name}`,
        Email: r.email,
        Phone: r.phone || "",
        "Tribal Affiliation": r.tribal_affiliation || "",
        Sponsor: r.organization_or_business || "",
        "Payment Method": (r as any).payment_method || "—",
        Status: r.status,
        Date: new Date(r.created_at).toLocaleDateString(),
      })),
      "pageant-applications"
    );
  };

  if (isLoading) return <p className="text-muted-foreground font-body">Loading...</p>;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-heading text-xl font-bold text-foreground">Pageant Applications</h2>
        <Button variant="outline" size="sm" onClick={handleExport}>
          <Download className="w-4 h-4 mr-1" /> Export CSV
        </Button>
      </div>
      <div className="rounded-lg border border-border overflow-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Tribal Affiliation</TableHead>
              <TableHead>Sponsor</TableHead>
              <TableHead>Payment</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {apps?.map((r) => (
              <TableRow key={r.id}>
                <TableCell className="font-medium">{r.first_name} {r.last_name}</TableCell>
                <TableCell>{r.email}</TableCell>
                <TableCell>{r.tribal_affiliation || "—"}</TableCell>
                <TableCell>{r.organization_or_business || "—"}</TableCell>
                <TableCell><span className={`capitalize text-xs font-medium px-2 py-0.5 rounded ${(r as any).payment_method === "check" ? "bg-amber-100 text-amber-700" : "bg-blue-100 text-blue-700"}`}>{(r as any).payment_method || "—"}</span></TableCell>
                <TableCell>
                  <Badge variant={r.status === "PAID" ? "default" : "secondary"}>{r.status}</Badge>
                </TableCell>
                <TableCell>{new Date(r.created_at).toLocaleDateString()}</TableCell>
              </TableRow>
            ))}
            {(!apps || apps.length === 0) && (
              <TableRow><TableCell colSpan={7} className="text-center text-muted-foreground">No pageant applications yet.</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
