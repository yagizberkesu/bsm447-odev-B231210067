import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

// Kitap kapağı. Adres yoksa (cover_id yok) yer tutucu gösterilir.
export function Cover({ uri }: { uri: string | null }) {
  if (!uri) {
    return (
      <View
        style={[styles.cover, styles.coverPlaceholder]}
        accessible
        accessibilityLabel="Kapak yok"
      >
        <Text style={styles.placeholderText}>Kapak yok</Text>
      </View>
    );
  }
  return (
    <Image
      source={{ uri }}
      style={styles.cover}
      resizeMode="cover"
      accessibilityRole="image"
      accessibilityLabel="Kitap kapağı"
    />
  );
}

const styles = StyleSheet.create({
  cover: { width: 60, height: 90, borderRadius: 4, backgroundColor: '#eee' },
  coverPlaceholder: { alignItems: 'center', justifyContent: 'center' },
  placeholderText: { fontSize: 10, color: '#888' },
});
