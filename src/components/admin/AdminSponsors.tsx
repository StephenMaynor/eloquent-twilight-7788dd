import { useState, useEffect, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Plus, Trash2, Download, Upload, ImageIcon } from "lucide-react";
import { exportToCSV } from "@/lib/csvExport";
import { useToast } from "@/hooks/use-toast";

export const AdminSponsors = () => {
  const [sponsors, setSponsors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", tier: "bronze", website: "", contact_email: "", description: "" });
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const fetchSponsors = async () => {
    setLoading(true);
    const { data } = await supabase.from("sponsors").select("*").order("display_order");
    setSponsors(data || []);
    setLoading(false);
  };

  useEffect(() => { fetchSponsors(); }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLogoFile(file);
    setLogoPreview(URL.createObjectURL(file));
  };

  const uploadLogo = async (sponsorId: string): Promise<string | null> => {
    if (!logoFile) return null;
    const ext = logoFile.name.split(".").pop();
    const path = `${sponsorId}.${ext}`;
    const { error } = await supabase.storage.from("sponsor-logos").upload(path, logoFile, { upsert: true });
    if (error) { toast({ title: "Upload error", description: error.message, variant: "destructive" }); return null; }
    const { data: { publicUrl } } = supabase.storage.from("sponsor-logos").getPublicUrl(path);
    return publicUrl;
  };

  const handleAdd = async () => {
    setUploading(true);
    const { data, error } = await supabase.from("sponsors").insert(form).select().single();
    if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); setUploading(false); return; }
    if (logoFile && data) {
      const url = await uploadLogo(data.id);
      if (url) await supabase.from("sponsors").update({ logo_url: url }).eq("id", data.id);
    }
    toast({ title: "Sponsor added" });
    setForm({ name: "", tier: "bronze", website: "", contact_email: "", description: "" });
    setLogoFile(null);
    setLogoPreview(null);
    setOpen(false);
    setUploading(false);
    fetchSponsors();
  };

  const handleLogoUpload = async (sponsor: any) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = async (e: any) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const ext = file.name.split(".").pop();
      const path = `${sponsor.id}.${ext}`;
      const { error } = await supabase.storage.from("sponsor-logos").upload(path, file, { upsert: true });
      if (error) { toast({ title: "Upload error", description: error.message, variant: "destructive" }); return; }
      const { data: { publicUrl } } = supabase.storage.from("sponsor-logos").getPublicUrl(path);
      await supabase.from("sponsors").update({ logo_url: `${publicUrl}?t=${Date.now()}` }).eq("id", sponsor.id);
      toast({ title: "Logo updated" });
      fetchSponsors();
    };
    input.click();
  };

  const handleDelete = async (id: string) => {
    await supabase.from("sponsors").delete().eq("id", id);
    fetchSponsors();
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) { setLogoFile(null); setLogoPreview(null); } }}>
          <DialogTrigger asChild><Button><Plus className="w-4 h-4 mr-1" /> Add Sponsor</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Add Sponsor</DialogTitle></DialogHeader>
            <div className="space-y-3">
              <div><Label>Name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
              <div><Label>Tier</Label>
                <Select value={form.tier} onValueChange={(v) => setForm({ ...form, tier: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="gold">Gold</SelectItem>
                    <SelectItem value="silver">Silver</SelectItem>
                    <SelectItem value="bronze">Bronze</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div><Label>Website</Label><Input value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} /></div>
              <div><Label>Contact Email</Label><Input value={form.contact_email} onChange={(e) => setForm({ ...form, contact_email: e.target.value })} /></div>
              <div>
                <Label>Logo</Label>
                <div className="flex items-center gap-3 mt-1">
                  {logoPreview ? (
                    <img src={logoPreview} alt="Preview" className="w-12 h-12 rounded object-contain bg-muted p-1" />
                  ) : (
                    <div className="w-12 h-12 bg-muted rounded flex items-center justify-center"><ImageIcon className="w-5 h-5 text-muted-foreground" /></div>
                  )}
                  <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                  <Button type="button" variant="outline" size="sm" onClick={() => fileRef.current?.click()}>
                    <Upload className="w-4 h-4 mr-1" /> Choose Logo
                  </Button>
                </div>
              </div>
              <Button onClick={handleAdd} className="w-full" disabled={uploading}>
                {uploading ? "Adding..." : "Add Sponsor"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
        <Button variant="outline" onClick={() => exportToCSV(sponsors, "sponsors")}><Download className="w-4 h-4 mr-1" /> CSV</Button>
      </div>

      <div className="bg-card rounded-xl border overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Logo</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Tier</TableHead>
              <TableHead>Website</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow><TableCell colSpan={6} className="text-center py-8">Loading...</TableCell></TableRow>
            ) : sponsors.length === 0 ? (
              <TableRow><TableCell colSpan={6} className="text-center py-8 text-muted-foreground">No sponsors</TableCell></TableRow>
            ) : sponsors.map((s) => (
              <TableRow key={s.id}>
                <TableCell>
                  <button onClick={() => handleLogoUpload(s)} className="group relative">
                    {s.logo_url ? (
                      <img src={s.logo_url} alt={s.name} className="w-10 h-10 rounded object-contain bg-muted p-0.5" />
                    ) : (
                      <div className="w-10 h-10 bg-muted rounded flex items-center justify-center">
                        <ImageIcon className="w-4 h-4 text-muted-foreground" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/40 rounded opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Upload className="w-3 h-3 text-white" />
                    </div>
                  </button>
                </TableCell>
                <TableCell className="font-medium">{s.name}</TableCell>
                <TableCell><span className="capitalize">{s.tier}</span></TableCell>
                <TableCell>{s.website || "—"}</TableCell>
                <TableCell>{s.contact_email || "—"}</TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm" onClick={() => handleDelete(s.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
