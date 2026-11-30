# OBS Canlı Altyazı Çevirisi (EN → TR)

Yayında oynadığın oyunun **İngilizce altyazılarını anlık olarak okuyup Türkçeye çeviren** ve İngilizce altyazının üstüne basan bir OBS overlay'i.

Tek bir HTML dosyası. Kurulacak bir program, eklenti ya da sunucu yok. OBS'e **Browser Source** olarak eklenir.

> 🇬🇧 *A single-file OBS browser-source overlay that reads a game's English subtitles via OCR and shows a live Turkish translation on top of them. No install, no plugin, no server.*

---

## Nasıl çalışır?

```
OBS oyun kaynağı ──(obs-websocket: GetSourceScreenshot)──▶ altyazı bandını kırp
      ──▶ yazıyı ayıkla (eşik + harf boyutu filtresi) ──▶ OCR (Tesseract.js)
      ──▶ çeviri (Google, yedek: MyMemory) ──▶ İngilizce altyazının üstüne Türkçe yazı
```

- Görüntü, OBS WebSocket üzerinden **sadece oyun kaynağından** alınır. Sohbet, bildirim veya kamera gibi diğer overlay'ler okunan metne karışmaz.
- Okuma döngüsü yaklaşık **120 ms**'de bir döner. Çeviriler arka planda paralel yapılır, bu yüzden hızlı diyaloglarda cümle kaçmaz.
- Hızlı konuşmalarda **bir önceki cümle** üstte küçük ve soluk olarak birkaç saniye kalır.
- Gökyüzü, araç, harita gibi parlak lekeler **harf boyutu filtresiyle** ayıklanır. OCR'a sadece yazının bulunduğu alan gönderilir.
- Aynı cümle önbelleğe alınır, tekrar çevrilmez.

## Gereksinimler

- **OBS Studio 28+** (WebSocket sunucusu dahili gelir)
- İnternet bağlantısı (Tesseract.js CDN'den yüklenir, çeviri servisi online)
- Altyazıları **açık** bir oyun. Varsayılan ayarlar beyaz altyazı içindir; sarı altyazı için de ayar var.

## Kurulum

1. **Repo'yu indir**
   ```bash
   git clone https://github.com/emirbeytekin/obslivetranslate.git
   ```

2. **OBS WebSocket'i aç**
   OBS → *Araçlar → WebSocket Sunucu Ayarları* → **WebSocket sunucusunu etkinleştir** işaretli olsun. *Bağlantı Bilgilerini Göster* ekranından şifreyi kopyala.

3. **Kişisel ayar dosyasını oluştur**
   `config.example.js` dosyasını `config.js` adıyla kopyala ve şunları doldur:
   ```js
   window.ALTYAZI_CONFIG = {
     obsPassword: "OBS_WEBSOCKET_SIFREN",
     sourceName: "Oyun",   // oyunun geldiği OBS kaynağının adı, birebir aynı yazılmalı
   };
   ```
   > `config.js` `.gitignore`'da, şifren repo'ya gitmez.

4. **OBS'e Browser Source ekle**
   Oyun sahnesinde *Kaynak Ekle → Tarayıcı*:
   - **Yerel dosya** ✅ → *Gözat* ile `obs-altyazi-ceviri.html` dosyasını seç
   - **Genişlik:** `1920`, **Yükseklik:** `1080` (tuval boyutun neyse o)
   - **Görünür değilken kaynağı kapat** ✅ (sahne kapalıyken işlemci harcamaz)
   - Kaynağı listenin **en üstüne** al ve tüm tuvali kaplayacak şekilde bırak.

5. Oyuna gir, altyazılı bir sahne bekle, Türkçe yazı İngilizcenin üstünde belirmeli. 🎉

## Ayarlar

Tüm ayarlar `config.js` içinden değiştirilebilir. Sadece değiştirmek istediklerini yazman yeterli. Değişiklikten sonra OBS'te kaynağı seçip **Yenile**'ye bas.

| Ayar | Varsayılan | Açıklama |
|---|---|---|
| `obsUrl` | `ws://127.0.0.1:4455` | OBS WebSocket adresi |
| `obsPassword` | `""` | OBS WebSocket şifresi |
| `sourceName` | `"Oyun"` | Oyun görüntüsünün geldiği kaynak adı |
| `crop` | `{x:0.15, y:0.79, w:0.70, h:0.145}` | Altyazının oyunda göründüğü bant (görüntüye oranla, 0–1) |
| `textColor` | `"white"` | Altyazı rengi: `white`, `yellow`, `auto` |
| `threshold` | `185` | Parlaklık eşiği. Arka plan karışıyorsa yükselt, harfler kopuyorsa düşür. |
| `maxGlyphH` / `maxGlyphW` | `0.40` / `0.06` | Harf boyutu filtresi (bant boyutuna oranla) |
| `intervalMs` | `120` | Okuma sıklığı (ms) |
| `captureWidth` | `1600` | Kaynaktan alınan görüntü genişliği |
| `minConfidence` | `55` | Bunun altındaki OCR sonuçları yok sayılır |
| `fastConfidence` | `80` | Bunun üstündeyse cümle ilk okumada çevrilir |
| `hideAfterMs` | `700` | Altyazı kaybolduktan kaç ms sonra Türkçe yazı gizlenir |
| `showPrevious` / `prevKeepMs` | `true` / `4000` | Önceki cümleyi üstte göster / ne kadar kalsın |
| `coverOriginal` | `true` | İngilizce altyazıyı siyah kutuyla örter |
| `boxBg` | `rgba(0,0,0,0.96)` | Kutu rengi ve opaklığı |
| `fontPx` | `46` | 1080p'de yazı boyutu |
| `sourceLang` / `targetLang` | `en` / `tr` | Çeviri dilleri (başka diller de olur) |
| `debug` | `false` | Tanı panelini açar |

### Kendi oyununa göre ayarlama

1. `config.js` dosyasında `debug: true` yap ve kaynağı yenile.
2. Sol üstte bir panel çıkar. Panelde kırpılan bant (yazı siyah, gerisi beyaz olarak), OCR sonucu ve her adımın süresi görünür.
3. `crop` değerlerini, altyazı bandın içinde kalacak ama HUD, mini harita veya menüler girmeyecek şekilde ayarla.
4. Bitince `debug: false` yap. **Yayına panel açıkken çıkma.**

## Sorun giderme

| Belirti | Çözüm |
|---|---|
| Hiçbir şey görünmüyor | `debug: true` aç. "OBS bağlantısı koptu" yazıyorsa şifreyi ve portu kontrol et. Hata kaynak adını gösteriyorsa `sourceName`'i düzelt. |
| Çeviride saçma kelimeler var | Arka plan karışıyor. `threshold` değerini yükselt veya `crop`'u daralt. |
| Menü/HUD yazıları da çevriliyor | `crop` bandı çok geniş. Altyazının olmadığı kenarları dışarıda bırak. |
| Altyazı sarı ve okunmuyor | `textColor: "yellow"` yap. |
| İngilizce altyazı kutunun içinden seçiliyor | `boxBg` opaklığını artır, örn. `rgba(0,0,0,1)`. |
| Cümleler geç geliyor | Panelde *çeviri* süresine bak. Sürekli yüksekse internet veya çeviri servisi yavaştır. |

## Sınırlamalar

- **Çeviri servisi:** Google Translate'in resmî olmayan ücretsiz uç noktası kullanılıyor. Çalışmazsa MyMemory'ye geçiliyor (günlük ücretsiz kotası var). Çok yoğun kullanımda geçici engel gelebilir.
- **OCR:** Okuma kalitesi altyazı fontuna, boyutuna ve arka plana bağlı. Altyazı kutusu/gölgesi olan oyunlarda en iyi sonucu verir.
- **Şifre:** OBS WebSocket şifresi `config.js` içinde düz metin olarak durur. Bu dosyayı paylaşma.
- Görüntü ve metin sadece senin bilgisayarında işlenir. Dışarıya sadece çevrilecek cümlenin metni gönderilir.

## Lisans

MIT
