# FePo

Fenerbahçe taraftarları için kulüp haberleri ve sohbeti tek yerde toplayan sade bir sosyal alan. Bu ilk sürüm arayüz iskeletidir: akış, gönderi kartları, yazma kutusu, profil ve gezinme hazırdır. Kimlik doğrulama, veritabanı ve gerçek haber kaynağı henüz yoktur.

Arayüz dili Türkçedir. Veriler `src/data/mock.ts` içindeki örnek içerikten gelir.

## Çalıştırma

```bash
npm install
npm run dev
```

Tarayıcıda [http://localhost:3000](http://localhost:3000) adresini açın.

Üretim derlemesi:

```bash
npm run build
npm start
```

## Yapı

- `src/app` — sayfalar: ana akış, keşfet, profil, gönderi
- `src/components` — kart, yazma kutusu, menü ve profil parçaları
- `src/types/social.ts` — gönderi ve yazar tipleri
- `src/data/mock.ts` — örnek içerik
- `src/data/repository.ts` — veri okuma katmanı; sonra API veya veritabanına bağlanabilir

## Sınırlar

- Gönderi yazma kutusu yalnızca tarayıcı oturumunda çalışır.
- Beğeni ve yeniden paylaşım sayıları kalıcı değildir.
- Görseller yer tutucudur.
- FePo Haber örnek bir hesaptır; resmi kulüp hesabı değildir.
