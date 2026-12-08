# TeknoKeşif

**Teknolojiyi Keşfet, Geleceği Yakala!** Öğrenciler için Türkçe, statik teknoloji bilgi platformu.

## Proje yapısı

```text
TeknoKesis/
├── index.html          # Ana sayfa ve keşif kartları
├── hardware.html       # Donanım açıklamaları ve karşılaştırma aracı
├── glossary.html       # Alfabetik, aranabilir teknoloji sözlüğü
├── ai-guide.html       # Yapay zekâ rehberi ve sayfa içi içerik menüsü
├── 404.html            # Bulunamayan sayfa için geri dönüş
├── README.md           # Bu rehber
├── TODO.md             # İstenen özelliklerin teslim takibi
├── manus-routes.json   # Platform önizlemesi için statik sayfa rotaları
├── css/
│   └── style.css       # Ortak duyarlı tasarım ve erişilebilirlik stilleri
├── js/
│   ├── main.js         # Mobil menü ve başa dönme düğmesi
│   ├── glossary.js     # Sözlük verisi, sıralama ve canlı arama
│   └── hardware.js     # Örnek bileşenleri seçme ve karşılaştırma tablosu
└── assets/
    ├── favicon.svg     # TeknoKeşif simgesi
    └── images/         # Görsel eklemek için boş klasör
```

Proje HTML5, CSS3 ve Vanilla JavaScript kullanır; derleme adımı, çerçeve, API anahtarı, sunucu veya dış kütüphane gerekmez. CSS’teki çizimler dosyanın içinde oluşturulmuştur. Tüm sayfa bağlantıları göreli olduğundan depo kökünden yayımlamada ve GitHub Pages proje alt yolunda çalışır.

Donanım karşılaştırıcısındaki adlar ve teknik özellikler **eğitsel amaçlı temsili senaryolardır**; gerçek marka/model, fiyat veya performans verisi değildir. Daha fazla örnek eklemek için `js/hardware.js` içindeki `catalog` nesnesine kayıt ekleyebilirsin. Bir kayıt `id`, `name` ve `specs` alanlarından oluşur. Sözlüğün verileri `js/glossary.js` dosyasının başındaki `terms` listesinde; sayfa görünümü `css/style.css` içindedir.

## Yerel olarak deneme

Dosyaları indirip `index.html` dosyasını tarayıcıda açabilirsin. İstersen VS Code Live Server gibi bir yerel statik sunucu da kullanabilirsin. Sözlük arama kutusunu, donanım seçimlerini/ekleme-çıkarma işlemlerini, mobil menüyü, sayfa bağlantılarını ve geri dönüş düğmesini dene. Karşılaştırma işlevi JavaScript gerektirir; diğer içerikler JavaScript kapalı olsa da okunabilir.

## GitHub Pages ile ücretsiz yayımlama

1. [GitHub](https://github.com/) sayfasını açıp **Sign up** seçeneğiyle hesap oluştur; e-posta adresini doğrula.
2. Hesabına giriş yaptıktan sonra **New repository** düğmesine bas. Depo adı gir (örneğin `teknokesif`), görünürlüğü **Public** seç ve **Create repository** düğmesine bas. Depo adında boşluk kullanma.
3. Depo ana sayfasında **Add file → Upload files** seç. Bu proje klasörünün içindeki dosya ve klasörleri yükle: özellikle `index.html` depo kökünde olmalı; `css`, `js`, `assets` klasörleri de aynı seviyede görünmeli. Klasörün kendisini bir katman daha içeri koyma. **Commit changes** ile yüklemeyi kaydet.
4. Depoda **Settings** sekmesine, ardından sol menüde **Pages** bölümüne gir.
5. **Build and deployment** altında **Deploy from a branch** seç. Branch olarak **main**, klasör olarak **/(root)** seçip **Save** düğmesine bas.
6. Birkaç dakika sonra aynı Pages bölümünde **Your site is live at** biçiminde yayımlanmış adres gösterilir. Site adresi genellikle `https://KULLANICI-ADIN.github.io/DEPO-ADI/` olur. Bu adresi açıp sayfaları kontrol et. İlk yayımlama birkaç dakika sürebilir.
7. Sonradan değişiklik yapmak için yeni dosyaları yükle veya GitHub arayüzünde dosyayı düzenle ve **Commit changes** yap. Pages, `main` dalındaki kök klasörden yeniden yayımlar.

Ana sayfadaki geri bildirim alanı mesajı yalnızca ziyaretçinin panosuna kopyalar; bu statik sitede veri hiçbir yere gönderilmez. İletmek isterse metni kendi seçtiği iletişim yoluyla paylaşabilir. GitHub kullanıcı adı ve depo adını gerçek hesabında oluşturduktan sonra yukarıdaki adres biçimindeki yer tutucuları kendi değerlerinle değiştir. Bu dosyalar GitHub Pages’e gönderildiğinde site doğrudan çalışır; Manus önizleme ayarları yayıma dahil değildir.
