import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { Book, parseBooks } from './types';

// Veri uygulama açılışında bir kez çekilir; ekran geçişlerinde yinelenmez.
const BOOKS_URL = 'https://openlibrary.org/subjects/history.json?limit=30';
const SAVED_KEY = 'kitap-rafi-saved-v1';

type BooksState = {
  books: Book[];
  loading: boolean;
  error: string | null;
};

type SavedState = {
  saved: Book[];
  ready: boolean;
  isSaved: (key: string) => boolean;
  toggleSaved: (book: Book) => void;
};

const BooksContext = createContext<BooksState>({ books: [], loading: true, error: null });
const SavedContext = createContext<SavedState | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [saved, setSaved] = useState<Book[]>([]);
  const [ready, setReady] = useState(false);

  // Liste verisi: tek sefer çekilir.
  useEffect(() => {
    let active = true;
    fetch(BOOKS_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`Sunucu hatası: ${res.status}`);
        return res.json();
      })
      .then((json) => {
        if (active) setBooks(parseBooks(json));
      })
      .catch((e) => {
        if (active) setError(e?.message ?? 'Veri alınamadı');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  // Kaydedilenler: uygulama açılınca depolamadan okunur.
  useEffect(() => {
    AsyncStorage.getItem(SAVED_KEY)
      .then((raw) => {
        if (raw) setSaved(JSON.parse(raw));
      })
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  // Her değişiklikte depolamaya yazılır (okuma tamamlanmadan yazılmaz).
  useEffect(() => {
    if (ready) AsyncStorage.setItem(SAVED_KEY, JSON.stringify(saved)).catch(() => {});
  }, [saved, ready]);

  const isSaved = useCallback((key: string) => saved.some((b) => b.key === key), [saved]);

  const toggleSaved = useCallback((book: Book) => {
    setSaved((prev) =>
      prev.some((b) => b.key === book.key)
        ? prev.filter((b) => b.key !== book.key)
        : [...prev, book]
    );
  }, []);

  const booksValue = useMemo(() => ({ books, loading, error }), [books, loading, error]);
  const savedValue = useMemo(
    () => ({ saved, ready, isSaved, toggleSaved }),
    [saved, ready, isSaved, toggleSaved]
  );

  return (
    <BooksContext.Provider value={booksValue}>
      <SavedContext.Provider value={savedValue}>{children}</SavedContext.Provider>
    </BooksContext.Provider>
  );
}

export function useBooks(): BooksState {
  return useContext(BooksContext);
}

export function useSaved(): SavedState {
  const ctx = useContext(SavedContext);
  if (!ctx) throw new Error('useSaved, StoreProvider içinde kullanılmalı');
  return ctx;
}
