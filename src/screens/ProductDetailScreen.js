import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useCart } from '../hooks/useCart';

export default function ProductDetailScreen({ product }) {
  const { addToCart } = useCart();
  if (!product) {
    return (
      <View style={styles.center}> 
        <Text>Product not found.</Text>
      </View>
    );
  }

  const image = product.images?.[0] || product.thumbnail;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {image ? <Image source={{ uri: image }} style={styles.image} resizeMode="cover" /> : null}
      <Text style={styles.title}>{product.title}</Text>
      <Text style={styles.price}>${product.price}</Text>
      <Text style={styles.desc}>{product.description}</Text>

      <TouchableOpacity style={styles.addBtn} onPress={() => addToCart(product, 1)}>
        <Text style={styles.addText}>Add to Cart</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  container: { padding: 16 },
  image: { width: '100%', height: 260, backgroundColor: '#f2f2f2', borderRadius: 8 },
  title: { marginTop: 12, fontSize: 20, fontWeight: '700' },
  price: { marginTop: 6, fontSize: 18, fontWeight: '800', color: '#0c7' },
  desc: { marginTop: 10, color: '#444', lineHeight: 20 },
  addBtn: { marginTop: 16, backgroundColor: '#007aff', paddingVertical: 10, borderRadius: 8, alignItems: 'center' },
  addText: { color: '#fff', fontWeight: '700' },
});
