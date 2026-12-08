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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      kirtansetu_events: {
        Row: {
          created_at: string
          created_by: string | null
          date_en: string
          date_hi: string
          id: string
          lat: number | null
          lng: number | null
          mode: string
          organizer_en: string
          organizer_hi: string
          removed_at: string | null
          removed_note: string | null
          removed_reason: string | null
          temple_id: string
          title_en: string
          title_hi: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          date_en: string
          date_hi: string
          id?: string
          lat?: number | null
          lng?: number | null
          mode: string
          organizer_en?: string
          organizer_hi?: string
          removed_at?: string | null
          removed_note?: string | null
          removed_reason?: string | null
          temple_id: string
          title_en: string
          title_hi: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          date_en?: string
          date_hi?: string
          id?: string
          lat?: number | null
          lng?: number | null
          mode?: string
          organizer_en?: string
          organizer_hi?: string
          removed_at?: string | null
          removed_note?: string | null
          removed_reason?: string | null
          temple_id?: string
          title_en?: string
          title_hi?: string
        }
        Relationships: [
          {
            foreignKeyName: "kirtansetu_events_temple_id_fkey"
            columns: ["temple_id"]
            isOneToOne: false
            referencedRelation: "kirtansetu_temples"
            referencedColumns: ["id"]
          },
        ]
      }
      kirtansetu_guru_visits: {
        Row: {
          created_at: string
          created_by: string | null
          dates_en: string
          dates_hi: string
          etiquette_en: string
          etiquette_hi: string
          guru_en: string
          guru_hi: string
          id: string
          lat: number | null
          lng: number | null
          peeth_en: string
          peeth_hi: string
          removed_at: string | null
          removed_note: string | null
          removed_reason: string | null
          topic_en: string
          topic_hi: string
          type: string
          venue_en: string
          venue_hi: string
          visit_title_en: string
          visit_title_hi: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          dates_en: string
          dates_hi: string
          etiquette_en?: string
          etiquette_hi?: string
          guru_en: string
          guru_hi: string
          id?: string
          lat?: number | null
          lng?: number | null
          peeth_en?: string
          peeth_hi?: string
          removed_at?: string | null
          removed_note?: string | null
          removed_reason?: string | null
          topic_en?: string
          topic_hi?: string
          type: string
          venue_en: string
          venue_hi: string
          visit_title_en?: string
          visit_title_hi?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          dates_en?: string
          dates_hi?: string
          etiquette_en?: string
          etiquette_hi?: string
          guru_en?: string
          guru_hi?: string
          id?: string
          lat?: number | null
          lng?: number | null
          peeth_en?: string
          peeth_hi?: string
          removed_at?: string | null
          removed_note?: string | null
          removed_reason?: string | null
          topic_en?: string
          topic_hi?: string
          type?: string
          venue_en?: string
          venue_hi?: string
          visit_title_en?: string
          visit_title_hi?: string
        }
        Relationships: []
      }
      kirtansetu_reports: {
        Row: {
          created_at: string
          event_id: string | null
          guru_visit_id: string | null
          id: string
          note: string
          reason: string
          user_id: string
        }
        Insert: {
          created_at?: string
          event_id?: string | null
          guru_visit_id?: string | null
          id?: string
          note?: string
          reason: string
          user_id?: string
        }
        Update: {
          created_at?: string
          event_id?: string | null
          guru_visit_id?: string | null
          id?: string
          note?: string
          reason?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "kirtansetu_reports_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "kirtansetu_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "kirtansetu_reports_guru_visit_id_fkey"
            columns: ["guru_visit_id"]
            isOneToOne: false
            referencedRelation: "kirtansetu_guru_visits"
            referencedColumns: ["id"]
          },
        ]
      }
      kirtansetu_rsvps: {
        Row: {
          created_at: string
          event_id: string | null
          guru_visit_id: string | null
          id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          event_id?: string | null
          guru_visit_id?: string | null
          id?: string
          user_id?: string
        }
        Update: {
          created_at?: string
          event_id?: string | null
          guru_visit_id?: string | null
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "kirtansetu_rsvps_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "kirtansetu_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "kirtansetu_rsvps_guru_visit_id_fkey"
            columns: ["guru_visit_id"]
            isOneToOne: false
            referencedRelation: "kirtansetu_guru_visits"
            referencedColumns: ["id"]
          },
        ]
      }
      kirtansetu_seva_ledger: {
        Row: {
          actor: string
          amount: number
          created_at: string
          direction: string
          id: string
          payment_ref: string
          purpose_en: string
          purpose_hi: string
          temple_id: string | null
          temple_share: number
          verified_at: string
        }
        Insert: {
          actor?: string
          amount: number
          created_at?: string
          direction: string
          id?: string
          payment_ref: string
          purpose_en?: string
          purpose_hi?: string
          temple_id?: string | null
          temple_share?: number
          verified_at?: string
        }
        Update: {
          actor?: string
          amount?: number
          created_at?: string
          direction?: string
          id?: string
          payment_ref?: string
          purpose_en?: string
          purpose_hi?: string
          temple_id?: string | null
          temple_share?: number
          verified_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "kirtansetu_seva_ledger_temple_id_fkey"
            columns: ["temple_id"]
            isOneToOne: false
            referencedRelation: "kirtansetu_temples"
            referencedColumns: ["id"]
          },
        ]
      }
      kirtansetu_temples: {
        Row: {
          city_en: string
          city_hi: string
          country_en: string
          country_hi: string
          created_at: string
          created_by: string | null
          deity_en: string
          deity_hi: string
          donts_en: string[]
          donts_hi: string[]
          dos_en: string[]
          dos_hi: string[]
          equip_need_en: string
          equip_need_hi: string
          equip_raised: number
          equip_target: number
          id: string
          image: string
          lat: number
          lng: number
          mode: string
          name_en: string
          name_hi: string
          schedule_en: string
          schedule_hi: string
          significance_en: string
          significance_hi: string
          spiritual_city: string
          timings: string
          updated_at: string
          updated_by: string | null
          updated_by_label: string | null
        }
        Insert: {
          city_en?: string
          city_hi?: string
          country_en?: string
          country_hi?: string
          created_at?: string
          created_by?: string | null
          deity_en?: string
          deity_hi?: string
          donts_en?: string[]
          donts_hi?: string[]
          dos_en?: string[]
          dos_hi?: string[]
          equip_need_en?: string
          equip_need_hi?: string
          equip_raised?: number
          equip_target?: number
          id?: string
          image?: string
          lat: number
          lng: number
          mode: string
          name_en: string
          name_hi: string
          schedule_en?: string
          schedule_hi?: string
          significance_en?: string
          significance_hi?: string
          spiritual_city?: string
          timings?: string
          updated_at?: string
          updated_by?: string | null
          updated_by_label?: string | null
        }
        Update: {
          city_en?: string
          city_hi?: string
          country_en?: string
          country_hi?: string
          created_at?: string
          created_by?: string | null
          deity_en?: string
          deity_hi?: string
          donts_en?: string[]
          donts_hi?: string[]
          dos_en?: string[]
          dos_hi?: string[]
          equip_need_en?: string
          equip_need_hi?: string
          equip_raised?: number
          equip_target?: number
          id?: string
          image?: string
          lat?: number
          lng?: number
          mode?: string
          name_en?: string
          name_hi?: string
          schedule_en?: string
          schedule_hi?: string
          significance_en?: string
          significance_hi?: string
          spiritual_city?: string
          timings?: string
          updated_at?: string
          updated_by?: string | null
          updated_by_label?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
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
      kirtansetu_restore: {
        Args: { _id: string; _kind: string }
        Returns: undefined
      }
      kirtansetu_rsvp_counts: {
        Args: never
        Returns: {
          event_id: string | null
          guru_visit_id: string | null
          n: number
        }[]
      }
    }
    Enums: {
      app_role: "admin" | "user"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
    },
  },
} as const
