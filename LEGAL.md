# Hukuki durum ve yapılacaklar

Bu dosya bir yol haritasıdır, hukuki danışmanlık değildir. Belgeler özenle hazırlanmış taslaklardır;
uygulamayı mağazalarda yayımlamadan önce bir avukata (tercihen KVKK ve bilişim hukuku bilen) bir kez okutmak iyi olur.

## Hazır olan belgeler

| Belge | Nerede | Neye karşı korur |
|---|---|---|
| Lisans (MIT, 2026-12-18 itibarıyla; geçici, değiştirilecek) | [`LICENSE`](LICENSE) | Herkes kodu, kart metinlerini ve tasarımı telif bildirimini koruyarak kopyalayıp dağıtabilir. MIT ile alınmış kopyalar, lisans sonradan değişse de MIT kalır. |
| Üçüncü taraf bildirimleri | [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md), `vendor/licenses/`, [licenses.html](https://freedomwarriorx86.github.io/toplum-sim/licenses.html) | Kullandığımız yazı tipleri (OFL) ve kütüphanelerin (MIT, Apache) lisans şartlarını yerine getirir. |
| Gizlilik politikası ve KVKK aydınlatma metni (TR + EN) | [privacy.html](https://freedomwarriorx86.github.io/toplum-sim/privacy.html) | KVKK m.10, GDPR m.13, mağaza zorunlulukları. |
| Kullanım koşulları (TR + EN) | [terms.html](https://freedomwarriorx86.github.io/toplum-sim/terms.html) | Kurgusallık beyanı, kullanım kuralları, garanti reddi, sorumluluk sınırı, fikri mülkiyet, uygulanacak hukuk. |
| Uygulama içi onay metni | Giriş ekranı, "Devam et" düğmesinin altı | Koşulların ve yurt dışına veri aktarımının kabulü, 13 yaş beyanı. |
| Kurgusallık uyarısı | Giriş ekranı, ayarlar, kullanım koşulları m.2 | Oyun yolsuzluk ve siyaset temalı olduğu için gerçek kişi/kurumlarla ilişkilendirilme (hakaret, iftira) iddiaları. |
| Oyuncu adı süzgeci | `badName()` (index.html) | Herkese açık liderlik tablosunda küfür ve hakaret; Apple kural 1.2 (kullanıcı içeriği). |

## Çerezler

Çerez bildirimi **gerekmiyor**: oyun çerez kullanmıyor, analiz ya da reklam kodu yok. Yazı tipleri ve kütüphane artık
Google Fonts / CDN yerine kendi sitemizden (`vendor/`) geliyor; sayfa açılışında hiçbir üçüncü tarafa istek gitmiyor.
Yalnızca oyunun çalışması için zorunlu yerel depolama kullanılıyor ve gizlilik politikasının 4. maddesinde tek tek sayılıyor.
İleride analiz (ör. Google Analytics) ya da reklam eklenirse çerez onayı zorunlu hâle gelir.

## Senin yapman gerekenler

1. **Gerçek bir iletişim adresi.** KVKK aydınlatma metninde veri sorumlusunun kimliği ve iletişim bilgisi bulunmalı.
   Şu an yalnızca GitHub kullanıcı adı ve "issues" bağlantısı var. Ad-soyad (ya da şirket unvanı) ve bir e-posta eklenmeli.
   `privacy.html`, `terms.html`, `LICENSE` ve `licenses.html` içinde "freedomwarriorx86" geçen yerler buna göre güncellenir.
2. **Marka.** "Toplum Simülasyonu" adını ve ikonu korumanın tek sağlam yolu marka tescilidir (TÜRKPATENT, 9 ve 41. sınıflar).
   Başvurudan önce aynı ya da benzer adın tescilli olup olmadığına bakılmalı. Tescil yoksa ad üzerinde hakkın zayıftır.
3. **Silme talepleri.** Liderlik tablosundan kayıt silmeyi şu an yalnızca Supabase panelinden sen yapabilirsin
   (`game_results` tablosu). Talep gelirse 30 gün içinde yanıtlanmalı.
4. **VERBİS.** Yıllık çalışan sayısı 50'den az ve mali bilançosu belirlenen eşiğin altında olan, ana faaliyeti özel nitelikli
   veri işlemek olmayan veri sorumluları kayıt yükümlülüğünden muaftır; büyük olasılıkla muafsın. Avukata teyit ettir.
5. **Yurt dışına aktarım.** Veriler Japonya (Supabase) ve ABD'de (GitHub) işleniyor. Metinde açıkça bildiriliyor ve girişte
   kabul alınıyor. KVKK'nın 9. maddesi 2024'te değişti; bu yöntemin yeterli olup olmadığını avukata sor. En sağlam çözüm
   Supabase ile standart sözleşme imzalamak ya da veriyi AB/Türkiye'deki bir bölgeye taşımaktır.
6. **Veritabanı güvenliği.** KVKK m.12 "uygun güvenlik düzeyini" şart koşar. Veritabanı kuralları hâlâ herkese açık
   (README'deki not). Yayından önce kapatılmalı; bunun için yeni bir Supabase erişim token'ı gerekiyor.
7. **Ticari faaliyet.** Oyun ücretsiz ve reklamsız kaldıkça vergi/şirket yükümlülüğü doğmaz. Ücretli hâle gelir ya da reklam
   alırsa şahıs şirketi ya da benzeri bir yapı ve mesafeli satış / ön bilgilendirme metinleri gerekir.
8. **Yaş.** Mağaza formlarında hedef kitleyi 13+ seç. 13 altını seçersen çocuklara özel (COPPA, Play Aileler) kurallar devreye girer.

## Bilinen riskler

- **İçerik.** Kartlarda "Valilik", "Bakanlık", "AFAD" gibi genel kurum adları geçiyor; belirli bir gerçek kişi, parti, şirket ya da
  belediye adı geçmiyor. Yeni kart yazarken bu çizgiyi koru: gerçek kişi, marka ya da ayırt edilebilir gerçek olay kullanma.
- **Oyuncu adları.** Süzgeç basit bir kelime listesidir, her şeyi yakalamaz. Biri gerçek bir kişinin adıyla hakaret içeren bir
  kayıt oluşturursa bildirim üzerine silmek gerekir ("uyar-kaldır").
- **Güvenlik açığı.** Yukarıdaki 6. madde kapanana kadar biri liderlik tablosuna istediği metni yazabilir.
- **Eski commit'ler.** Deponun geçmişinde yukarıdaki lisans dosyası yoktu; lisans yokken de varsayılan "tüm hakları saklıdır"
  geçerliydi, yani geriye dönük bir hak kaybı yok.
