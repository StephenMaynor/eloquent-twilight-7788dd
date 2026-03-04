import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Plus, Trash2, ExternalLink } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const AdminPrincessItinerary = () => {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    event_date: "",
    event_title: "",
    event_link: "",
    location_name: "",
    location_address: "",
  });
  const { toast } = useToast();

  const fetchItems = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("princess_itinerary")
      .select("*")
      .order("event_date", { ascending: true });
    setItems(data || []);
    setLoading(false);
  };

  useEffect(() => { fetchItems(); }, []);

  const handleAdd = async () => {
    if (!form.event_date || !form.event_title || !form.location_name || !form.location_address) {
      toast({ title: "Please fill all required fields", variant: "destructive" });
      return;
    }
    const { error } = await supabase.from("princess_itinerary").insert({
      event_date: form.event_date,
      event_title: form.event_title,
      event_link: form.event_link || null,
      location_name: form.location_name,
      location_address: form.location_address,
    });
    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
      return;
    }
    toast({ title: "Itinerary item added" });
    setForm({ event_date: "", event_title: "", event_link: "", location_name: "", location_address: "" });
    setOpen(false);
    fetchItems();
  };

  const handleDelete = async (id: string) => {
    await supabase.from("princess_itinerary").delete().eq("id", id);
    fetchItems();
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="w-4 h-4 mr-1" /> Add Itinerary Item</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Add Princess Itinerary Item</DialogTitle></DialogHeader>
            <div className="space-y-3">
              <div><Label>Date *</Label><Input type="date" value={form.event_date} onChange={(e) => setForm({ ...form, event_date: e.target.value })} /></div>
              <div><Label>Event Title *</Label><Input value={form.event_title} onChange={(e) => setForm({ ...form, event_title: e.target.value })} /></div>
              <div><Label>Event Link (optional)</Label><Input placeholder="https://..." value={form.event_link} onChange={(e) => setForm({ ...form, event_link: e.target.value })} /></div>
              <div><Label>Location Name *</Label><Input value={form.location_name} onChange={(e) => setForm({ ...form, location_name: e.target.value })} /></div>
              <div><Label>Location Address *</Label><Input value={form.location_address} onChange={(e) => setForm({ ...form, location_address: e.target.value })} /></div>
              <Button onClick={handleAdd} className="w-full">Add Item</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-card rounded-xl border overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Event</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Address</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow><TableCell colSpan={5} className="text-center py-8">Loading...</TableCell></TableRow>
            ) : items.length === 0 ? (
              <TableRow><TableCell colSpan={5} className="text-center py-8 text-muted-foreground">No itinerary items</TableCell></TableRow>
            ) : items.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{new Date(item.event_date).toLocaleDateString()}</TableCell>
                <TableCell className="font-medium">
                  {item.event_link ? (
                    <a href={item.event_link} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline inline-flex items-center gap-1">
                      {item.event_title} <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : item.event_title}
                </TableCell>
                <TableCell>{item.location_name}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{item.location_address}</TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm" onClick={() => handleDelete(item.id)}>
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
