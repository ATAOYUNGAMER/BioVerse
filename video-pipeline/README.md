# Bioverse Video Pipeline

9. sınıf biyoloji konu anlatım ve yazılı hazırlık videoları için üretim hattı.
Akış: **konu JSON → doğrulama → Türkçe TTS (`tr-TR`) → sahne slaytı (SVG → PNG) → sesle senkron MP4 segmentleri → ffmpeg ile birleştirme → MP4 + SRT + manifest.**

## Klasör yapısı

```
video-pipeline/
├── package.json
├── topics/
│   └── hucre-zarindan-madde-gecisleri.json   # tam örnek senaryo
├── src/
│   ├── schema.mjs    # konu doğrulama (tr-TR zorunlu)
│   ├── tts.mjs       # Edge TTS / ElevenLabs / yerel ses
│   ├── slides.mjs    # 1920×1080 zengin SVG slayt üretici
│   ├── render.mjs    # ffmpeg/ffprobe yardımcıları
│   └── build.mjs     # uçtan uca orkestrasyon
├── scripts/
│   ├── build-video.mjs
│   └── check-deps.mjs
└── out/              # üretilen ses, slayt, video, altyazı (git dışı)
```

## Kurulum

Gereksinim: **Node.js 20+**

```bash
cd video-pipeline
npm install
```

`npm install` şunları kurar:

| Paket | Görev |
|---|---|
| `msedge-tts` | Microsoft Edge neural sesleri (`tr-TR-EmelNeural`, `tr-TR-AhmetNeural`) - API anahtarı gerekmez |
| `sharp` | SVG slaytları PNG'ye çevirir |
| `@ffmpeg-installer/ffmpeg` + `@ffprobe-installer/ffprobe` | MP4 birleştirme ve süre ölçümü |

ffmpeg sistemde kuruluysa tercih edilir; `FFMPEG_PATH` / `FFPROBE_PATH` ortam değişkenleriyle kendi yollarınızı da verebilirsiniz.

Sistem ffmpeg'i kurmak isterseniz:

- **Windows:** `winget install Gyan.FFmpeg` (veya `choco install ffmpeg`)
- **macOS:** `brew install ffmpeg`
- **Linux:** `sudo apt install ffmpeg`

Kontrol:

```bash
npm run check
```

## Örnek videoyu üretme

```bash
npm run build:ornek
# eşdeğeri:
node scripts/build-video.mjs --topic topics/hucre-zarindan-madde-gecisleri.json
```

Çıktılar `out/hucre-zarindan-madde-gecisleri/` altında:

- `hucre-zarindan-madde-gecisleri.mp4` - 1920×1080, H.264 + AAC
- `hucre-zarindan-madde-gecisleri.srt` - sahne bazlı Türkçe altyazı
- `manifest.json` - sahne, ses ve süre kayıtları
- `audio/`, `slides/` - önbellek (tekrar çalıştırmada yeniden üretilmez)

Yararlı seçenekler:

```bash
node scripts/build-video.mjs --help
#  --topic <dosya>     başka bir konu JSON'u
#  --force-tts         ses önbelleğini yok say
#  --keep-segments     ara MP4 segmentlerini silme
#  --out <klasör>      çıktı kök klasörü
```

## Yeni konu ekleme

`topics/` altına yeni bir JSON koyun. Şema (`src/schema.mjs` ile doğrulanır):

```jsonc
{
  "id": "hucre-zarindan-madde-gecisleri",   // küçük harf, rakam, tire
  "title": "Hücre Zarından Madde Geçişleri",
  "grade": 9,
  "unit": "Hücrenin Yapısı ve İşlevleri",
  "outcomes": ["BİY.9.2.2", "BİY.9.2.3"],
  "language": "tr-TR",                       // zorunlu: yalnızca Türkçe
  "ttsProvider": "edge",                     // edge | elevenlabs | local
  "ttsVoice": "tr-TR-EmelNeural",             // tr-TR-... olmak zorunda
  "closingQuestion": "...",
  "scenes": [
    {
      "id": "giris",                        // benzersiz
      "kind": "intro",                      // intro | concept | comparison | example | summary
      "title": "Hücre Zarından Madde Geçişleri",
      "subtitle": "9. Sınıf Biyoloji · Pasif ve aktif taşıma",
      "bullets": ["...", "..."],
      "table": { "headers": ["Özellik", "Pasif", "Aktif"], "rows": [["ATP", "Harcanmaz", "Harcanır"]] },
      "diagram": "membrane",                // membrane | osmosis | cell | dna | graph
      "question": "Örnek soru...",
      "answerSteps": ["Adım 1...", "Adım 2..."],
      "note": "Sınav ipucu...",
      "narration": "Seslendirilecek TAM Türkçe metin."  // zorunlu
    }
  ]
}
```

> **Kritik kural:** `language` `tr-TR` değilse, `ttsVoice` `tr-TR-` ile başlamıyorsa veya bir sahnenin ses dosyası üretilemezse hat **video birleştirmeye geçmez**.

## Türkçe seslendirme

Varsayılan sağlayıcı **Edge TTS**'dir; iki neural Türkçe ses sunar:

- `tr-TR-EmelNeural` (kadın, varsayılan)
- `tr-TR-AhmetNeural` (erkek)

Seslendirme metni yazarken kısaltmaları konuşma diline uygun yazın (`ATP` yerine `A T P`, `H₂O` yerine `H iki O`, `°C` yerine `santigrat derece`), sayıları ve Latince tür adlarını Türkçe okunacak biçimde verin. Edge TTS dışında:

- **ElevenLabs:** `ELEVENLABS_API_KEY` ve Türkçe destekli `voiceId` gerekir (`ttsProvider: "elevenlabs"`).
- **Yerel ses:** `audio/<sahne-id>.mp3` dosyalarını kendiniz koyun (`ttsProvider: "local"`).

## Senkronizasyon mantığı

1. Her sahnenin sesi üretilir ve `ffprobe` ile süresi ölçülür.
2. Sahne süresi = ses süresi + 0,7 sn nefes payı.
3. Görüntü tam bu süre kadar sabit tutulur; ses `apad` ile doldurulup tam sürede kesilir (erken kesilme/üst üste binme yok).
4. Segmentler aynı kodlama ayarlarıyla üretilip `-c copy` ile birleştirilir.
5. Son süre, sahne süreleri toplamıyla ±2 sn içinde eşleşmezse hata verilir.

## Slaytlar

`slides.mjs` her sahneyi 1920×1080 SVG olarak üretir: BIOVERSE üst bilgisi, sahne türü rozeti, başlık/alt başlık, madde kartları, karşılaştırma tablosu, soru-cevap paneli, şematik diyagram (`membrane`, `osmosis`, `cell`, `dna`, `graph`) ve ilerleme çubuğu. Metinler otomatik satırlanır; Türkçe karakterler UTF-8 olarak korunur.
