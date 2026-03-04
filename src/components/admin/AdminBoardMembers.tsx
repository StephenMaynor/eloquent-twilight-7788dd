import { useState, useEffect, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Plus, Trash2, Upload, ImageIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const AdminBoardMembers = () => {
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", tribal_affiliation: "", title_role: "Tribal Representative" });
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const fetchMembers = async () => {
    setLoading(true);
    const { data } = await supabase.from("board_members").select("*").order("display_order");
    setMembers(data || []);
    setLoading(false);
  };

  useEffect(() => { fetchMembers(); }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoFile(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const uploadPhoto = async (memberId: string): Promise<string | null> => {
    if (!photoFile) return null;
    const ext = photoFile.name.split(".").pop();
    const path = `${memberId}.${ext}`;
    const { error } = await supabase.storage.from("board-photos").upload(path, photoFile, { upsert: true });
    if (error) { toast({ title: "Upload error", description: error.message, variant: "destructive" }); return null; }
    const { data: { publicUrl } } = supabase.storage.from("board-photos").getPublicUrl(path);
    return publicUrl;
  };

  const handleAdd = async () => {
    setUploading(true);
    const { data, error } = await supabase.from("board_members").insert(form).select().single();
    if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); setUploading(false); return; }
    if (photoFile && data) {
      const url = await uploadPhoto(data.id);
      if (url) await supabase.from("board_members").update({ photo_url: url }).eq("id", data.id);
    }
    toast({ title: "Board member added" });
    setForm({ name: "", tribal_affiliation: "", title_role: "Tribal Representative" });
    setPhotoFile(null);
    setPhotoPreview(null);
    setOpen(false);
    setUploading(false);
    fetchMembers();
  };

  const handlePhotoUpload = async (member: any) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = async (e: any) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const ext = file.name.split(".").pop();
      const path = `${member.id}.${ext}`;
      const { error } = await supabase.storage.from("board-photos").upload(path, file, { upsert: true });
      if (error) { toast({ title: "Upload error", description: error.message, variant: "destructive" }); return; }
      const { data: { publicUrl } } = supabase.storage.from("board-photos").getPublicUrl(path);
      await supabase.from("board_members").update({ photo_url: `${publicUrl}?t=${Date.now()}` }).eq("id", member.id);
      toast({ title: "Photo updated" });
      fetchMembers();
    };
    input.click();
  };

  const handleDelete = async (id: string) => {
    await supabase.from("board_members").delete().eq("id", id);
    fetchMembers();
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) { setPhotoFile(null); setPhotoPreview(null); } }}>
          <DialogTrigger asChild><Button><Plus className="w-4 h-4 mr-1" /> Add Member</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Add Board Member</DialogTitle></DialogHeader>
            <div className="space-y-3">
              <div><Label>Name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
              <div><Label>Tribal Affiliation</Label><Input value={form.tribal_affiliation} onChange={(e) => setForm({ ...form, tribal_affiliation: e.target.value })} /></div>
              <div><Label>Title/Role</Label><Input value={form.title_role} onChange={(e) => setForm({ ...form, title_role: e.target.value })} /></div>
              <div>
                <Label>Photo</Label>
                <div className="flex items-center gap-3 mt-1">
                  {photoPreview ? (
                    <img src={photoPreview} alt="Preview" className="w-12 h-12 rounded-full object-cover" />
                  ) : (
                    <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center"><ImageIcon className="w-5 h-5 text-muted-foreground" /></div>
                  )}
                  <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                  <Button type="button" variant="outline" size="sm" onClick={() => fileRef.current?.click()}>
                    <Upload className="w-4 h-4 mr-1" /> Choose Photo
                  </Button>
                </div>
              </div>
              <Button onClick={handleAdd} className="w-full" disabled={uploading}>
                {uploading ? "Adding..." : "Add Member"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-card rounded-xl border overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Photo</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Tribal Affiliation</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow><TableCell colSpan={5} className="text-center py-8">Loading...</TableCell></TableRow>
            ) : members.length === 0 ? (
              <TableRow><TableCell colSpan={5} className="text-center py-8 text-muted-foreground">No board members</TableCell></TableRow>
            ) : members.map((m) => (
              <TableRow key={m.id}>
                <TableCell>
                  <button onClick={() => handlePhotoUpload(m)} className="group relative">
                    {m.photo_url ? (
                      <img src={m.photo_url} alt={m.name} className="w-10 h-10 rounded-full object-cover" />
                    ) : (
                      <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                        <ImageIcon className="w-4 h-4 text-muted-foreground" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Upload className="w-3 h-3 text-white" />
                    </div>
                  </button>
                </TableCell>
                <TableCell className="font-medium">{m.name}</TableCell>
                <TableCell>{m.tribal_affiliation || "—"}</TableCell>
                <TableCell>{m.title_role}</TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm" onClick={() => handleDelete(m.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
