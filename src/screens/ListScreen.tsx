import { useNavigation } from '@react-navigation/native';
import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useBooks } from '../store';
import { Book, coverUrl } from '../types';

export default function ListScreen() {
  const navigation = useNavigation<any>();
  const { books, loading, error } = useBooks();
  const [query, setQuery] = useState('');

  // Büyük/küçük harf duyarsız arama (başlık ve yazar).
  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr-TR');
    if (!q) return books;
    return books.filter(
      (b) =>
        b.title.toLocaleLowerCase('tr-TR').includes(q) ||
        b.authorName.toLocaleLowerCase('tr-TR').includes(q)
    );
  }, [books, query]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.muted}>Kitaplar yükleniyor...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Veri alınamadı: {error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Kitap veya yazar ara"
        value={query}
        onChangeText={setQuery}
        autoCorrect={false}
        clearButtonMode="while-editing"
      />

      <Text style={styles.count}>
        {filtered.length === 0 ? 'Sonuç bulunamadı' : `${filtered.length} kayıt`}
      </Text>

      <FlatList
        data={filtered}
        keyExtractor={(item: Book) => item.key}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.row}
            onPress={() => navigation.navigate('Detay', { book: item })}
          >
            <Cover uri={coverUrl(item.coverId)} />
            <View style={styles.rowText}>
              <Text style={styles.title} numberOfLines={2}>
                {item.title}
              </Text>
              <Text style={styles.author} numberOfLines={1}>
                {item.authorName}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

export function Cover({ uri }: { uri: string | null }) {
  if (!uri) {
    return (
      <View style={[styles.cover, styles.coverPlaceholder]}>
        <Text style={styles.placeholderText}>Kapak yok</Text>
      </View>
    );
  }
  return <Image source={{ uri }} style={styles.cover} resizeMode="cover" />;
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12, backgroundColor: '#fff' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 12 },
  muted: { color: '#666' },
  error: { color: '#b00020', textAlign: 'center' },
  search: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  count: { marginVertical: 8, color: '#555' },
  row: {
    flexDirection: 'row',
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ddd',
  },
  rowText: { flex: 1, marginLeft: 12, justifyContent: 'center' },
  title: { fontSize: 16, fontWeight: '600' },
  author: { marginTop: 4, color: '#666' },
  cover: { width: 60, height: 90, borderRadius: 4, backgroundColor: '#eee' },
  coverPlaceholder: { alignItems: 'center', justifyContent: 'center' },
  placeholderText: { fontSize: 10, color: '#888' },
});
