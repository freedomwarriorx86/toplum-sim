# Mağazalara yayın rehberi

Durum (11 Aralık 2026): Android paketi imzalı ve yüklemeye hazır. iOS projesi hazır ama derlemek için Mac gerekir.
Metinler ve form cevapları: [`store/LISTING.md`](store/LISTING.md). Görseller: `store/`.

## Hazır olanlar

| Ne | Nerede |
|---|---|
| İmzalı Android paketi (Play'e yüklenecek) | `dist/release/toplum-simulasyonu-1.0.0-3.aab` |
| İmzalı Android APK (elden dağıtım / test) | `dist/release/toplum-simulasyonu-1.0.0-3.apk` |
| Yükleme anahtarı ve parolası | `~/keys/toplum-sim/` (depoda değil, **yedekle**) |
| iOS Xcode projesi | `ios/App/App.xcodeproj` |
| Ekran görüntüleri | `store/android/` (1080×2160), `store/ios/` (1320×2868, 6,9 inç) |
| Play öne çıkan görsel, 512 px ikon | `store/feature-graphic.png`, `store/icon-512.png` |
| Gizlilik politikası, kullanım koşulları, lisanslar | https://freedomwarriorx86.github.io/toplum-sim/privacy.html, `terms.html`, `licenses.html` |
| Hukuki durum ve yapılacaklar | [`LEGAL.md`](LEGAL.md) |
| Sürüm kapısı | `version.json` (aşağıda) |

## Google Play

1. https://play.google.com/console adresinde geliştirici hesabı aç (25 $ bir kerelik, kimlik doğrulaması birkaç gün sürebilir).
2. "Uygulama oluştur": ad Toplum Simülasyonu, dil Türkçe, tür Oyun, ücretsiz.
3. "Uygulama içeriği" bölümündeki formları `store/LISTING.md` içindeki cevaplarla doldur: gizlilik politikası, veri güvenliği, reklamlar, içerik derecelendirmesi, hedef kitle.
4. "Mağaza girişi": metinleri yapıştır, `store/icon-512.png`, `store/feature-graphic.png` ve `store/android/` altındaki görüntüleri yükle.
5. "Test > Kapalı test": yeni sürüm oluştur, `.aab` dosyasını yükle. İlk yüklemede "Play Uygulama İmzalama"yı kabul et.
6. **Kişisel hesaplar için zorunlu:** en az 12 test kullanıcısını e-postalarıyla ekle, katılım bağlantısını gönder; 14 gün boyunca kayıtlı kalmaları gerekir. Sonra "Üretim erişimi için başvur".
7. Onay gelince üretim sürümünü yayınla.

## App Store

Bir Mac ve Apple Developer Program üyeliği (yılda 99 $) gerekir.

1. Mac'te depoyu çek, `npm ci && npm run sync:ios`, sonra `npx cap open ios`.
2. Xcode'da App hedefi > Signing & Capabilities: kendi takımını (Team) seç. Bundle ID `io.github.freedomwarriorx86.toplumsim`.
3. https://appstoreconnect.apple.com üzerinde yeni uygulama oluştur (aynı Bundle ID, birincil dil Türkçe).
4. Xcode: Product > Archive > Distribute App > App Store Connect.
5. App Store Connect'te metinleri, `store/ios/` görüntülerini, gizlilik cevaplarını ve inceleme notunu (`store/LISTING.md`) gir, incelemeye gönder.
6. Yayınlanınca uygulamanın App Store adresini `version.json` içindeki `store.ios` alanına yaz.

Uygulama yalnızca iPhone için ayarlı (iPad ekran görüntüsü gerekmez), yalnızca dikey çalışır.
Apple, yalnızca web sayfası gösteren uygulamaları reddedebilir (kural 4.2). İnceleme notunda yerel özellikler (titreşim, paylaşım, ekranı açık tutma) belirtildi.

## Yeni sürüm çıkarmak

1. `index.html` içindeki `APP_BUILD` değerini, `android/app/build.gradle` içindeki `versionCode` / `versionName` değerlerini ve Xcode'daki sürüm/derleme numarasını artır.
2. `npm run release:android` (JDK 21 ve Android SDK ile). Çıktı: `android/app/build/outputs/bundle/release/app-release.aab`.
3. Kurallar eski sürümle uyumsuz hâle geldiyse, yeni sürüm **mağazalarda yayınlandıktan sonra** `version.json` içindeki `min` değerini yeni `APP_BUILD` değerine çek. Eski sürümdeki oyuncular açılışta "güncelle" ekranını görür.

## Yayından önce kapatılması gerekenler

- **Veritabanı güvenliği:** RLS kuralları hâlâ herkese açık. Uygulamadaki açık anahtarla herkes oyun durumunu değiştirebilir, liderlik tablosuna sahte kayıt yazabilir. Sıkılaştırmak için Supabase erişim token'ı gerekir.
- **Destek e-postası:** iki mağaza da herkese açık bir iletişim e-postası ister. Gizlilik sayfasında şu an yalnızca GitHub bağlantısı var; e-posta belli olunca oraya da eklenmeli.
- **Gerçek cihaz testi:** uygulama şimdiye dek yalnızca emülatörde denendi; iOS sürümü hiç çalıştırılmadı.
- **Supabase ücretsiz plan:** proje bir hafta istek almazsa duraklar. `.github/workflows/keepalive.yml` günde bir kez istek atar; kalıcı çözüm ücretli plandır.
