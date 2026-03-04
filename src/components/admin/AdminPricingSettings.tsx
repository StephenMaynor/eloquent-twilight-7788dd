import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";
import { Save, DollarSign } from "lucide-react";

const PRICE_KEYS = [
  { key: "vendor_booth_price", label: "Vendor Booth Price" },
  { key: "program_ad_full_page", label: "Program Ad — Full Page" },
  { key: "program_ad_half_page", label: "Program Ad — Half Page" },
  { key: "program_ad_quarter_page", label: "Program Ad — Quarter Page" },
  { key: "program_ad_business_card", label: "Program Ad — Business Card" },
  { key: "ticket_full_day", label: "Ticket — Full Day" },
  { key: "ticket_banquet_only", label: "Ticket — Banquet Only" },
  { key: "ticket_pageant_only", label: "Ticket — Pageant Only" },
  { key: "pageant_fee", label: "Pageant Application Fee" },
];

export const AdminPricingSettings = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [values, setValues] = useState<Record<string, string>>({});

  const { data: config, isLoading } = useQuery({
    queryKey: ["pricing-config"],
    queryFn: async () => {
      const { data, error } = await supabase.from("pricing_config").select("*");
      if (error) throw error;
      return data;
    },
  });

  useEffect(() => {
    if (config) {
      const map: Record<string, string> = {};
      config.forEach((row) => {
        const val = typeof row.config_value === "number" ? row.config_value : JSON.parse(JSON.stringify(row.config_value));
        if (typeof val === "number") map[row.config_key] = String(val);
      });
      setValues(map);
    }
  }, [config]);

  const mutation = useMutation({
    mutationFn: async () => {
      const updates = PRICE_KEYS.filter((pk) => values[pk.key] !== undefined).map((pk) => {
        const numVal = parseFloat(values[pk.key]);
        if (isNaN(numVal) || numVal < 0) throw new Error(`Invalid value for ${pk.label}`);
        return supabase
          .from("pricing_config")
          .update({ config_value: numVal as any })
          .eq("config_key", pk.key);
      });
      const results = await Promise.all(updates);
      const err = results.find((r) => r.error);
      if (err?.error) throw new Error(err.error.message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pricing-config"] });
      toast({ title: "Pricing updated successfully!" });
    },
    onError: (err: any) => {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    },
  });

  if (isLoading) return <p className="text-muted-foreground font-body">Loading...</p>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-heading text-xl font-bold text-foreground">Pricing Settings</h2>
        <Button onClick={() => mutation.mutate()} disabled={mutation.isPending} size="sm">
          <Save className="w-4 h-4 mr-1" />
          {mutation.isPending ? "Saving..." : "Save All"}
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl">
        {PRICE_KEYS.map((pk) => (
          <div key={pk.key} className="bg-card rounded-lg border border-border p-4">
            <Label htmlFor={pk.key} className="text-sm font-body">{pk.label}</Label>
            <div className="relative mt-1">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id={pk.key}
                type="number"
                min="0"
                step="0.01"
                className="pl-8"
                value={values[pk.key] ?? ""}
                onChange={(e) => setValues((v) => ({ ...v, [pk.key]: e.target.value }))}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
