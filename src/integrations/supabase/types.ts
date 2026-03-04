export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      board_members: {
        Row: {
          created_at: string
          display_order: number | null
          id: string
          name: string
          photo_url: string | null
          title_role: string | null
          tribal_affiliation: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          display_order?: number | null
          id?: string
          name: string
          photo_url?: string | null
          title_role?: string | null
          tribal_affiliation?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_order?: number | null
          id?: string
          name?: string
          photo_url?: string | null
          title_role?: string | null
          tribal_affiliation?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      conference_registrations: {
        Row: {
          created_at: string
          email: string
          full_name: string
          id: string
          notes: string | null
          organization: string | null
          payment_status: string | null
          phone: string | null
          registration_type: string
          tribal_affiliation: string | null
        }
        Insert: {
          created_at?: string
          email: string
          full_name: string
          id?: string
          notes?: string | null
          organization?: string | null
          payment_status?: string | null
          phone?: string | null
          registration_type: string
          tribal_affiliation?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          notes?: string | null
          organization?: string | null
          payment_status?: string | null
          phone?: string | null
          registration_type?: string
          tribal_affiliation?: string | null
        }
        Relationships: []
      }
      conference_tickets: {
        Row: {
          created_at: string
          id: string
          quantity: number
          registration_id: string
          ticket_price: number
          ticket_type: string
        }
        Insert: {
          created_at?: string
          id?: string
          quantity?: number
          registration_id: string
          ticket_price?: number
          ticket_type: string
        }
        Update: {
          created_at?: string
          id?: string
          quantity?: number
          registration_id?: string
          ticket_price?: number
          ticket_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "conference_tickets_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: true
            referencedRelation: "registrations"
            referencedColumns: ["id"]
          },
        ]
      }
      contacts: {
        Row: {
          created_at: string
          email: string
          first_name: string
          id: string
          last_name: string
          message: string
          phone: string | null
          topic: string
        }
        Insert: {
          created_at?: string
          email: string
          first_name: string
          id?: string
          last_name: string
          message: string
          phone?: string | null
          topic?: string
        }
        Update: {
          created_at?: string
          email?: string
          first_name?: string
          id?: string
          last_name?: string
          message?: string
          phone?: string | null
          topic?: string
        }
        Relationships: []
      }
      donations: {
        Row: {
          amount: number
          created_at: string
          donation_type: string | null
          donor_name: string
          email: string
          id: string
          notes: string | null
          payment_status: string | null
        }
        Insert: {
          amount: number
          created_at?: string
          donation_type?: string | null
          donor_name: string
          email: string
          id?: string
          notes?: string | null
          payment_status?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          donation_type?: string | null
          donor_name?: string
          email?: string
          id?: string
          notes?: string | null
          payment_status?: string | null
        }
        Relationships: []
      }
      events: {
        Row: {
          created_at: string
          description: string | null
          event_date: string | null
          id: string
          image_url: string | null
          is_past: boolean | null
          location: string | null
          title: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          event_date?: string | null
          id?: string
          image_url?: string | null
          is_past?: boolean | null
          location?: string | null
          title: string
        }
        Update: {
          created_at?: string
          description?: string | null
          event_date?: string | null
          id?: string
          image_url?: string | null
          is_past?: boolean | null
          location?: string | null
          title?: string
        }
        Relationships: []
      }
      pricing_config: {
        Row: {
          config_key: string
          config_value: Json
          id: string
          updated_at: string
        }
        Insert: {
          config_key: string
          config_value: Json
          id?: string
          updated_at?: string
        }
        Update: {
          config_key?: string
          config_value?: Json
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      princess_itinerary: {
        Row: {
          created_at: string
          display_order: number | null
          event_date: string
          event_link: string | null
          event_title: string
          id: string
          location_address: string
          location_name: string
        }
        Insert: {
          created_at?: string
          display_order?: number | null
          event_date: string
          event_link?: string | null
          event_title: string
          id?: string
          location_address: string
          location_name: string
        }
        Update: {
          created_at?: string
          display_order?: number | null
          event_date?: string
          event_link?: string | null
          event_title?: string
          id?: string
          location_address?: string
          location_name?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      program_ads: {
        Row: {
          ad_price: number
          ad_size: string
          artwork_notes: string | null
          created_at: string
          id: string
          registration_id: string
        }
        Insert: {
          ad_price?: number
          ad_size: string
          artwork_notes?: string | null
          created_at?: string
          id?: string
          registration_id: string
        }
        Update: {
          ad_price?: number
          ad_size?: string
          artwork_notes?: string | null
          created_at?: string
          id?: string
          registration_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "program_ads_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: true
            referencedRelation: "registrations"
            referencedColumns: ["id"]
          },
        ]
      }
      registrations: {
        Row: {
          address_line1: string | null
          address_line2: string | null
          amount_due: number
          amount_paid: number | null
          city: string | null
          created_at: string
          email: string
          first_name: string
          id: string
          last_name: string
          organization_or_business: string | null
          payment_method: string | null
          phone: string | null
          state: string | null
          status: Database["public"]["Enums"]["registration_status"]
          stripe_checkout_session_id: string | null
          stripe_payment_intent_id: string | null
          stripe_receipt_url: string | null
          tribal_affiliation: string | null
          type: Database["public"]["Enums"]["registration_type"]
          updated_at: string
          zip: string | null
        }
        Insert: {
          address_line1?: string | null
          address_line2?: string | null
          amount_due?: number
          amount_paid?: number | null
          city?: string | null
          created_at?: string
          email: string
          first_name: string
          id?: string
          last_name: string
          organization_or_business?: string | null
          payment_method?: string | null
          phone?: string | null
          state?: string | null
          status?: Database["public"]["Enums"]["registration_status"]
          stripe_checkout_session_id?: string | null
          stripe_payment_intent_id?: string | null
          stripe_receipt_url?: string | null
          tribal_affiliation?: string | null
          type: Database["public"]["Enums"]["registration_type"]
          updated_at?: string
          zip?: string | null
        }
        Update: {
          address_line1?: string | null
          address_line2?: string | null
          amount_due?: number
          amount_paid?: number | null
          city?: string | null
          created_at?: string
          email?: string
          first_name?: string
          id?: string
          last_name?: string
          organization_or_business?: string | null
          payment_method?: string | null
          phone?: string | null
          state?: string | null
          status?: Database["public"]["Enums"]["registration_status"]
          stripe_checkout_session_id?: string | null
          stripe_payment_intent_id?: string | null
          stripe_receipt_url?: string | null
          tribal_affiliation?: string | null
          type?: Database["public"]["Enums"]["registration_type"]
          updated_at?: string
          zip?: string | null
        }
        Relationships: []
      }
      sponsors: {
        Row: {
          contact_email: string | null
          created_at: string
          description: string | null
          display_order: number | null
          id: string
          is_active: boolean | null
          logo_url: string | null
          name: string
          tier: string | null
          website: string | null
        }
        Insert: {
          contact_email?: string | null
          created_at?: string
          description?: string | null
          display_order?: number | null
          id?: string
          is_active?: boolean | null
          logo_url?: string | null
          name: string
          tier?: string | null
          website?: string | null
        }
        Update: {
          contact_email?: string | null
          created_at?: string
          description?: string | null
          display_order?: number | null
          id?: string
          is_active?: boolean | null
          logo_url?: string | null
          name?: string
          tier?: string | null
          website?: string | null
        }
        Relationships: []
      }
      subscribers: {
        Row: {
          created_at: string
          email: string
          id: string
          name: string | null
          source: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          name?: string | null
          source?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          name?: string | null
          source?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vendor_booths: {
        Row: {
          booth_price: number
          booth_quantity: number
          created_at: string
          id: string
          included_items: string
          registration_id: string
          setup_time_note: string
        }
        Insert: {
          booth_price?: number
          booth_quantity?: number
          created_at?: string
          id?: string
          included_items?: string
          registration_id: string
          setup_time_note?: string
        }
        Update: {
          booth_price?: number
          booth_quantity?: number
          created_at?: string
          id?: string
          included_items?: string
          registration_id?: string
          setup_time_note?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendor_booths_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: true
            referencedRelation: "registrations"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user"
      registration_status:
        | "DRAFT"
        | "PENDING_PAYMENT"
        | "PAID"
        | "CANCELLED"
        | "REFUNDED"
      registration_type:
        | "VENDOR"
        | "PROGRAM_AD"
        | "ATTENDEE"
        | "PAGEANT"
        | "TICKET"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
      registration_status: [
        "DRAFT",
        "PENDING_PAYMENT",
        "PAID",
        "CANCELLED",
        "REFUNDED",
      ],
      registration_type: [
        "VENDOR",
        "PROGRAM_AD",
        "ATTENDEE",
        "PAGEANT",
        "TICKET",
      ],
    },
  },
} as const
