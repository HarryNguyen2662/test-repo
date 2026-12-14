
export interface CartItem {
  title: string;
  size: string;
  price: string;
}

export interface products {
  id: string;
  title: string;
  handle: string;
  body_html: string;
  published_at: string;
  created_at: string;
  updated_at: string;
  vendor: string;
  product_type: string;
  tags: string[];
  variants: { id: number; title: string; price: string; available: boolean }[];
  images: { src: string }[];
}