import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download } from "lucide-react";
import { exportToCSV } from "@/lib/csvExport";

export const AdminDonations = () => {
  const [donations, setDonations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const { data } = await supabase.from("donations").select("*").order("created_at", { ascending: false });
      setDonations(data || []);
      setLoading(false);
    };
    fetch();
  }, []);

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Button variant="outline" onClick={() => exportToCSV(donations, "donations")}><Download className="w-4 h-4 mr-1" /> CSV</Button>
      </div>
      <div className="bg-card rounded-xl border overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Donor</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow><TableCell colSpan={6} className="text-center py-8">Loading...</TableCell></TableRow>
            ) : donations.length === 0 ? (
              <TableRow><TableCell colSpan={6} className="text-center py-8 text-muted-foreground">No donations</TableCell></TableRow>
            ) : donations.map((d) => (
              <TableRow key={d.id}>
                <TableCell className="font-medium">{d.donor_name}</TableCell>
                <TableCell>{d.email}</TableCell>
                <TableCell>${Number(d.amount).toFixed(2)}</TableCell>
                <TableCell className="capitalize">{d.donation_type}</TableCell>
                <TableCell><span className={`capitalize text-xs font-medium px-2 py-0.5 rounded ${d.payment_status === "completed" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>{d.payment_status}</span></TableCell>
                <TableCell className="text-sm text-muted-foreground">{new Date(d.created_at).toLocaleDateString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <p className="text-sm text-muted-foreground mt-2">{donations.length} donation(s)</p>
    </div>
  );
};
