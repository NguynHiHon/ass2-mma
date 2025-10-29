import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import QuantitySelector from './QuantitySelector';

export default function ProductCard({ product, onPress, onAdd, quantity = 1, onChangeQuantity }) {
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress && onPress(product)}>
      <Image
        source={{ uri: product.thumbnail || product.images?.[0] }}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>{product.title}</Text>
        <Text style={styles.price}>${product.price}</Text>
        <View style={styles.actionsRow}>
          <QuantitySelector
            value={quantity}
            onChange={(val) => onChangeQuantity && onChangeQuantity(Math.max(1, val || 1))}
          />
          <TouchableOpacity style={styles.addBtn} onPress={() => onAdd && onAdd(product, Math.max(1, quantity || 1))}>
            <Text style={styles.addText}>Add to Cart</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#eee',
    overflow: 'hidden',
    marginHorizontal: 12,
    marginVertical: 8,
  },
  image: { width: 120, height: 120, backgroundColor: '#f2f2f2' },
  info: { flex: 1, padding: 10, justifyContent: 'space-between' },
  title: { fontSize: 14, fontWeight: '600', color: '#222' },
  price: { marginTop: 6, fontSize: 16, fontWeight: '700', color: '#0c7' },
  actionsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  addBtn: {
    marginTop: 10,
    alignSelf: 'flex-start',
    backgroundColor: '#007aff',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  addText: { color: '#fff', fontWeight: '600' },
});
