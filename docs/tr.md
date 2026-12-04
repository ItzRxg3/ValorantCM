# ValorantCM: kullanım kılavuzu

[Ana sayfa](../README.md) · Türkçe

ValorantCM, VALORANT ayarlarını konfig olarak saklar. Bir hesabın ayarlarını bir kez kaydedersin, sonra aynı hesaba uygular, diğer hesaplarına taşır ya da arkadaşlarınla bir kod veya dosya olarak paylaşırsın.

## İçindekiler

- [Uygulamayı indirme](#uygulamayı-indirme)
- [Başlamadan önce](#başlamadan-önce)
- [Ayarlarını kaydetme](#ayarlarını-kaydetme)
- [Konfige bakma ve düzenleme](#konfige-bakma-ve-düzenleme)
- [Konfigi uygulama](#konfigi-uygulama)
- [Birden çok hesap](#birden-çok-hesap)
- [Paylaşma ve içe aktarma](#paylaşma-ve-içe-aktarma)
- [Yedekler](#yedekler)
- [Uygulama ayarları](#uygulama-ayarları)
- [Bir konfigin içeriği](#bir-konfigin-içeriği)
- [Güvenlik](#güvenlik)
- [Sık karşılaşılan sorunlar](#sık-karşılaşılan-sorunlar)
- [Sorumluluk reddi](#sorumluluk-reddi)

## Uygulamayı indirme

1. [Son sürümü](https://github.com/ItzRxg3/ValorantCM/releases/latest) aç ve `ValorantCM.exe` dosyasını indir.
2. Çalıştır. Yükleyici yok: uygulama tek bir dosyadır ve istediğin klasörde tutabilirsin.

Windows 10 ve 11 (64 bit) üzerinde çalışır. WebView2 Runtime gerekir; Windows 11'de ve güncel bir Windows 10'da zaten vardır.

Dosyanın resmi dosya olduğundan emin olmak için SHA-256 karmasını sürüm notlarındaki ve `SHA256SUMS.txt` içindeki karmayla karşılaştır:

```powershell
(Get-FileHash .\ValorantCM.exe -Algorithm SHA256).Hash.ToLower()
```

Uygulama aynı kontrolü kendisi de yapabilir: **Hakkında** → **GitHub yayınıyla karşılaştır**.

## Başlamadan önce

- **Riot Client** çalışıyor olmalı ve giriş yapılmış olmalı. Kenar çubuğunun üstündeki kart, giriş yapılmış hesabı ve Riot Client'ın bağlı olup olmadığını gösterir.
- Ayarlar değiştirilirken **VALORANT** kapalı olmalı: oyun çıkarken kendi ayarlarını geri yazar. Riot Client açık kalabilir.
- Bir hesap, bu bilgisayarda en az bir kez VALORANT başlattıktan sonra uygulamada görünür.

## Ayarlarını kaydetme

![Ayarları konfig olarak kaydetme](screenshots/tr/save.webp)

1. **Konfigler**'i aç ve **Mevcut ayarları kaydet**'e bas.
2. Konfige bir ad ver ya da alanı boş bırak; o zaman hesabın ve tarihin adını alır.
3. **Ne kaydedilsin** altında konfige girmesini istemediğin kategorilerin işaretini kaldır.
4. **Konfigi kaydet**'e bas.

Bu bilgisayardaki başka herhangi bir hesabın ayarlarını da kaydedebilirsin: **Hesaplar** → **Konfig olarak kaydet**. Giriş yapılmış hesap için anlık görüntü Riot'un bulutundan, diğerleri için bu bilgisayardaki ayar kopyasından gelir (burada son oturumlarındaki hâliyle).

## Konfige bakma ve düzenleme

![Nişangah sekmesinde bir konfig](screenshots/tr/config.webp)

Bir konfig, oyunun ayarlarıyla aynı sekmelerde açılır: **Genel**, **Kontroller**, **Nişangah**, **Video** ve **Ses**; ham sayılar yerine okunabilir değerlerle. Oyun varsayılanından farklı olan bir değerin yanında bir sıfırlama simgesi bulunur: **Oyun varsayılanına dön**.

- **Bu konfigde:** altındaki çipler konfigin hangi kategorileri içerdiğini gösterir. Birinin işaretini kaldırırsan konfig uygulanırken o ayarlara dokunulmaz.
- Herhangi bir değeri değiştirirsen konfig düzenleme moduna geçer. Altta **Değişiklikleri kaydet**, **Kopya olarak kaydet** ya da **At**'a bas.
- **Nişangah**: her nişangah profili, canlı önizlemeyle. **Çoğalt** bir profili kopyalar, **Profili sil** kaldırır, **Bunu seçili nişangah yap** oyunun göstereceğini seçer. **Gelişmiş seçenekleri kullan** oyundaki gibi dürbünle nişan alma ve keskin nişancı nişangahlarını açar.

![Kontroller sekmesi](screenshots/tr/controls.webp)

- **Kontroller**: hassasiyet ve tek tek ajanlara ait atamalar dahil tüm tuş atamaları. Bir tuşa tıkla ve yenisine bas (fare tuşu ya da tekerlek adımı da olur). Bir tuşu boşa almak için sağ tıkla, Esc iptal eder.

## Konfigi uygulama

![Uygulama penceresi](screenshots/tr/apply.webp)

1. Konfigi aç ve **Uygula**'ya bas.
2. Pencere, kategorileri ve her birinin kaç değeri değiştireceğini listeler. **zaten aynı** demek, değiştirilecek bir şey yok demektir.
3. Her değeri "şimdi → sonra" olarak görmek için bir kategorinin yanındaki sayıya bas ve olduğu gibi kalmasını istediklerinin işaretini kaldır.
4. Nişangahlar ya **Nişangahlarımı değiştir** olabilir ya da seninkilere eklenebilir (**Benimkilere ekle**, ardından eklenecek profilleri işaretle).
5. **Uygula**'ya bas.

Önce mevcut ayarlarının yedeği alınır. Sonucu beğenmezsen çıkan mesajdaki **Geri al**'a bas ya da yedeği **Yedekler** sekmesinden geri yükle. Değişiklikleri VALORANT'ı bir sonraki başlatışında görürsün.

Bilmekte fayda var:

- **Ekran** (çözünürlük ve pencere modu) monitöre bağlıdır; bu yüzden konfig başka bir hesaptan geliyorsa işaretsiz başlar.
- **Grafik** ve **Ekran** Riot'un bulutunda değil, bu bilgisayarda saklanır. Bu bilgisayarda hesaba ait dosya yoksa o hesapla bir kez VALORANT başlat.
- **Sessize alınan kelimeler** kişiseldir. **Arayüz ve oynanış** altında listelenir ve yalnızca işaretlersen taşınır.

## Birden çok hesap

![Bu bilgisayardaki hesaplar](screenshots/tr/accounts.webp)

**Hesaplar**, bu bilgisayarda VALORANT oynamış her hesabı nişangahı ve hassasiyetiyle birlikte listeler.

Riot, yalnızca Riot Client'ta giriş yapılmış hesabın bulut ayarlarının değiştirilmesine izin verir. Bir konfigi aynı anda birkaç hesaba koymak için konfigi aç ve **Hesaplara…**'ya bas, sonra hesapları ve **Ne aktarılsın**'ı seçip **Senkronize et**'e bas:

- giriş yapılmış hesap her şeyi hemen alır;
- diğer hesaplar grafik ve ekran ayarlarını hemen alır, geri kalanı sırada bekler. Riot Client'ta böyle bir hesaba girdiğinde uygulama (çalışıyor olması gerekir) konfigi kendisi uygular.

Bir hesap için yeni bir senkronizasyon, o hesabı bekleyen eskisinin yerine geçer. Sıradaki bir senkronizasyon **Hesaplar** sayfasında iptal edilebilir.

Bir hesabın yanındaki çöp kutusu simgesi onu bu bilgisayardan kaldırır: uygulama ayar dosyalarının yedeğini alır ve hesabın VALORANT ayar klasörünü siler. Riot'ta saklanan ayarlar (nişangah, tuş atamaları, hassasiyet ve oyun ayarlarının çoğu) olduğu gibi kalır.

## Paylaşma ve içe aktarma

Bir konfigin sayfasındaki **Paylaş**, başkaları için bir kopya hazırlar:

- dahil edilecek kategorileri seç;
- **Kodu kopyala** panoya bir `VCM1-…` kodu koyar, **Dosyayı kaydet…** ise bir `.vcm` dosyası kaydeder.

Kişisel veriler hiçbir zaman girmez: ses aygıtları, kabul edilen sözleşmeler, monitör kimlikleri ve Riot ID'n. Sessize alınan kelimeler yalnızca işaretlersen girer.

Başkasının konfigini eklemek için **Konfigler** sayfasında **İçe aktar**'a bas ve kodu yapıştır ya da `.vcm` dosyasını seç (dosyayı pencereye sürükleyebilirsin de). İçe aktarılan konfig kitaplığına girer ve sen uygulayana kadar hiçbir şey değişmez. Uygulama içinden yalnızca bilinen ayarları tutar, her birini kendi kategorisinde.

## Yedekler

Uygulama her uygulama, senkronizasyon ve geri yüklemeden önce yedek alır ve her hesap için son 50 yedeği tutar. Bir yedek, hesabın bulut ayarlarını ve grafik dosyalarını içerir.

**Geri yükle**, hesabın ayarlarını yedekteki duruma döndürür. Bunun için o hesapta Riot Client'a giriş yapılmış ve VALORANT kapalı olmalıdır; önce mevcut durumun da yedeğini alır, yani bir geri yükleme de geri alınabilir. **Klasörü aç** yedek dosyalarını gösterir.

## Uygulama ayarları

![Ayarlar](screenshots/tr/settings.webp)

- **Dil**: 26 dil ya da Windows dili.
- **Tema**: sekiz tema ya da Windows'un açık veya koyu modunu izleyen **Sistem**.
- **Animasyonlar**: tam veya azaltılmış. Windows'ta “Animasyonları göster” kapalıysa azaltılmış mod kendiliğinden kullanılır.
- **Veri klasörünü aç**: konfigler ve yedekler `%APPDATA%\ValorantCM` içinde saklanır.

**Hakkında** sürümü ve çalışan dosyanın SHA-256 değerini gösterir, ayrıca bunu GitHub yayınıyla karşılaştırır.

## Bir konfigin içeriği

| Kategori | Neleri kapsar | Nerede saklanır |
| --- | --- | --- |
| Nişangahlar | tüm nişangah profilleri ve seçili olan | Riot'un bulutu |
| Fare | hassasiyet | Riot'un bulutu |
| Tuş atamaları | tuşlar, tek tek ajanlara ait atamalar dahil | Riot'un bulutu |
| Ses | ses düzeyi, sesli sohbet, mikrofon | Riot'un bulutu |
| Arayüz ve oynanış | mini harita, performans istatistikleri, diğer ayarlar | Riot'un bulutu |
| Grafik | kalite, FPS sınırları, Reflex | bu bilgisayar |
| Ekran | çözünürlük ve pencere modu | bu bilgisayar |

Hiçbir zaman aktarılmayanlar: ses aygıtları, kabul edilen sözleşmeler, monitör seçimi ve Riot ID'n. Birkaç seçenek oyunun ayarlarına değil Riot hesabına aittir (örneğin Riot ID'ni gizlemek), bu yüzden onlar da bir konfigin parçası değildir.

## Güvenlik

- ValorantCM oyun işlemine ya da Riot Vanguard'a asla dokunmaz: işlem tanıtıcısı yok, bellek okuma yok, enjeksiyon yok, sürücü yok, girdi simülasyonu yok. Oyunun çalışıp çalışmadığını görmek için yalnızca işlem adları listesini okur.
- Ayarlar, oyunun yaptığı şekilde okunur ve yazılır: Riot Client'ın yerel bağlantısı ve Riot'un ayar hizmeti üzerinden, bir de oyunun `%LOCALAPPDATA%\VALORANT\Saved\Config` içindeki yapılandırma dosyaları üzerinden.
- Riot'un kendi hizmetleri dışında hiçbir yere hiçbir şey gönderilmez.
- Ayar hizmeti resmî bir genel API değildir. Riot onu istediği zaman değiştirebilir ve uygulamayı kendi sorumluluğunda kullanırsın.

## Sık karşılaşılan sorunlar

- **"Riot Client açık ve giriş yapılmış olmalı"**: Riot Client'ı başlat ve giriş yap.
- **"Uygulamak için VALORANT'ı kapat"**: oyundan çık. Riot Client açık kalabilir.
- Grafik ya da Ekran yanında **"bu bilgisayarda dosya yok"**: bu hesap bu bilgisayarda henüz oynamamış. O hesapla bir kez VALORANT başlat.
- **Hesap listede yok**: o hesapla bir kez VALORANT başlat, sonra **Hesaplar** sayfasında **Yenile**'ye bas.
- **Uygulamadan sonra bir şeyler ters gitti**: **Geri al**'a bas ya da yedeği **Yedekler** sekmesinden geri yükle.

## Sorumluluk reddi

ValorantCM, hiçbir garanti verilmeden “olduğu gibi” sunulan ücretsiz ve resmî olmayan bir araçtır. Kendi sorumluluğunda kullanırsın.

ValorantCM isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games and all associated properties are trademarks or registered trademarks of Riot Games, Inc.
