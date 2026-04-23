export interface ProductVariant {
  id: string;
  label: string;
  sku?: string;
  inStock?: boolean;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductDocument {
  title: string;
  url: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  brand?: string;
  description: string;
  shortDesc: string;
  image: string;
  variants: ProductVariant[];
  specs?: ProductSpec[];
  documents?: ProductDocument[];
  unit: string; // "ролна", "кг", "пакет"
  minOrder?: string;
  tags?: string[];
  featured?: boolean;
  isCatalog?: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDesc: string;
  icon: string;
  image: string;
  color: string;
  productCount?: number;
}

export interface ContactRequest {
  name: string;
  phone: string;
  email?: string;
  product?: string;
  quantity?: string;
  message?: string;
}
