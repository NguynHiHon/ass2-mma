// Simple API client for DummyJSON products
// Keep it fetch-only to work on Expo Web and Snack

const BASE = 'https://dummyjson.com';

export async function fetchProducts({ limit = 20, skip = 0 } = {}) {
  const res = await fetch(`${BASE}/products?limit=${limit}&skip=${skip}`);
  if (!res.ok) throw new Error('Failed to fetch products');
  const json = await res.json();
  // map to a unified shape
  const items = (json.products || []).map((p) => ({
    id: p.id,
    title: p.title,
    price: p.price,
    description: p.description,
    images: p.images || [],
    thumbnail: p.thumbnail || (p.images && p.images[0]) || '',
  }));
  return { items, total: json.total || items.length };
}

export async function searchProducts({ q, limit = 20, skip = 0 }) {
  const query = encodeURIComponent(q || '');
  const res = await fetch(`${BASE}/products/search?q=${query}&limit=${limit}&skip=${skip}`);
  if (!res.ok) throw new Error('Failed to search products');
  const json = await res.json();
  const items = (json.products || []).map((p) => ({
    id: p.id,
    title: p.title,
    price: p.price,
    description: p.description,
    images: p.images || [],
    thumbnail: p.thumbnail || (p.images && p.images[0]) || '',
  }));
  return { items, total: json.total || items.length };
}

export async function fetchProductById(id) {
  const res = await fetch(`${BASE}/products/${id}`);
  if (!res.ok) throw new Error('Failed to fetch product');
  const p = await res.json();
  return {
    id: p.id,
    title: p.title,
    price: p.price,
    description: p.description,
    images: p.images || [],
    thumbnail: p.thumbnail || (p.images && p.images[0]) || '',
  };
}
