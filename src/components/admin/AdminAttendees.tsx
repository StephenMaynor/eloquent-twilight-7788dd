import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { exportToCSV } from "@/lib/csvExport";

export const AdminAttendees = () => {
  const { data: attendees, isLoading } = useQuery({
    queryKey: ["admin-attendees"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("registrations")
        .select("*")
        .eq("type", "ATTENDEE")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const handleExport = () => {
    if (!attendees) return;
    exportToCSV(
      attendees.map((r) => ({
        Name: `${r.first_name} ${r.last_name}`,
        Email: r.email,
        Phone: r.phone || "",
        "Tribal Affiliation": r.tribal_affiliation || "",
        Organization: r.organization_or_business || "",
        Date: new Date(r.created_at).toLocaleDateString(),
      })),
      "attendees"
    );
  };

  if (isLoading) return <p className="text-muted-foreground font-body">Loading...</p>;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-heading text-xl font-bold text-foreground">Attendee Registrations</h2>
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
              <TableHead>Phone</TableHead>
              <TableHead>Tribal Affiliation</TableHead>
              <TableHead>Organization</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {attendees?.map((r) => (
              <TableRow key={r.id}>
                <TableCell className="font-medium">{r.first_name} {r.last_name}</TableCell>
                <TableCell>{r.email}</TableCell>
                <TableCell>{r.phone || "—"}</TableCell>
                <TableCell>{r.tribal_affiliation || "—"}</TableCell>
                <TableCell>{r.organization_or_business || "—"}</TableCell>
                <TableCell>{new Date(r.created_at).toLocaleDateString()}</TableCell>
              </TableRow>
            ))}
            {(!attendees || attendees.length === 0) && (
              <TableRow><TableCell colSpan={6} className="text-center text-muted-foreground">No attendee registrations yet.</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
