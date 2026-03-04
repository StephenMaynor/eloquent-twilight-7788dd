import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export function usePricingConfig() {
  return useQuery({
    queryKey: ["pricing-config"],
    queryFn: async () => {
      const { data, error } = await supabase.from("pricing_config").select("*");
      if (error) throw error;
      const map: Record<string, number> = {};
      data?.forEach((row) => {
        const val = row.config_value;
        if (typeof val === "number") map[row.config_key] = val;
        else if (typeof val === "string") map[row.config_key] = parseFloat(val);
      });
      return map;
    },
    staleTime: 5 * 60 * 1000,
  });
}
