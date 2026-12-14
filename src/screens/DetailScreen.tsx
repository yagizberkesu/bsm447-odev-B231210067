import { RouteProp, useRoute } from '@react-navigation/native';
import React from 'react';
import { Button, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSaved } from '../store';
import { RootStackParamList, coverUrl } from '../types';
import { Cover } from '../components/Cover';

// Bu yıldan önce ilk yayımlanan kitaplar "Klasik" olarak işaretlenir.
const KLASIK_YIL_SINIRI = 1950;

export default function DetailScreen() {
  const route = useRoute<RouteProp<RootStackParamList, 'Detay'>>();
  const { book } = route.params;
  const { isSaved, toggleSaved } = useSaved();
  const saved = isSaved(book.key);
  const classic =
    book.firstPublishYear !== null && book.firstPublishYear < KLASIK_YIL_SINIRI;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Cover uri={coverUrl(book.coverId)} />
      <Text style={styles.title}>{book.title}</Text>
      <Text style={styles.author}>{book.authorName}</Text>

      {classic && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Klasik</Text>
        </View>
      )}

      <View style={styles.infoBlock}>
        <Text style={styles.label}>İlk yayın yılı</Text>
        <Text style={styles.value}>{book.firstPublishYear ?? 'Bilinmiyor'}</Text>

        <Text style={styles.label}>Baskı sayısı</Text>
        <Text style={styles.value}>{book.editionCount ?? 'Bilinmiyor'}</Text>

        <Text style={styles.label}>Konular</Text>
        {book.subjects.length > 0 ? (
          <View style={styles.chips}>
            {book.subjects.map((s) => (
              <Text key={s} style={styles.chip}>
                {s}
              </Text>
            ))}
          </View>
        ) : (
          <Text style={styles.value}>Konu bilgisi yok</Text>
        )}
      </View>

      <Button
        title={saved ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        onPress={() => toggleSaved(book)}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, alignItems: 'center', gap: 8, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: '700', textAlign: 'center', marginTop: 12 },
  author: { fontSize: 16, color: '#666', textAlign: 'center' },
  badge: {
    marginTop: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: '#8d6e63',
  },
  badgeText: { color: '#fff', fontWeight: '600' },
  infoBlock: { alignSelf: 'stretch', marginVertical: 16, gap: 4 },
  label: { fontSize: 13, color: '#888', marginTop: 8 },
  value: { fontSize: 16 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 4 },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: '#eee',
    fontSize: 13,
  },
});
