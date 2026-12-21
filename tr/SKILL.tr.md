> Türkçe yönlendirme: kullanıcı Türkçe yazıyorsa `SKILL.md`'deki akışı bu dosyadaki Türkçe söyleyişle uygula. Yollar (`engine/`, `guides/`) repo köküne göredir.

# Anime sahne (Türkçe yönlendirme)

Her şey kodla çizilir: yapay zekâ resmi, hazır video ya da indirilmiş doku yok. Her kare zamanın saf fonksiyonudur (`Math.random` yok), aynı kare her seferinde aynı çıkar. **Kullanıcıya Türkçe konuş; dosya, değişken ve komut adları İngilizce kalır.**

## Kullanıcıyla konuşma kuralı
Kullanıcı sinemacı ya da içerik üreticisi, programcı değil. **Ayar adlarını (`amount`, `warm`, `palette`, `STRIKE_T`, `knob`, `warp`...), motor adlarını ve komutları kullanıcıya söyleme**; düz Türkçe konuş ("yağmur şiddeti", "sıcak sonbahar renkleri", "şimşeğin çakacağı an"). Ayar adları yalnız bu dosyada, senin işin için.

## Çalışma şekli (her istekte bu sırayla)
1. **Cümleyi oku, sorma.** Kullanıcının cümlesinden çıkanları al (yer, mevsim, hava, şiddet, süre) ve tekrar sorma. Boş kalanlar için varsayılanı seç. Kullanıcı "fark etmez" derse **önerilen** işaretli seçeneği al.
2. **Dürüstlük kapısı.** İstek üç motorun yapabildiğinin dışına çıkıyorsa (aşağıdaki tablo) **hemen** söyle ve en yakın 2–3 gerçekçi seçeneği sun; hepsini isteyen kullanıcıya "yeni sahne = saatler" de.
3. **Sor, seçtir** (en çok bir tur, 4 soru): önce sahne ailesi, sonra seçilen aileye ait 2–3 soru, hepsi aynı mesajda. Araç varsa `AskUserQuestion`, yoksa numaralı kısa liste; her soruda bir seçenek "(Önerilen)" olsun. Aile seçilince ilgili `guides/` dosyasını oku (ağaç türü, ayar adı, sayı aralığı oradadır).
4. **Özet + onay.** Seçilenleri tek paragrafta yaz; hangi hazır sahneden kurulacağını ve tahmini süreyi söyle.
5. **Kurulum kontrolü** (proje başına bir kez, aşağıda), sonra **tek kare (still)**. Kareyi `Read` ile aç, kontrol listesine göre **kendin eleştir**, gerekirse düzelt, sonra kullanıcıya göster. Kullanıcı doğrudan klip istese bile önce still çıkar; bunu söyle ("önce bir kareye bakalım, 1–2 dk").
6. **Revize döngüsü.** Kullanıcının isteğini tek ayara çevir ("daha çok yağmur" = `amount`), kareyi yeniden çıkar. Üç denemede olmuyorsa dur, durumu anlat.
7. **Klip.** Önce taslak (`--scale=0.5`), onaylanırsa tam çözünürlük. Başlamadan süreyi söyle; uzun render'ı arka planda çalıştır.
8. **Teslim.** Dosya yolunu yaz; hangi ayarlarla yapıldığını tek satırda özetle ki aynı sahne tekrar üretilebilsin.

## Ne nerede var (dürüstlük tablosu)
| İstek | Tepe/çayır | Hava ve ışık | Gölet | Veranda |
|---|---|---|---|---|
| rüzgârda ağaç, çimen, çalı, bulut | **var** (15 ağaç türü) | az (bir meşe, vadi) | ağaçlar var | ağaçlar var |
| yağmur | yok | **var** (`rain`, vadiye) | **var** (damla, halka, yansıma) | **var** (saçak damlası, su birikintisi) |
| şimşek | yok | **yalnız burada** | yok | yok |
| kar, sis | yok | **yalnız burada** | yok | yok |
| göl / gölet, su yansıması | yok | nehir (vadide) | **yalnız burada** | su birikintisi |
| gece | yok (`palette` ile akşam) | **hazır ayar yok**; `custom` sayıları ile yapılır, önce kareye bak | yok (alacakaranlık) | yok (fener yanar) |
| mevsim: sonbahar | **var** (`palette`) | `custom` ile | yok | yok |
| mevsim: kış çıplak ağaç, bahar çiçeği | tür **yok** (yeni tür eklenir) | kar var | yok | yok |
| kendi mekânın (örn. göl kıyısı + gece + şimşek) | yeni sahne yazmak gerekir: **saatler**, klip değil | | | |

Motorlar birbirine **karışmaz**: tepeye fırtına eklenmez, göle şimşek çakmaz. İstek karışıksa kullanıcıya şöyle söyle: "Hepsi tek hazır sahnede yok. En yakın üç seçenek: A, B, C." (Gerçek örnek: "gece göl kenarı + sağanak + şimşek" → A: fırtınalı gece vadisi (hava, nehir), B: yağmurlu gölet, şimşeksiz, alacakaranlık (**Önerilen**: hafif, hızlı sonuç verir), C: yeni sahne. "Gece" yoksa "alacakaranlık" değil açıkça "gece olmaz, alacakaranlık olur" de.)

## Sorular (seçilen aileye göre; sorulan en çok 4)
**Aile (her zaman):** Rüzgârlı tepe/çayır (Önerilen, en hazırı) / Hava ve ışık / Yağmurlu gölet / Yağmurlu veranda. Çıktı (her zaman, aileyle aynı mesajda): tek kare (Önerilen) / kısa klip (kaç saniye?) / tam sahne klibi.

**Tepe / çayır → 2–3 soru**
1. Hazır tam sahne (24 sn, yaz, kamera süzülür; `Hillside-*`) mi, kendi ağaçların mı (`WindClip`)? 
2. Mevsim: yaz (Önerilen) / sonbahar (`autumn`, `rust`, `faded`, `shrubDry` türleri + `warm: 1` **ve** `palette`; `Root.example.tsx` içindeki `AUTUMN`. `palette` olmadan zemin yaz yeşili kalır).
3. Ağaçlar: tek yaşlı ağaç / üçlü grup / sıra; rüzgâr: hafif esinti / güçlü hamle (hamle `t0` ile klibin ortasına denk getirilir). Çalı, çit, direk (`guides/bushes.md`, `poles-fences.md`) istenirse `AnimeForest-*` kullan.

**Hava ve ışık → 2–3 soru**
1. Ruh hali: altın saat / fırtına + şimşek / soğuk sis / kar / kendi cümlem (hazır ayarın üstüne `custom` sayıları, bkz. `AUTUMN_EVENING`; `guides/weather.md` tablosu).
2. Tek an (`mode: 'preset'`) mı, 20 sn'de dönüşüm (`timelapse`: altın saat → fırtına → sis → kar) mı, önce-sonra silme (`wipe`) mi?
3. Şimşek varsa kaçıncı saniyede (`STRIKE_T`, varsayılan 8,0 sn; **kısa klipte klipten önce çakmasın**, aşağıya bak).

**Yağmurlu gölet / veranda → 2–3 soru**
1. Şiddet: çise (`amount: 0.3`) / normal (1, Önerilen) / sağanak (1.6) / çiseden sağanağa (`knob`). Veranda'da aynı sayı `opts.amount`; ek olarak `wet` (yaş zemin).
2. Rüzgâr hamlesi var mı (gölet: 6–13 sn arası; kısa klipte hamle yarım kalmasın, `t0` ile kaydır)?
3. Kamera (yalnız gölet): yavaş yaklaşma (Önerilen) / sabit (`opts.lock: <saniye>`). Koi, fener, sarkan dal sahnede hazır; yansıma bükülmesi `warp` ve parıltı `shimmer` açık kalır.

## Kısa klip (kullanıcı 10 sn istedi, sahne 20–24 sn)
Sahne sürelerini kısaltma, **kare aralığı** al: `--frames=0-299` (ilk 10 sn). Önemli an (şimşek 8 sn, gölet hamlesi 6–13 sn, tepe hamlesi ~7,5 sn) aralığın içinde kalsın: aralığı ona göre kaydır (`--frames=150-449`), ya da `STRIKE_T`'yi (weather.ts) klibe göre öne çek, ya da gölette `t0` ver. Aralık dışı kalan an kullanıcıya hiç görünmez, bunu özette söyle.

## Kurulum (proje başına bir kez)
1. **Remotion projesi.** Klasörde `package.json`'da `remotion` yoksa **önce sor**, sonra: `npx create-video@latest --blank` (Node 18+). Test edilen: Remotion 4.0.529, React 19.
2. **Motoru kopyala:** bu skill'in `engine/anime/` klasörünü projenin `src/anime/` klasörüne; `engine/cpu2d.ts` dosyasını `src/cpu2d.ts` olarak.
3. **Kayıt:** `engine/Root.example.tsx` → `src/Root.tsx` (boş projede; doluysa içindeki `<Composition>`'ları mevcut Root'a ekle). `engine/index.example.ts` → `src/index.ts` (**`import './cpu2d'` ilk satır olmalı**).
4. **Render ayarı:** `engine/remotion.config.example.ts` → `remotion.config.ts` (`Config.setChromiumOpenGlRenderer('angle')`). Hava sahnesi WebGL2 ister ve bu ayar olmadan "WebGL2 is not available" hatası verir. **`cpu2d.ts` olmadan bu ayarı açma:** angle açıkken Chrome her 2D tuvali GPU'ya koyar, GPU belleği dolar, tepe sahnesi siyah çıkar, hava sahnesi çöker (16 GB Mac'te görüldü).
5. **Kontrol:** `npx remotion still Hillside-still out/kontrol.png --timeout=300000` çalışmalı ve güneşli bir tepe çıkmalı. **Kareyi `Read` ile aç: dosya boyutu birkaç MB olmalı; 100 KB altı ya da siyahsa kurulum bozuktur**, yeni bir şey kurmadan önce düzelt.

Motor yalnız `react` ve `remotion` ister; render sırasında hiçbir şey indirilmez.

## Komutlar
| Ne | Komut |
|---|---|
| tek kare | `npx remotion still <KompozisyonId> out/ad.png --timeout=300000` |
| taslak klip | `npx remotion render <KompozisyonId> out/ad.mp4 --timeout=300000 --concurrency=4 --scale=0.5` |
| tam klip | `npx remotion render <KompozisyonId> out/ad.mp4 --timeout=300000 --concurrency=4` |
| stüdyo | `npx remotion studio` (sahne değiştirince sayfayı **yenile**: motorlar sahne başına küçük genel ayar tutar, render'da sorun olmaz, stüdyoda eski sahne ayarı kalabilabilir) |

Uzun çıktı veren komutları günlük dosyasına yaz (`... > out/render.log 2>&1`), ekrana basma; hata varsa günlüğün son satırlarına bak. Render'ı sorarak ve arka planda başlat.

## Hazır kompozisyonlar (`Root.example.tsx`)
- Tepe: `Hillside-move` / `Hillside-still` (24 sn; still `at` saniyesi alır), `AnimeForest-still|move` (1280x720, çit ve direkli çayır), `AnimeTreeSpecies-0|1` (tür sayfaları), `WindScene-<anahtar>`: `oak poplar pine trio branch jelly layers cloth leafcloth grass autumn`.
- Hava: `Weather-timelapse` (20 sn), `Weather-still`, `Weather-preset` (`preset: flat|golden_hour|storm|cold_mist|snow`), `Weather-wipe`, `Weather-autumn(-still)`, `Weather-storm-still`, `-mist-still`, `-snow-still`.
- Yağmur: `RainPond-move|still|drizzle|downpour`, `RainCozy-move|still`.

Kompozisyon id'si yalnız ASCII harf, rakam ve `-` içerir (**Türkçe harf yok**: `pond`, `autumn`; aksi hâlde Remotion hata verir). Yeni bir sahne **eskisini bozmadan** yeni id'yle eklenir (`Root.tsx`'e bir `<Composition>`); hazır olanın kopyası alınır, boş dosyadan başlanmaz.

## Kare kontrol listesi (kullanıcıya göstermeden önce kendin bak)
- Sahne kadraja oturuyor mu, ana özne (ağaç, gölet, vadi) görünüyor mu, kenarlar boş mu?
- Renkler bozuk mu: tüm kare siyah/beyaz/gri mi? (WebGL kapalıysa hava sahnesi siyah çıkar → adım 4.)
- Ağaç çok küçük ya da ön plan çimi zemin dışı canlı yeşil mi (sonbahar isteniyorsa)? Yapraklar mevsime uyuyor mu?
- Yağmur "çizik ekran" gibi beyaz çizgi kümesi mi? (`amount` düşür.) Hava sahnesinde şimşek tüm kareyi beyazlatıyor mu? (olmamalı.)
- Su yansıması var ve yağmurla bükülüyor mu (`warp: false` ile yan yana kıyasla)?
- Aynı ağaç tekrar ediyor mu (tohum/ölçek aynı)? Yazı, logo, ek öğe eklenmedi.

## Kurallar
- **Önce tek kare, sonra video.** Klibi kareye bakmadan başlatma. Klipte başlangıç, orta ve son kareden birer still çıkarıp bak.
- **Dondurulmuş kare koyma:** sahne hareketli render edilir, hareketsiz an da olsa.
- Yakın plan için çıktıyı büyütme: `view`/`zoom` ile **yerel olarak** render al (keskin çıkar).
- Sayıları hazır ayarların kullandığı aralıkta tut: `halation ≤ 0.15`, `haze ≤ 0.9`, `rim ≤ 1.8`, yağmurun yakın katmanı soluk ve ince. Aşırısı "filtre" gibi görünür.
- Tüm kareyi kısmak/koyulaştırmak yok (fırtınada karanlık uzaktan yakına gelir); yağmur bulutlardan önce başlamaz; şimşek 2 kare açık, 2 kare kapalı.
- Boyama döngüsüne `Math.random` ekleme; renk için bile olsa hash kullan (yoksa tüm yerleşim kayar).
- Render ağırdır: `--concurrency=4` (küçük makinede daha az), taslakta `--scale=0.5`; her tarayıcı sekmesi sahneyi bir kez boyar (30–85 sn) ve ilk karesi o kadar geç gelir, bu yüzden her zaman `--timeout=300000`.

## Süre tahmini (kullanıcıya baştan söyle)
Ölçüldü (MacBook, Apple M5, 16 GB; makineye göre değişir):
| İş | Süre |
|---|---|
| tepe, kendi ağaçların (`WindClip`) tek kare | 5–7 sn |
| tam tepe sahnesi (`Hillside-still`) tek kare | 30–40 sn (ilk seferde ~85 sn) |
| yağmurlu veranda tek kare | ~13 sn |
| yağmurlu gölet yakın plan tek kare | ~33 sn |
| 3 sn'lik taslak klip (`--scale=0.5`): tepe / veranda | ~9 sn / ~31 sn |
| tam sahne klibi 20–24 sn, 1080p | on dakikalar (önceki ölçüm: 24 sn'lik özel sahne, yarım çözünürlük, 10 dk) |
| hava ve ışık tek kare | ağır, uzun sürebilir; her zaman 5 dk sınırla dene (aşağıya bak) |

### Hava motoru uyarısı (WebGL2, ağır)
Hava sahnesi WebGL2 kullanır ve GPU belleğini çok yer. Bellek azsa WebGL bağlamı kaybolabilir ("Highland shader:" hatası); `cpu2d.ts` bu hatayı kaldırır ama kare yavaşlar. Kullanıcı hava seçerse önce `Weather-still` ile **5 dk sınırlı** dene (`--timeout=300000`); bitmezse zorlama, yağmur ya da tepe sahnesine yönlendir.

## Kullanıcı kalıcı bir şey isterse
"Hep sonbahar olsun", "yağmur hep sağanak" gibi bir istek gelirse bu dosyadaki ilgili varsayılanı (aşağıdaki liste) güncelle ve bundan sonra ona uy.

Varsayılanlar: gün saati öğleden sonra, mevsim yaz, rüzgâr sabit esinti + ~7. sn'de bir güçlü hamle, hava dönüşümü 20 sn (altın saat → fırtına → sis → kar), yağmur `amount: 1` ve ~9° eğim, kamera düşük 1,35 m ve 20 sn yaklaşma, boyut 1920x1080, 30 fps.

## Güvenlik ve lisans
Kod yalnız `react` ve `remotion` import eder; ağ, `eval`, dosya erişimi yoktur. Motor dosyalarında ağ/çalıştırma kodu **ekleme**. Lisans MIT: `LICENSE` dosyası her kopyada kalır.
