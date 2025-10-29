import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function QuantitySelector({ value = 1, onChange }) {
  const dec = () => onChange && onChange(Math.max(1, (value || 1) - 1));
  const inc = () => onChange && onChange((value || 1) + 1);
  return (
    <View style={styles.row}>
      <TouchableOpacity style={styles.btn} onPress={dec}>
        <Text style={styles.btnText}>-</Text>
      </TouchableOpacity>
      <Text style={styles.value}>{value}</Text>
      <TouchableOpacity style={styles.btn} onPress={inc}>
        <Text style={styles.btnText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  btn: {
    width: 28,
    height: 28,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#eee',
  },
  btnText: { fontSize: 16, fontWeight: '700' },
  value: { minWidth: 24, textAlign: 'center' },
});
