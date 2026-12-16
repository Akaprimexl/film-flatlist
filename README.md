# StateEvents - Film arxivi

Expo Router ilə hazırlanmış React Native film siyahısı. Əsas ekran PDF-dəki FlatList tapşırıqlarını yerinə yetirir:

- TypeScript ilə `Film` tipi və 10 filmlik ilkin massiv.
- `FlatList`, `renderItem`, `keyExtractor`, siyahı başlığı, film sayı və ayırıcı xətt.
- Film şəkilləri internetdən yüklənir.
- 2000-ci ildən əvvəl çıxan filmlərin ili fərqli rəngdə göstərilir.
- Siyahını boşaltmaq və boş vəziyyətdən bərpa etmək mümkündür.

## Demo

![Film arxivi demo](assets/film-arxivi-demo.gif)

GIF-də siyahının sürüşməsi və boş vəziyyətdən bərpası göstərilir.

## Başlatmaq

```bash
npx expo start
```

Layihə qovluğundan `npx expo start --web` ilə brauzer versiyasını da başlada bilərsiniz. Poster şəkilləri üçün internet bağlantısı lazımdır.
