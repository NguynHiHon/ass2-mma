import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function PriceSummary({ totalCount, totalPrice }) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.line}>Items: <Text style={styles.strong}>{totalCount}</Text></Text>
      <Text style={styles.line}>Total: <Text style={styles.total}>${totalPrice.toFixed(2)}</Text></Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    padding: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#eee',
    backgroundColor: '#fafafa',
  },
  line: { fontSize: 16, marginVertical: 4 },
  strong: { fontWeight: '700' },
  total: { fontWeight: '800', color: '#0c7' },
});
