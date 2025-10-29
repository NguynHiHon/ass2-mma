import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View, FlatList, RefreshControl } from 'react-native';
import SearchBar from '../components/SearchBar';
import ProductCard from '../components/ProductCard';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';
import LoadingOverlay from '../components/LoadingOverlay';
import { fetchProducts, searchProducts } from '../api/products';
import { useCart } from '../hooks/useCart';

const LIMIT = 20;

export default function ProductListScreen({ onOpenDetail }) {
  const { addToCart } = useCart();
  const [items, setItems] = useState([]);
  const [quantities, setQuantities] = useState({}); // per-product quantity before add
  const [total, setTotal] = useState(0);
  const [skip, setSkip] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const abortRef = useRef({ id: 0 });

  const hasMore = useMemo(() => items.length < total, [items.length, total]);

  const load = useCallback(async ({ reset = false } = {}) => {
    try {
      setError(null);
      if (reset) {
        setLoading(true);
      }
      const currentId = ++abortRef.current.id;
      const currentSkip = reset ? 0 : skip;
      const fn = searchTerm ? searchProducts : fetchProducts;
      const res = await fn({ q: searchTerm, limit: LIMIT, skip: currentSkip });
      if (currentId !== abortRef.current.id) return; // stale
      setTotal(res.total);
      setItems((prev) => (reset ? res.items : [...prev, ...res.items]));
      setSkip(currentSkip + LIMIT);
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [searchTerm, skip]);

  useEffect(() => {
    // first load
    load({ reset: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    // when searchTerm changes, reset list
    setSkip(0);
    setItems([]);
    setTotal(0);
    load({ reset: true });
  }, [searchTerm]);

  const onEndReached = useCallback(() => {
    if (loading || !hasMore) return;
    load();
  }, [loading, hasMore, load]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setSkip(0);
    setItems([]);
    setTotal(0);
    load({ reset: true });
  }, [load]);

  return (
    <View style={{ flex: 1 }}>
      <SearchBar value={searchTerm} onChangeText={setSearchTerm} placeholder="Search products..." />

      {error ? (
        <ErrorState message={String(error?.message || error)} onRetry={() => load({ reset: true })} />
      ) : (
        <FlatList
          data={items}
          keyExtractor={(it) => String(it.id)}
          renderItem={({ item }) => {
            const qty = quantities[item.id] ?? 1;
            return (
              <ProductCard
                product={item}
                onPress={onOpenDetail}
                quantity={qty}
                onChangeQuantity={(v) => setQuantities((prev) => ({ ...prev, [item.id]: Math.max(1, v || 1) }))}
                onAdd={(p, count) => addToCart(p, Math.max(1, count || qty))}
              />
            );
          }}
          onEndReachedThreshold={0.5}
          onEndReached={onEndReached}
          ListEmptyComponent={!loading ? <EmptyState message="No products" /> : null}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        />
      )}

      <LoadingOverlay visible={loading && items.length === 0} />
    </View>
  );
}
