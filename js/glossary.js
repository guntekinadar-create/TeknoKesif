/* Basit, alfabetik ve yazdıkça filtrelenen teknoloji sözlüğü. */
(() => {
  const terms = [
    { term: 'Algoritma', definition: 'Bir problemi çözmek veya işi tamamlamak için izlenen, belirli sıradaki adımlar bütünüdür.' },
    { term: 'Anakart', definition: 'İşlemci, bellek ve diğer bileşenleri birbirine bağlayan ana devre kartıdır.' },
    { term: 'BIOS', definition: 'Bilgisayar açılırken temel donanımı başlatan ve işletim sisteminin yüklenmesine yardımcı olan firmware arayüzüdür.' },
    { term: 'Bulut bilişim', definition: 'Sunucu, depolama veya yazılım gibi bilişim kaynaklarına internet üzerinden erişip kullanma yaklaşımıdır.' },
    { term: 'CPU', definition: 'Merkezî işlem birimi; program komutlarını işler ve bilgisayarın temel hesaplamalarını yürütür.' },
    { term: 'Çözünürlük', definition: 'Bir görüntüyü oluşturan yatay ve dikey piksel sayısıdır; örneğin 1920 × 1080.' },
    { term: 'Donanım', definition: 'Bilgisayarın klavye, ekran, işlemci ve disk gibi fiziksel olarak dokunulabilen parçalarıdır.' },
    { term: 'FPS', definition: 'Saniyedeki kare sayısıdır. Videoda veya oyunda görüntünün ne kadar sık yenilendiğini belirtir.' },
    { term: 'GHz', definition: 'Gigahertz, saniyede bir milyar çevrime karşılık gelen frekans birimidir; işlemci saat hızında kullanılır.' },
    { term: 'GPU', definition: 'Grafik işlem birimidir. Görüntü oluşturma ve paralel hesaplama gibi işlerde çok sayıda işlemi yürütebilir.' },
    { term: 'HDD', definition: 'Veriyi manyetik plakalar üzerinde saklayan, hareketli parçalara sahip sabit disk türüdür.' },
    { term: 'İnternet', definition: 'Birbirine bağlı küresel bilgisayar ağlarının, ortak iletişim kuralları üzerinden oluşturduğu ağdır.' },
    { term: 'İşlemci çekirdeği', definition: 'İşlemcinin komutları yürütebilen bağımsız işlem birimlerinden biridir; birden çok çekirdek işleri paylaşabilir.' },
    { term: 'İşletim sistemi', definition: 'Donanım kaynaklarını yöneten ve uygulamaların çalışması için temel ortam sağlayan sistem yazılımıdır.' },
    { term: 'RAM', definition: 'İşlemcinin çalışan program verilerine hızlı eriştiği geçici bellektir; cihaz kapanınca içeriği kaybolur.' },
    { term: 'ROM', definition: 'Kalıcı veya yeniden yazılması sınırlı belleği tanımlamak için kullanılan salt okunur bellek terimidir; kullanım anlamı bağlama göre değişebilir.' },
    { term: 'SSD', definition: 'Veriyi flash bellek hücrelerinde saklayan, hareketli parça içermeyen kalıcı depolama birimidir.' },
    { term: 'Veri tabanı', definition: 'Bilgilerin düzenli biçimde saklanıp aranmasını, değiştirilmesini ve yönetilmesini sağlayan sistemdir.' },
    { term: 'VRAM', definition: 'Ekran kartının GPU tarafından kullanılan özel video belleğidir; grafik verilerini ve dokuları tutabilir.' },
    { term: 'Yazılım', definition: 'Bilgisayara ne yapacağını söyleyen programlar, veriler ve ilgili komutların genel adıdır.' }
  ];
  const collator = new Intl.Collator('tr', { sensitivity: 'base' });
  terms.sort((a, b) => collator.compare(a.term, b.term));
  const input = document.querySelector('#glossary-search');
  const list = document.querySelector('#glossary-list');
  const count = document.querySelector('#result-count');
  const noResults = document.querySelector('#no-results');
  const clearButton = document.querySelector('#clear-search');
  const resetButton = document.querySelector('#reset-search');
  if (!input || !list || !count || !noResults) return;
  const normalize = value => value.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i');
  function render(query = '') {
    const q = normalize(query.trim());
    const filtered = terms.filter(item => normalize(`${item.term} ${item.definition}`).includes(q));
    list.replaceChildren();
    filtered.forEach(item => {
      const article = document.createElement('article'); article.className = 'term-card';
      const letter = document.createElement('span'); letter.className = 'term-letter'; letter.setAttribute('aria-hidden', 'true'); letter.textContent = item.term.charAt(0).toLocaleUpperCase('tr-TR');
      const body = document.createElement('div'); const title = document.createElement('h3'); title.textContent = item.term; const description = document.createElement('p'); description.textContent = item.definition; body.append(title, description); article.append(letter, body); list.append(article);
    });
    noResults.hidden = filtered.length !== 0;
    count.textContent = q ? `${filtered.length} terim bulundu.` : `${terms.length} terim alfabetik sırada gösteriliyor.`;
    clearButton.hidden = !input.value;
  }
  input.addEventListener('input', () => render(input.value));
  const clear = () => { input.value = ''; render(); input.focus(); };
  clearButton.addEventListener('click', clear);
  resetButton.addEventListener('click', clear);
  document.addEventListener('keydown', event => {
    if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) { event.preventDefault(); input.focus(); }
    if (event.key === 'Escape' && document.activeElement === input && input.value) clear();
  });
  render();
})();
