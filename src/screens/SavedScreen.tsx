import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSaved } from '../store';
import { Book, coverUrl } from '../types';
import { Cover } from '../components/Cover';

export default function SavedScreen() {
  const navigation = useNavigation<any>();
  const { saved, ready } = useSaved();

  if (!ready) return null;

  if (saved.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.muted}>Henüz kaydettiğiniz bir kitap yok.</Text>
      </View>
    );
  }

  return (
    <FlatList
      style={styles.container}
      data={saved}
      keyExtractor={(item: Book) => item.key}
      ListHeaderComponent={
        <Text style={styles.count}>{`${saved.length} kayıtlı kitap`}</Text>
      }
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
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  muted: { color: '#666', textAlign: 'center' },
  count: { padding: 12, color: '#666' },
  row: {
    flexDirection: 'row',
    padding: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ddd',
  },
  rowText: { flex: 1, marginLeft: 12, justifyContent: 'center' },
  title: { fontSize: 16, fontWeight: '600' },
  author: { marginTop: 4, color: '#666' },
});
