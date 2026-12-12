# Döngü Parkı 🌱

Türkçe, tek oyunculu, çevrimdışı bir atık ayrıştırma oyunu. Parktaki tilkiyle 25 günlük atığı tanı, beş kutuyu kullanarak çiçekleri açtır ve zorlandığın örnekleri yeniden çalış.

![Döngü Parkı oyun ekranı](docs/oyun.png)

## Hemen oyna

- **Windows 10/11 x64** için dağıtım paketindeki `DonguParki.exe` dosyasını aç. İmzalanmamış uygulamalar kurum cihazlarında engellenebilir. Böyle bir durumda aşağıdaki HTML sürümünü kullan.
- **Windows, macOS ve Linux** için [index.html](index.html) dosyasını bilgisayarına kaydet ve güncel bir masaüstü tarayıcısında aç. GitHub kod görünümünde dosyanın indirme düğmesini kullan. Sunucu, üyelik, paket yöneticisi veya internet gerekmez.
- Pencereyi büyüt. En az 800 × 650 piksel oyun alanı önerilir. Sınıfta tam ekran için çoğu tarayıcıda F11 kullanılabilir.

Windows başlatıcısı kendi içindeki oyun dosyasını `%LOCALAPPDATA%\DonguParki\oyun.html` konumuna yazar. Edge'i uygulama penceresinde açmayı dener. Edge bulunamazsa varsayılan tarayıcıyı kullanır. Kaldırmak için başlatıcıyı ve bu klasörü silmek yeterlidir.

## Nasıl oynanır?

Oyun doğrudan 10 kartlık Keşif turuyla açılır. Sol alttaki düğmeden Kısa tur (5), Keşif turu (10) veya Uzman turu (25) seçebilirsin. Tur değişikliği puanı sıfırlar. Süre sınırı yoktur.

| İşlem | Kontrol |
| --- | --- |
| Atığı ayır | Kartı sürükle veya kutuya tıkla |
| Kutuyu seç | 1 Kâğıt · 2 Plastik · 3 Cam · 4 Metal · 5 Organik |
| İpucu | H veya karta tıklama |
| Kartı dinle | S veya Sesli oku |
| İlerle | Doğru yanıttan sonra Sıradaki düğmesi veya kısa bekleme |
| Pencereyi kapat | Yardım ve rehberde Esc |

İlk denemede doğru yanıt 10 puan, düzeltilen yanıt 5 puandır. İpucu puan düşürmez. Her doğru yanıtta kısa bir açıklama görürsün. İlerledikçe beş çiçek açar. Tur sonunda yanlış yaptığın kartları tekrar oynayabilirsin. Sayfa kapanınca tur silinir. Hesap, reklam ve analitik bulunmaz. Sesli okuma tarayıcıya ve cihazdaki Türkçe konuşma desteğine bağlıdır. Sağ üstteki hoparlör oyun efektlerini denetler.

## Eğitimde kullanım

İlk turda kutuları birlikte tanıyın. İkinci turda öğrencilerden renk söylemeden seçimlerini açıklamalarını isteyin. Örneğin cam kavanoz ve metal kapağın hangi kutulara gideceğini ayrı ayrı sorun. Son turda ilk denemede doğru sayısını karşılaştırın.

Örnek ambalajlar boş ve temiz kabul edilir. Organik kutusu bitkisel atıklar içindir. Yerel toplama sistemleri farklılık gösterebilir. Kutu etiketlerini, depozito uygulamalarını ve belediye yönergelerini esas alın. Pil, elektronik ve tehlikeli atıklar bu beşli oyunun kapsamı dışındadır.

İçerik için başvuru kaynakları — Sıfır Atık [kâğıt](https://www.sifiratik.gov.tr/kagit-atik), [plastik](https://www.sifiratik.gov.tr/plastik-atik), [cam](https://www.sifiratik.gov.tr/cam-atik), [metal](https://www.sifiratik.gov.tr/metal-atik), [organik](https://www.sifiratik.gov.tr/organik-atik) ve [eğitim kurumları kılavuzu](https://sifiratik.gov.tr/content/files/uploads/24/EGITIMKURUMU.pdf).

## Kaynak kod ve derleme

| Yol | İçerik |
| --- | --- |
| src/page.html, src/style.css | Arayüz ve görünüm |
| src/park.js | Park, tilki ve çiçek çizimleri |
| src/items.js | Kart verileri, SVG çizimleri ve kategoriler |
| src/game.js | Tur, puanlama, klavye, fare ve ses |
| desktop.c | Windows başlatıcısı |
| build.py | Çevrimdışı tek dosya üretimi |
| tests/play.py | Chromium üzerinde uçtan uca kontroller |
| .github/workflows/test.yml | Otomatik derleme ve test |

Python 3.11 veya üzeriyle proje kökünde çalıştır. HTML derlemesi yalnızca standart kütüphane kullanır. Kaynak değişikliklerini src altında yap ve index.html dosyasını yeniden üret.

```sh
python build.py
```

Windows x64 çıktısı için aşağıdaki komutlar Linux üzerinde de çalışır.

```sh
python -m pip install ziglang==0.13.0
python build.py --windows
```

Testler için

```sh
python -m pip install playwright
python -m playwright install chromium
python tests/play.py
```

İsteğe bağlı CHROME ortam değişkeni yerel Chromium çalıştırılabilir dosyasını seçer. Testler sayfayı çevrimdışı açar. Yerel konuşma sesini ve Windows penceresini ayrıca hedef cihazda dene.

## GitHub'a yükleme

Arşivi çıkarıp README.md ile aynı dizinde terminal aç. GitHub'da başlangıç dosyaları olmadan boş bir depo oluştur. Aşağıdaki URL'de KULLANICI bölümünü kendi hesabınla değiştir.

```sh
git init -b main
git add .
git commit -m "Döngü Parkı 1.0.0"
git remote add origin https://github.com/KULLANICI/dongu-parki.git
git push -u origin main
```

Derlenmiş EXE dosyası .gitignore kapsamındadır. Windows sürümünü GitHub Releases ekinde paylaşabilirsin. GitHub Pages kullanmak istersen Settings → Pages bölümünde main dalını ve /(root) klasörünü seç. Otomatik test akışı ayrıca indirilebilir Windows çıktısı üretir.

## Lisans

Kod ve özgün çizimler [MIT](LICENSE) kapsamındadır. Nunito Bold yazı tipi [SIL Open Font License 1.1](src/OFL.txt) ile dağıtılır.
