import React from 'react';
import { View, FlatList, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useCart } from '../hooks/useCart';
import CartItem from '../components/CartItem';
import PriceSummary from '../components/PriceSummary';
import EmptyState from '../components/EmptyState';

export default function CartScreen({ onContinueShopping }) {
  const { items, totalCount, totalPrice, increment, decrement, removeFromCart, clear } = useCart();

  return (
    <View style={{ flex: 1 }}>
      {items.length === 0 ? (
        <EmptyState message="Your cart is empty" />
      ) : (
        <FlatList
          data={items}
          keyExtractor={(it) => String(it.id)}
          renderItem={({ item }) => (
            <CartItem
              item={item}
              onIncrement={increment}
              onDecrement={decrement}
              onRemove={removeFromCart}
            />
          )}
        />
      )}

  {/* Show distinct item lines as count, per user's preference */}
  <PriceSummary totalCount={items.length} totalPrice={totalPrice} />

      <View style={styles.actions}>
        <TouchableOpacity style={[styles.btn, styles.secondary]} onPress={onContinueShopping}>
          <Text style={styles.secondaryText}>Continue Shopping</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.btn, styles.danger]} onPress={clear}>
          <Text style={styles.btnText}>Clear Cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  actions: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 12,
    paddingBottom: 16,
    paddingTop: 8,
  },
  btn: { flex: 1, paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '700' },
  secondary: { backgroundColor: '#eee' },
  secondaryText: { color: '#333', fontWeight: '700' },
  danger: { backgroundColor: '#c00' },
});
