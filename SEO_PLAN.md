# cihanduran.com — SEO planı

## Neden indekslenmiyordu (2026-11-26 tespiti)

1. Vercel middleware Googlebot'a içeriksiz, kendine `meta refresh` yapan bir sayfa veriyordu.
2. Apex `cihanduran.com` → `www` 307, ama tüm canonical'lar apex'i gösteriyordu: döngü.
3. React SPA: HTML gövdesi boştu.
4. Bilinmeyen adresler 200 dönüyordu (soft 404).
5. 48 lokasyon sayfası şehir adı değiştirilmiş kopyaydı (doorway page).

Yeni sitede beşi de çözüldü: statik HTML, tek canonical host, tek adımlı 301'ler, gerçek 404, kopya sayfalar kaldırılıp yönlendirildi.

## Yayından hemen sonra (Cihan + Claude)

- [ ] **Google Search Console** → "Alan adı" mülkü ekle: `cihanduran.com`. Doğrulama TXT kaydını Cloudflare DNS'e ekle.
- [ ] Search Console → Site haritaları → `https://cihanduran.com/sitemap-index.xml` gönder.
- [ ] URL denetimi → şu adresler için "Dizine eklenmesini iste": `/`, `/drone-cekimi-bodrum`, `/fotograf-video-cekimi-bodrum`, `/yapay-zeka-yazilim`, `/isler`, `/hakkimda`, `/iletisim`.
- [ ] Eski Vercel mülkü (`www.cihanduran.com`) varsa Search Console'da "Adres değişikliği" gerekmez (aynı alan adı); yalnız eski mülkü izlemeye devam et.
- [ ] **Bing Webmaster Tools** → "Search Console'dan içe aktar".
- [ ] 1–2 hafta sonra: Search Console → Sayfalar raporu; "Yönlendirmeli sayfa" ve "Bulunamadı (404)" listelerini kontrol et.

## Site dışı (en büyük etki)

- [ ] **Google İşletme Profili**: ad "Cihan Duran", kategori (Drone fotoğrafçısı / Web tasarımcısı), hizmet bölgesi Bodrum + Muğla, telefon `+90 541 575 55 20`, web sitesi `https://cihanduran.com`. Drone ve fotoğraf işlerinden en az 10 görsel.
- [ ] **Müşterilerden yorum iste**: `/isler`'deki 20 işletmeden. İşletme Profili yorumları yerel sıralamanın en güçlü sinyali.
- [ ] **Müşteri sitelerinden geri bağlantı**: ayrıntı aşağıda, "Backlink planı" → 2.
- [ ] NAP tutarlılığı: ad, telefon ve şehir her yerde (Instagram, LinkedIn, İşletme Profili, dizinler) aynı.

## İçerik (sürekli)

- [ ] Hizmet sayfalarına gerçek görseller (drone, fotoğraf) — `npm run check:placeholders`.
- [ ] Her vaka sayfasına "müşterinin ihtiyacı ve sonuç" paragrafı (YAML'deki `TODO(cihan)` notu).
- [ ] İngilizce sürüm (yabancı villa sahipleri, yat sahipleri). "bodrum photographer", "bodrum drone", "bodrum villa photography" gibi İngilizce aramalar şu an hiçbir sayfayla karşılanmıyor.

---

## Anahtar kelime haritası (2026-12-13)

Kaynak: Google otomatik tamamlama (tr-TR) ve arama sonuçlarının elle incelenmesi. Hacim aracı kullanılmadı;
sıralama göreli. Search Console açıldıktan sonra gerçek gösterim verisiyle güncellenmeli.

**Rekabet durumu:** "Bodrum drone çekimi", "Bodrum emlak fotoğrafçısı", "Bodrum web tasarım" aramalarında ilk sıralar
Armut ilan sayfaları, haber siteleri ve dizinler (FirmaSeç, TechBehemoths, GoodFirms). Hizmete odaklı, portfolyolu bir
yerel site yok. Teknik altyapısı sağlam bir site için rekabet zayıf.

| Sayfa | Ana anahtar kelime | Yan anahtar kelimeler |
|---|---|---|
| `/drone-cekimi-bodrum` | bodrum drone çekimi | drone çekimi fiyatları, arsa drone çekimi, düğün drone çekimi, emlak drone çekimi, bodrum drone kiralama |
| `/fotograf-video-cekimi-bodrum` | bodrum fotoğrafçı (ticari) | bodrum emlak fotoğrafçısı, bodrum mekan fotoğrafçısı, yalıkavak fotoğrafçı, otel fotoğraf çekimi fiyatları |
| `/yapay-zeka-yazilim` | bodrum web tasarım | muğla web tasarım, bodrum yazılım firmaları, bodrum yazılımcı, otel web sitesi, web sitesi yaptırmak |
| `/isler/oteller` | bodrum otel fotoğraf çekimi | otel tanıtım videosu, profesyonel otel fotoğraf çekimi |
| `/isler/yatlar-tekneler` | bodrum yat fotoğraf çekimi | tekne fotoğraf çekimi, yat çekimi, gulet fotoğraf |
| `/isler/villalar-gayrimenkul` | bodrum villa fotoğraf çekimi | villa fotoğraf çekimi, emlak drone çekimi, arsa drone videosu |
| `/isler/restoran-kafe-beach` | bodrum restoran fotoğraf çekimi | beach club çekimi, mekan fotoğrafçısı |
| `/isler/marka-kurumsal` | bodrum tanıtım filmi | bodrum reklam çekimi, kurumsal tanıtım videosu |
| `/isler/etkinlikler` | bodrum düğün drone çekimi | etkinlik çekimi, evlenme teklifi çekimi |
| `/isler/yazilim` | bodrum web tasarım referansları | web sitesi örnekleri (otel, klinik, hukuk) |

Gelecekte ayrı sayfa olabilecekler (talep görülürse, Search Console verisiyle): "drone çekimi fiyatları" için bir
fiyatlandırma rehberi, "arsa drone çekimi" için ayrı bir hizmet sayfası. Şehir adı değiştirilmiş kopya sayfa **açılmaz**
(eski sitenin indekslenmeme nedenlerinden biri).

## İç bağlantı yapısı (2026-12-13'te kuruldu)

Önce: kategori bağlantılarının hepsi `/isler#oteller` biçimindeydi. Google `#` sonrasını görmediği için 135 çekimin
kategori sayfası yoktu; "benzer projeler" her sayfada kategorinin ilk 4 işini gösterdiği için bağlantılar birkaç
sayfada toplanıyordu.

Şimdi:

- **7 kategori sayfası** `/isler/<kategori>` (metinler `src/content/kategoriler/`): anahtar kelimeli başlık, giriş,
  kategorinin bütün projeleri, kapsam metni ve "İlgili hizmetler".
- **İş sayfası** → breadcrumb'da kategori, "İlgili hizmetler" kutusunda kategori sayfası + hizmet sayfaları
  (anahtar kelimeli bağlantı metni), "Diğer … projeleri" kategoride **dönen komşular** (`neighbors()`): her proje
  en az 4 kardeşinden bağlantı alır.
- **Hizmet sayfaları** → kapsam kartlarından kategori sayfalarına, "Kategoriye göre referanslar" metninden kategorilere,
  yazılım sayfasında sektör sektör tek tek müşteri projelerine.
- **Footer** her sayfadan 7 kategori sayfasına; ana sayfa, `/isler` ve hakkımda da kategorilere bağlanır.
- **Şema:** BreadcrumbList'te `item` adresleri (önceden eksikti, Google bunu hata sayar); kategori sayfalarında
  CollectionPage + ItemList.
- **Testler** (`tests/build-output.test.mjs`): kırık iç bağlantı yok, `/isler#` kalmadı, her sayfa ≥ 3 sayfadan
  bağlantı alır, her proje kendi kategori sayfasından bağlantı alır, breadcrumb `item`'ları mutlak.

## Backlink planı

Öncelik sırası: etki / emek. Hiçbiri ücretli bağlantı, bağlantı ağı (PBN) ya da toplu dizin kaydı değildir;
Google bunları cezalandırır.

1. - [ ] **Google İşletme Profili** (yukarıda). Yerel aramada ("yakınımdaki drone çekimi") tek başına en büyük etki.
   Ardından aynı bilgilerle **Bing Places**, **Apple Business Connect** ve **Yandex Business** (Rus ziyaretçiler).
2. - [ ] **Müşteri siteleri (24 site, kontrol sizde).** Kurallar:
   - Bağlantı metni markalı olsun: "Web tasarım: Cihan Duran". "Bodrum web tasarım" gibi tam eşleşen metin
     24 sitenin her sayfasında tekrarlanırsa Google bunu bağlantı şeması sayabilir.
   - Hedef, müşterinin kendi proje sayfası: `https://cihanduran.com/isler/<slug>`. İlgili ve doğal.
   - Her sayfanın footer'ı yerine yalnız ana sayfa ya da "Hakkımızda"/künye bölümü daha güvenli. Footer'da
     kalacaksa `rel="nofollow"` eklenebilir; marka bilinirliği yine işler.
3. - [ ] **Fotoğraf kredileri.** Çekim yapılan otel, tekne ve emlak firmalarının siteleri (Barbaros Yachting, Mucho,
   Network Gayrimenkul, oteller…) görselleri kullanırken "Fotoğraf: Cihan Duran" + bağlantı. Fotoğrafçılıkta en doğal
   bağlantı türü budur; teslim e-postasına standart bir rica cümlesi eklemek yeterli.
4. - [ ] **Armut profili.** "Bodrum mekan fotoğrafçısı", "Bodrum emlak video çekimi" aramalarında ilk sırada Armut
   kategori sayfaları var. Profil hem bu trafiği yakalar hem de profilden siteye bağlantı verir.
5. - [ ] **Web tasarım dizinleri** ("Bodrum web tasarım" sonuçlarında görünenler): TechBehemoths (Bodrum'da tek firma
   listeli), GoodFirms, FirmaSeç. Ücretsiz profil, portfolyo bağlantısıyla.
6. - [ ] **Yerel basın: drone görüntüsü.** DHA, İHA ve yerel muhabirler Bodrum haberlerinde drone görüntüsü kullanıyor
   (deniz çekilmesi, yangın, Kral Yolu). Haber değeri olan bir görüntüyü "Görüntü: Cihan Duran / cihanduran.com"
   kredisiyle ücretsiz vermek, haber sitelerinden yüksek otoriteli bağlantı getirir. Paydesk / Journalist.net drone
   pilotu listelerinde Bodrum'dan kimse yok; profil açılabilir.
7. - [ ] **Portfolyo platformları:** Behance (web işleri), Vimeo ve YouTube (drone videoları; açıklamada ilgili
   `/isler/...` bağlantısı), Instagram ve LinkedIn biyografisi. Bağlantıların çoğu nofollow'dur ama marka aramalarını
   ve görsel aramada görünürlüğü artırır.
8. - [ ] **Bodrum Ticaret Odası (BODTO)** üyeliği varsa üye bilgilerinde web sitesi alanı.
9. - [ ] **Sektör yazıları.** Müşteri sitelerinde ya da emlak/turizm bloglarında konuk yazı: "Villa ilanı için fotoğraf
   nasıl hazırlanır", "Otel sitesinde rezervasyonu artıran 5 görsel". Yazı içi tek, bağlamlı bağlantı.
