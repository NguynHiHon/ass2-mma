import React, { useEffect, useRef, useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function SearchBar({ value, onChangeText, placeholder = 'Search...', debounce = 400, onClear }) {
  const [local, setLocal] = useState(value || '');
  const timerRef = useRef(null);

  useEffect(() => {
    setLocal(value || '');
  }, [value]);

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      onChangeText && onChangeText(local);
    }, debounce);
    return () => timerRef.current && clearTimeout(timerRef.current);
  }, [local, debounce, onChangeText]);

  return (
    <View style={styles.container}>
      <TextInput
        value={local}
        onChangeText={setLocal}
        placeholder={placeholder}
        style={styles.input}
        clearButtonMode="while-editing"
      />
      {local?.length ? (
        <TouchableOpacity
          accessibilityRole="button"
          onPress={() => {
            setLocal('');
            onClear && onClear();
            onChangeText && onChangeText('');
          }}
          style={styles.clearBtn}
        >
          <Text style={styles.clearText}>×</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 8,
    margin: 12,
  },
  input: { flex: 1, height: 40 },
  clearBtn: { paddingHorizontal: 8, paddingVertical: 4 },
  clearText: { fontSize: 20, color: '#666' },
});
