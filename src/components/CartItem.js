import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

export default function CartItem({ item, onIncrement, onDecrement, onRemove }) {
  return (
    <View style={styles.row}>
      <Image source={{ uri: item.thumbnail }} style={styles.thumb} />
      <View style={{ flex: 1 }}>
        <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.price}>${item.price}</Text>
        <View style={styles.controls}>
          <TouchableOpacity style={styles.qtyBtn} onPress={() => onDecrement && onDecrement(item.id)}>
            <Text style={styles.qtyText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.qtyValue}>{item.qty}</Text>
          <TouchableOpacity style={styles.qtyBtn} onPress={() => onIncrement && onIncrement(item.id)}>
            <Text style={styles.qtyText}>+</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.removeBtn} onPress={() => onRemove && onRemove(item.id)}>
            <Text style={styles.removeText}>Remove</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#eee',
    borderRadius: 8,
    marginHorizontal: 12,
    marginVertical: 8,
    overflow: 'hidden',
    padding: 10,
  },
  thumb: { width: 80, height: 80, marginRight: 10, backgroundColor: '#f2f2f2' },
  title: { fontSize: 14, fontWeight: '600', color: '#222' },
  price: { marginTop: 4, fontWeight: '700', color: '#0c7' },
  controls: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  qtyBtn: {
    width: 28,
    height: 28,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#eee',
  },
  qtyText: { fontSize: 16, fontWeight: '700' },
  qtyValue: { marginHorizontal: 10, minWidth: 24, textAlign: 'center' },
  removeBtn: { marginLeft: 16 },
  removeText: { color: '#c00', fontWeight: '600' },
});
