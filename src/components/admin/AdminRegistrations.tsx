import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download, Search } from "lucide-react";
import { exportToCSV } from "@/lib/csvExport";

export const AdminRegistrations = () => {
  const [registrations, setRegistrations] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  const fetch = async () => {
    setLoading(true);
    let query = supabase.from("conference_registrations").select("*").order("created_at", { ascending: false });
    if (typeFilter !== "all") query = query.eq("registration_type", typeFilter);
    if (search) query = query.or(`full_name.ilike.%${search}%,email.ilike.%${search}%,organization.ilike.%${search}%`);
    const { data } = await query;
    setRegistrations(data || []);
    setLoading(false);
  };

  useEffect(() => { fetch(); }, [typeFilter, search]);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search name, email, org..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-[160px]"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="attendee">Attendees</SelectItem>
            <SelectItem value="vendor">Vendors</SelectItem>
            <SelectItem value="sponsor">Sponsors</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" onClick={() => exportToCSV(registrations, "registrations")}>
          <Download className="w-4 h-4 mr-1" /> CSV
        </Button>
      </div>

      <div className="bg-card rounded-xl border overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Organization</TableHead>
              <TableHead>Tribal Affiliation</TableHead>
              <TableHead>Payment</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow><TableCell colSpan={7} className="text-center py-8">Loading...</TableCell></TableRow>
            ) : registrations.length === 0 ? (
              <TableRow><TableCell colSpan={7} className="text-center py-8 text-muted-foreground">No registrations found</TableCell></TableRow>
            ) : registrations.map((r) => (
              <TableRow key={r.id}>
                <TableCell className="font-medium">{r.full_name}</TableCell>
                <TableCell>{r.email}</TableCell>
                <TableCell><span className="capitalize bg-primary/10 text-primary px-2 py-0.5 rounded text-xs font-medium">{r.registration_type}</span></TableCell>
                <TableCell>{r.organization || "—"}</TableCell>
                <TableCell>{r.tribal_affiliation || "—"}</TableCell>
                <TableCell><span className={`capitalize text-xs font-medium px-2 py-0.5 rounded ${r.payment_status === "paid" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>{r.payment_status}</span></TableCell>
                <TableCell className="text-sm text-muted-foreground">{new Date(r.created_at).toLocaleDateString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <p className="text-sm text-muted-foreground mt-2">{registrations.length} registration(s)</p>
    </div>
  );
};
