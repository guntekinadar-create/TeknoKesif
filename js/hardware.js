/* Karşılaştırmadaki tüm kayıtlar eğitim amacıyla tasarlanmış temsili senaryolardır.
   Gerçek marka/model, fiyat veya performans verisi içermez. */
(() => {
  const catalog = {
    cpu: [
      { id: 'cpu-a', name: 'İşlemci Örneği A', specs: { 'Çekirdek / izlek': '6 / 12 (temsili)', 'Saat hızı': '3,2 GHz temel · 4,4 GHz yükseltme (temsili)', 'Bellek türü': 'DDR4 / DDR5 desteği (örnek)', 'Görev': 'Genel amaçlı hesaplama' } },
      { id: 'cpu-b', name: 'İşlemci Örneği B', specs: { 'Çekirdek / izlek': '8 / 16 (temsili)', 'Saat hızı': '3,0 GHz temel · 4,2 GHz yükseltme (temsili)', 'Bellek türü': 'DDR5 desteği (örnek)', 'Görev': 'Çoklu görev senaryosu' } }
    ],
    gpu: [
      { id: 'gpu-a', name: 'Grafik Örneği A', specs: { 'Grafik belleği': '8 GB GDDR6 (temsili)', 'Bellek veriyolu': '128 bit (temsili)', 'Bağlantı': 'PCI Express (örnek)', 'Görev': 'Grafik ve paralel hesaplama' } },
      { id: 'gpu-b', name: 'Grafik Örneği B', specs: { 'Grafik belleği': '12 GB GDDR6 (temsili)', 'Bellek veriyolu': '192 bit (temsili)', 'Bağlantı': 'PCI Express (örnek)', 'Görev': 'Yüksek çözünürlüklü grafik senaryosu' } }
    ],
    ram: [
      { id: 'ram-a', name: 'Bellek Örneği A', specs: { 'Kapasite': '16 GB (temsili)', 'Tür': 'DDR4 (örnek)', 'Hız': '3200 MT/s (temsili)', 'Kullanım': 'Çalışan uygulamalar için geçici alan' } },
      { id: 'ram-b', name: 'Bellek Örneği B', specs: { 'Kapasite': '32 GB (temsili)', 'Tür': 'DDR5 (örnek)', 'Hız': '5600 MT/s (temsili)', 'Kullanım': 'Daha çok uygulama için geçici alan' } }
    ],
    ssd: [
      { id: 'ssd-a', name: 'SSD Örneği A', specs: { 'Kapasite': '512 GB (temsili)', 'Biçim / arayüz': 'M.2 NVMe (örnek)', 'Hareketli parça': 'Yok', 'Kullanım': 'Kalıcı dosya saklama' } },
      { id: 'ssd-b', name: 'SSD Örneği B', specs: { 'Kapasite': '1 TB (temsili)', 'Biçim / arayüz': '2,5 inç SATA (örnek)', 'Hareketli parça': 'Yok', 'Kullanım': 'Kalıcı dosya saklama' } }
    ],
    hdd: [
      { id: 'hdd-a', name: 'HDD Örneği A', specs: { 'Kapasite': '2 TB (temsili)', 'Dönüş hızı': '5400 RPM (temsili)', 'Arayüz': 'SATA (örnek)', 'Kullanım': 'Manyetik plakada kalıcı saklama' } },
      { id: 'hdd-b', name: 'HDD Örneği B', specs: { 'Kapasite': '4 TB (temsili)', 'Dönüş hızı': '7200 RPM (temsili)', 'Arayüz': 'SATA (örnek)', 'Kullanım': 'Manyetik plakada kalıcı saklama' } }
    ],
    motherboard: [
      { id: 'mb-a', name: 'Anakart Örneği A', specs: { 'İşlemci soketi': 'Soket türü A (temsili)', 'Bellek yuvaları': '4 × DDR4 (örnek)', 'Genişleme': 'PCIe yuvası (örnek)', 'Depolama': 'M.2 + SATA bağlantıları' } },
      { id: 'mb-b', name: 'Anakart Örneği B', specs: { 'İşlemci soketi': 'Soket türü B (temsili)', 'Bellek yuvaları': '4 × DDR5 (örnek)', 'Genişleme': 'PCIe yuvası (örnek)', 'Depolama': 'M.2 + SATA bağlantıları' } }
    ]
  };
  const labels = { cpu: 'İşlemci (CPU)', gpu: 'Ekran kartı (GPU)', ram: 'Bellek (RAM)', ssd: 'SSD', hdd: 'HDD', motherboard: 'Anakart' };
  const form = document.querySelector('#compare-form');
  const typeSelect = document.querySelector('#component-type');
  const productSelect = document.querySelector('#product-choice');
  const results = document.querySelector('#comparison-results');
  const status = document.querySelector('#compare-status');
  if (!form || !typeSelect || !productSelect || !results) return;
  const selected = [];

  function refreshChoices() {
    const type = typeSelect.value;
    const available = catalog[type].filter(product => !selected.some(item => item.id === product.id));
    productSelect.replaceChildren();
    available.forEach(product => {
      const option = document.createElement('option');
      option.value = product.id;
      option.textContent = product.name;
      productSelect.append(option);
    });
    const addButton = form.querySelector('button[type="submit"]');
    addButton.disabled = available.length === 0;
    addButton.setAttribute('aria-disabled', String(available.length === 0));
    if (!available.length) {
      const option = document.createElement('option'); option.textContent = 'Bu türdeki örnekler eklendi'; option.value = ''; productSelect.append(option);
    }
  }
  function render() {
    if (selected.length === 0) {
      results.innerHTML = '<div class="empty-state"><span aria-hidden="true">＋</span><p>Karşılaştırmak istediğin örnek bileşenleri seçip ekle.</p></div>';
      return;
    }
    const keys = [...new Set(selected.flatMap(product => Object.keys(product.specs)))];
    const table = document.createElement('table'); table.className = 'comparison-table';
    const thead = document.createElement('thead'); const headRow = document.createElement('tr');
    const first = document.createElement('th'); first.scope = 'col'; first.textContent = 'ÖZELLİK'; headRow.append(first);
    selected.forEach(product => { const th = document.createElement('th'); th.scope = 'col'; th.textContent = `${product.name} · ${labels[product.type]}`; headRow.append(th); });
    thead.append(headRow); table.append(thead);
    const tbody = document.createElement('tbody');
    keys.forEach(key => { const row = document.createElement('tr'); const th = document.createElement('th'); th.scope = 'row'; th.textContent = key; row.append(th); selected.forEach(product => { const td = document.createElement('td'); td.textContent = product.specs[key] || '—'; row.append(td); }); tbody.append(row); });
    const removeRow = document.createElement('tr'); const removeHeading = document.createElement('th'); removeHeading.scope = 'row'; removeHeading.textContent = 'İşlem'; removeRow.append(removeHeading);
    selected.forEach(product => { const td = document.createElement('td'); const button = document.createElement('button'); button.type = 'button'; button.className = 'remove-item'; button.dataset.remove = product.id; button.textContent = 'Listeden çıkar'; button.setAttribute('aria-label', `${product.name} karşılaştırmadan çıkar`); td.append(button); removeRow.append(td); });
    tbody.append(removeRow); table.append(tbody);
    const toolbar = document.createElement('div'); toolbar.className = 'comparison-toolbar';
    const count = document.createElement('span'); count.textContent = `${selected.length} örnek bileşen karşılaştırılıyor`;
    const clear = document.createElement('button'); clear.type = 'button'; clear.dataset.clear = 'true'; clear.textContent = 'Tümünü temizle'; toolbar.append(count, clear);
    results.replaceChildren(toolbar, table);
  }
  typeSelect.addEventListener('change', refreshChoices);
  form.addEventListener('submit', event => {
    event.preventDefault();
    const type = typeSelect.value; const product = catalog[type].find(item => item.id === productSelect.value);
    if (!product || selected.some(item => item.id === product.id)) return;
    selected.push({ ...product, type });
    render(); refreshChoices();
    status.textContent = `${product.name} karşılaştırmaya eklendi. ${selected.length} bileşen tabloda.`;
  });
  results.addEventListener('click', event => {
    const remove = event.target.closest('[data-remove]');
    if (remove) {
      const index = selected.findIndex(item => item.id === remove.dataset.remove);
      if (index >= 0) { const [item] = selected.splice(index, 1); render(); refreshChoices(); status.textContent = `${item.name} karşılaştırmadan çıkarıldı.`; }
    }
    if (event.target.closest('[data-clear]')) { selected.length = 0; render(); refreshChoices(); status.textContent = 'Karşılaştırma listesi temizlendi.'; }
  });
  refreshChoices();
})();
