const BASE = 'https://dummyjson.com';

export async function fetchCarts({ limit = 20, skip = 0 } = {}) {
  const res = await fetch(`${BASE}/carts?limit=${limit}&skip=${skip}`);
  if (!res.ok) throw new Error('Failed to fetch carts');
  const json = await res.json();
  const items = (json.carts || []).map((c) => ({
    id: c.id,
    userId: c.userId,
    totalProducts: c.totalProducts,
    total: c.total,
    discountedTotal: c.discountedTotal,
    products: c.products || [], // each: { id, title, price, quantity, total, discountPercentage, discountedPrice }
  }));
  return { items, total: json.total || items.length };
}

export async function fetchCartById(id) {
  const res = await fetch(`${BASE}/carts/${id}`);
  if (!res.ok) throw new Error('Failed to fetch cart');
  const c = await res.json();
  return {
    id: c.id,
    userId: c.userId,
    totalProducts: c.totalProducts,
    total: c.total,
    discountedTotal: c.discountedTotal,
    products: c.products || [],
  };
}
