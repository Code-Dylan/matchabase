// This file will be auto-generated from your Supabase schema
// For now, we'll use a basic structure

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      matchas: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          brand_name: string
          product_name: string
          slug: string
          price: number
          package_size: number
          price_per_gram: number
          origin_country: string | null
          origin_region: string | null // ✅ string, not array
          cultivars: string[]
          shade_grown: 'yes' | 'no' | 'unknown'
          organic_certified: 'yes' | 'no' | 'unknown'
          grind_type: 'stone' | 'industrial' | 'unknown'
          harvest: string[] | null
          brand_website_link: string | null
          amazon_affiliate_link: string | null
          other_buy_links: string | null
          image_url: string | null
          image_thumbnail_url: string | null
          submitted_by: string | null
          status: 'pending' | 'approved' | 'rejected'
          view_count: number
          average_rating: number
          review_count: number
          search_vector: unknown
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          brand_name: string
          product_name: string
          slug: string
          price: number
          package_size: number
          origin_country?: string | null
          origin_region?: string | null // ✅ string
          cultivars?: string[]
          shade_grown?: 'yes' | 'no' | 'unknown'
          organic_certified?: 'yes' | 'no' | 'unknown'
          grind_type?: 'stone' | 'industrial' | 'unknown'
          harvest?: string[] | null
          brand_website_link?: string | null
          amazon_affiliate_link?: string | null
          other_buy_links?: string | null
          image_url?: string | null
          image_thumbnail_url?: string | null
          submitted_by?: string | null
          status?: 'pending' | 'approved' | 'rejected'
          view_count?: number
          average_rating?: number
          review_count?: number
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          brand_name?: string
          product_name?: string
          slug?: string
          price?: number
          package_size?: number
          origin_country?: string | null
          origin_region?: string | null // ✅ string
          cultivars?: string[]
          shade_grown?: 'yes' | 'no' | 'unknown'
          organic_certified?: 'yes' | 'no' | 'unknown'
          grind_type?: 'stone' | 'industrial' | 'unknown'
          harvest?: string[] | null
          brand_website_link?: string | null
          amazon_affiliate_link?: string | null
          other_buy_links?: string | null
          image_url?: string | null
          image_thumbnail_url?: string | null
          submitted_by?: string | null
          status?: 'pending' | 'approved' | 'rejected'
          view_count?: number
          average_rating?: number
          review_count?: number
        }
      }
      reviews: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          matcha_id: string
          user_id: string
          review_title: string
          review_text: string
          overall_rating: number
          umami_rating: number | null
          sweetness_rating: number | null
          vegetal_rating: number | null
          creaminess_rating: number | null
          astringency_rating: number | null
          bitterness_rating: number | null
          dry_powder_color: number | null
          whisked_color: number | null
          latte_color: number | null
          best_for_traditional: boolean
          best_for_lattes: boolean
          best_for_baking: boolean
          verified_purchase: boolean
          helpful_votes: number
          unhelpful_votes: number
          status: 'pending' | 'approved' | 'flagged' | 'rejected'
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          matcha_id: string
          user_id: string
          review_title: string
          review_text: string
          overall_rating: number
          umami_rating?: number | null
          sweetness_rating?: number | null
          vegetal_rating?: number | null
          creaminess_rating?: number | null
          astringency_rating?: number | null
          bitterness_rating?: number | null
          dry_powder_color?: number | null
          whisked_color?: number | null
          latte_color?: number | null
          best_for_traditional?: boolean
          best_for_lattes?: boolean
          best_for_baking?: boolean
          verified_purchase?: boolean
          helpful_votes?: number
          unhelpful_votes?: number
          status?: 'pending' | 'approved' | 'flagged' | 'rejected'
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          matcha_id?: string
          user_id?: string
          review_title?: string
          review_text?: string
          overall_rating?: number
          umami_rating?: number | null
          sweetness_rating?: number | null
          vegetal_rating?: number | null
          creaminess_rating?: number | null
          astringency_rating?: number | null
          bitterness_rating?: number | null
          dry_powder_color?: number | null
          whisked_color?: number | null
          latte_color?: number | null
          best_for_traditional?: boolean
          best_for_lattes?: boolean
          best_for_baking?: boolean
          verified_purchase?: boolean
          helpful_votes?: number
          unhelpful_votes?: number
          status?: 'pending' | 'approved' | 'flagged' | 'rejected'
        }
      }
      user_profiles: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          username: string
          display_name: string | null
          bio: string | null
          avatar_url: string | null
          location: string | null
          website: string | null
          favorite_cultivar: string | null
          experience_level: 'beginner' | 'intermediate' | 'advanced' | 'expert' | null
          contribution_points: number
          matchas_added: number
          reviews_written: number
          helpful_votes_received: number
          badges: string[]
          collection: Json
          wishlist: Json
          email_notifications: boolean
          profile_public: boolean
        }
        Insert: {
          id: string
          created_at?: string
          updated_at?: string
          username: string
          display_name?: string | null
          bio?: string | null
          avatar_url?: string | null
          location?: string | null
          website?: string | null
          favorite_cultivar?: string | null
          experience_level?: 'beginner' | 'intermediate' | 'advanced' | 'expert' | null
          contribution_points?: number
          matchas_added?: number
          reviews_written?: number
          helpful_votes_received?: number
          badges?: string[]
          collection?: Json
          wishlist?: Json
          email_notifications?: boolean
          profile_public?: boolean
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          username?: string
          display_name?: string | null
          bio?: string | null
          avatar_url?: string | null
          location?: string | null
          website?: string | null
          favorite_cultivar?: string | null
          experience_level?: 'beginner' | 'intermediate' | 'advanced' | 'expert' | null
          contribution_points?: number
          matchas_added?: number
          reviews_written?: number
          helpful_votes_received?: number
          badges?: string[]
          collection?: Json
          wishlist?: Json
          email_notifications?: boolean
          profile_public?: boolean
        }
      }
      cultivar_info: {
        Row: {
          id: string
          created_at: string
          cultivar_slug: string
          cultivar_name: string
          origin_country: string | null
          description: string | null
          flavor_notes: string | null
          history: string | null
          image_url: string | null
          matcha_count: number
        }
        Insert: {
          id?: string
          created_at?: string
          cultivar_slug: string
          cultivar_name: string
          origin_country?: string | null
          description?: string | null
          flavor_notes?: string | null
          history?: string | null
          image_url?: string | null
          matcha_count?: number
        }
        Update: {
          id?: string
          created_at?: string
          cultivar_slug?: string
          cultivar_name?: string
          origin_country?: string | null
          description?: string | null
          flavor_notes?: string | null
          history?: string | null
          image_url?: string | null
          matcha_count?: number
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}