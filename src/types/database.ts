export interface Database {
  public: {
    Tables: {
      categories: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          description?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          description?: string;
          created_at?: string;
        };
      };
      products: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string;
          price: number;
          image_url: string;
          category_id: string | null;
          featured: boolean;
          in_stock: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          description?: string;
          price: number;
          image_url: string;
          category_id?: string | null;
          featured?: boolean;
          in_stock?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          description?: string;
          price?: number;
          image_url?: string;
          category_id?: string | null;
          featured?: boolean;
          in_stock?: boolean;
          created_at?: string;
        };
      };
      store_settings: {
        Row: {
          id: string;
          whatsapp_number: string;
          store_name: string;
          store_description: string;
          contact_email: string;
          contact_address: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          whatsapp_number: string;
          store_name: string;
          store_description?: string;
          contact_email?: string;
          contact_address?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          whatsapp_number?: string;
          store_name?: string;
          store_description?: string;
          contact_email?: string;
          contact_address?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
}

export type Product = Database['public']['Tables']['products']['Row'];
export type Category = Database['public']['Tables']['categories']['Row'];
export type StoreSettings = Database['public']['Tables']['store_settings']['Row'];
