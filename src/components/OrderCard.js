import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function OrderCard({ order, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress && onPress(order)}>
      <View style={styles.row}>
        <Text style={styles.title}>Order #{order.id}</Text>
        <Text style={styles.badge}>{order.totalProducts} items</Text>
      </View>
      <Text style={styles.total}>Total: ${order.discountedTotal ?? order.total}</Text>
      {order.userId ? <Text style={styles.meta}>User: {order.userId}</Text> : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#eee',
    padding: 12,
    marginHorizontal: 12,
    marginVertical: 8,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 16, fontWeight: '700', color: '#222' },
  badge: { backgroundColor: '#eef', color: '#335', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  total: { marginTop: 8, fontSize: 16, fontWeight: '700', color: '#0c7' },
  meta: { marginTop: 4, color: '#666' },
});
