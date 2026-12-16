# Kitap Rafı

BSM447 Mobil Uygulama Geliştirme dönem ödevi. React Native + Expo ile yazılmış, üç ekranlı bir uygulama.

## Künye

| Alan | Değer |
|---|---|
| Öğrenci no | B231210067 |
| Konu | K05 - Kitap Rafı (Open Library) |
| Varyant | b - Tarih (`https://openlibrary.org/subjects/history.json?limit=30`) |
| Ek kural | 3 - Kayıt sayısı ve "Sonuç bulunamadı" |
| Kalıcı veri yöntemi | AsyncStorage |

## Ekranlar

- **Liste** (alt sekme): Open Library'den gelen kitapları `FlatList` ile listeler. Üstteki arama kutusu başlık ve yazara göre büyük/küçük harf duyarsız süzer. Listenin üstünde "N kayıt" yazar; sonuç yoksa "Sonuç bulunamadı" gösterilir.
- **Detay** (Stack): Seçilen kitabın ilk yayın yılı, baskı sayısı ve ilk 5 konusunu gösterir. 1950 öncesi yayınlananlara "Klasik" rozeti verilir. "Kaydet / Kaydedilenlerden çıkar" düğmesi kaydı ekler veya çıkarır. Kitap bilgisi `route.params` ile gelir.
- **Kaydedilenler** (alt sekme): Kaydedilen kitaplar AsyncStorage'da tutulur; uygulama kapatılıp açılsa da yerinde durur.

## Teknik notlar

- Veri uygulama açılışında bir kez çekilir (`src/store.tsx`), ekran geçişlerinde yinelenmez.
- Kapak adresi: `https://covers.openlibrary.org/b/id/${cover_id}-M.jpg`; `cover_id` yoksa yer tutucu gösterilir.
- Liste anahtarı: Open Library `key` alanı.

## Çalıştırma

```bash
npm install
npx expo start
```

Telefonda Expo Go ile açmak için terminaldeki QR kodunu tarayın. Telefon ve bilgisayar aynı ağda değilse `npx expo start --tunnel` kullanın.

## Teslim bilgileri

- Ekran görüntüleri (iPhone, Expo Go):

| Liste | Detay | Kaydedilenler |
|---|---|---|
| ![Liste](docs/ekran-goruntuleri/liste.png) | ![Detay](docs/ekran-goruntuleri/detay.png) | ![Kaydedilenler](docs/ekran-goruntuleri/kaydedilenler.png) |

- APK bağlantısı (Expo build sayfası, APK indirme ve QR kodu burada): https://expo.dev/accounts/yagizberkesu/projects/kitap-rafi/builds/a0943e81-a78b-4449-b98a-99f2f0f646d4
- Ekran kaydı (en fazla 1 dakika): [docs/ekran-goruntuleri/ekran-kaydi.mp4](docs/ekran-goruntuleri/ekran-kaydi.mp4)
 