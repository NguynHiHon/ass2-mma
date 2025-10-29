import { StatusBar } from 'expo-status-bar';
import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView } from 'react-native';
import { CartProvider } from './src/context/CartContext';
import { useCart } from './src/hooks/useCart';
import ProductListScreen from './src/screens/ProductListScreen';
import ProductDetailScreen from './src/screens/ProductDetailScreen';
import CartScreen from './src/screens/CartScreen';

function Header({ title, canGoBack, onBack, onGoCart }) {
  const { items } = useCart();
  return (
    <View style={styles.header}>
      <View style={styles.headerLeft}>
        {canGoBack ? (
          <TouchableOpacity onPress={onBack} style={styles.headerBtn}>
            <Text style={styles.headerBtnText}>{'< Back'}</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.headerBtn} />
        )}
      </View>
      <Text style={styles.headerTitle} numberOfLines={1}>
        {title}
      </Text>
      <TouchableOpacity onPress={onGoCart} style={[styles.headerBtn, styles.headerRight]}>
        <Text style={styles.headerBtnText}>Cart ({items.length})</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function App() {
  const [stack, setStack] = useState([{ name: 'Products', params: undefined }]);
  const current = stack[stack.length - 1];

  const navigate = (name, params) => setStack((s) => [...s, { name, params }]);
  const goBack = () => setStack((s) => (s.length > 1 ? s.slice(0, -1) : s));
  const goCart = () => navigate('Cart');

  const screenTitle = useMemo(() => {
    switch (current.name) {
      case 'Products':
        return 'Products';
      case 'ProductDetail':
        return 'Product Detail';
      case 'Cart':
        return 'Your Cart';
      default:
        return 'E-Commerce';
    }
  }, [current.name]);

  return (
    <CartProvider>
      <View style={styles.container}>
        {/* Safe area to avoid iPhone notch overlapping header buttons */}
        <SafeAreaView style={styles.safeArea}>
          <Header title={screenTitle} canGoBack={stack.length > 1} onBack={goBack} onGoCart={goCart} />
        </SafeAreaView>
        <View style={styles.content}>
          {current.name === 'Products' && (
            <ProductListScreen onOpenDetail={(product) => navigate('ProductDetail', { product })} />
          )}
          {current.name === 'ProductDetail' && (
            <ProductDetailScreen product={current.params?.product} />
          )}
          {current.name === 'Cart' && (
            <CartScreen onContinueShopping={() => setStack([{ name: 'Products' }])} />
          )}
        </View>
        <StatusBar style="auto" />
      </View>
    </CartProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  safeArea: { backgroundColor: '#fdfdfd' },
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ddd',
    backgroundColor: '#fdfdfd',
  },
  headerLeft: { width: 80 },
  headerRight: {},
  headerTitle: { fontSize: 18, fontWeight: '600' },
  headerBtn: { paddingVertical: 8, paddingHorizontal: 8 },
  headerBtnText: { color: '#007aff', fontWeight: '600' },
  content: { flex: 1 },
});
