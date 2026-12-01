// -------------------------------------------------------------------------
// 1. MULTI-PAGE REDIRECT & MOBILE DRAWER CONTROLLER
// -------------------------------------------------------------------------
const pageRoutes = {
    beranda: 'index.html',
    katalog: 'katalog.html',
    kain: 'kain.html',
    galeri: 'galeri.html',
    ukuran: 'ukuran.html',
    testimoni: 'testimoni.html',
    order: 'order.html'
  };
  
  function switchPage(pageKey) {
    if (pageRoutes[pageKey]) {
      window.location.href = pageRoutes[pageKey];
    }
  }
  
  const mobileDrawerBtn = document.getElementById('mobileDrawerBtn');
  if (mobileDrawerBtn) {
    mobileDrawerBtn.addEventListener('click', () => {
      document.getElementById('mobileDrawer').classList.toggle('hidden');
    });
  }
  
  function openCalculatorFromHome() {
    window.location.href = 'katalog.html#estimatorBox';
  }
  
  // -------------------------------------------------------------------------
  // 2. CATALOG DATA, FILTERING & REAL-TIME ESTIMATOR
  // -------------------------------------------------------------------------
  const catalogServices = [
    {
      id: 'kebaya',
      category: 'kebaya',
      categoryLabel: 'Kebaya & Pesta',
      title: 'Kebaya Wisuda & Akad',
      price: 220000,
      priceText: 'Mulai Rp 220.000',
      days: '10–14 Hari Kerja',
      badge: 'Best Seller',
      img: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=750&q=80',
      caption: 'Kebaya kutubaru, kebaya modern brokat, bustier terpisah maupun menyatu, hingga aplikasi payet mutiara jahit tangan.'
    },
    {
      id: 'gamis',
      category: 'gamis',
      categoryLabel: 'Gamis & Dress',
      title: 'Gamis & Dress Pesta',
      price: 160000,
      priceText: 'Mulai Rp 160.000',
      days: '7–10 Hari Kerja',
      badge: 'Favorit Bridesmaid',
      img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=750&q=80',
      caption: 'Dress satin bridesmaid, gamis harian wudhu-friendly, hingga gaun pesta model drapery lengkap dengan furing lembut.'
    },
    {
      id: 'batik',
      category: 'batik',
      categoryLabel: 'Kemeja & Batik',
      title: 'Kemeja Batik & Koko',
      price: 125000,
      priceText: 'Mulai Rp 125.000',
      days: '5–7 Hari Kerja',
      badge: 'Motif Sanggit',
      img: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=750&q=80',
      caption: 'Kemeja batik pria dengan teknik sambung motif simetris di kancing depan, kerah kokoh, serta opsi lapis furing katun hero.'
    },
    {
      id: 'blouse',
      category: 'gamis',
      categoryLabel: 'Gamis & Dress',
      title: 'Blouse, Tunik & Rok',
      price: 95000,
      priceText: 'Mulai Rp 95.000',
      days: '4–6 Hari Kerja',
      badge: 'Daily Chic',
      img: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=750&q=80',
      caption: 'Atasan kantor, tunik kasual, rok lilit satin, rok span belah belakang, hingga celana kulot high-waist yang rapi.'
    },
    {
      id: 'seragam',
      category: 'seragam',
      categoryLabel: 'Seragam Keluarga',
      title: 'Seragam Keluarga & Bridesmaid',
      price: 150000,
      priceText: 'Mulai Rp 150.000 / pcs',
      days: '10–14 Hari Kerja',
      badge: 'Diskon 10% (≥4 Pcs)',
      img: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=750&q=80',
      caption: 'Paket sarimbit keluarga untuk momen pernikahan, lamaran, atau Lebaran. Bisa kombinasi model ayah, ibu, dan anak.'
    },
    {
      id: 'permak',
      category: 'permak',
      categoryLabel: 'Permak',
      title: 'Permak & Modifikasi Baju',
      price: 35000,
      priceText: 'Mulai Rp 35.000',
      days: '2–4 Hari Kerja',
      badge: 'Layanan Cepat',
      img: 'https://images.unsplash.com/photo-1520006403909-838d6b92c22e?auto=format&fit=crop&w=750&q=80',
      caption: 'Mengecilkan pinggang kebaya/gamis, memotong panjang celana dengan jahitan asli, ganti resleting Jepang, hingga remodel baju.'
    }
  ];
  
  function renderCatalog(filter = 'all') {
    const grid = document.getElementById('catalogGrid');
    if (!grid) return;
    const items = filter === 'all' ? catalogServices : catalogServices.filter(s => s.category === filter);
  
    grid.innerHTML = items.map(s => `
      <article class="editorial-card bg-white rounded-3xl overflow-hidden border border-[#E7DFD5] flex flex-col">
        <div class="relative h-60 overflow-hidden">
          <img src="${s.img}" alt="${s.title}" class="w-full h-full object-cover hover:scale-105 transition duration-500" onerror="this.src='https://placehold.co/700x500/F6E7E2/C26449?text=${encodeURIComponent(s.title)}'">
          <span class="absolute top-3.5 left-3.5 bg-espresso/85 backdrop-blur text-cream text-[11px] font-semibold px-3 py-1 rounded-full">${s.badge}</span>
        </div>
        <div class="p-6 flex-1 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between text-xs mb-1.5">
              <span class="font-bold text-terracotta">${s.priceText}</span>
              <span class="text-espresso-soft"><i class="fa-regular fa-clock mr-1"></i>${s.days}</span>
            </div>
            <h3 class="font-serif text-2xl font-bold mb-2">${s.title}</h3>
            <p class="text-xs text-espresso-soft leading-relaxed mb-5">${s.caption}</p>
          </div>
          <button onclick="selectServiceForEstimator(${s.price}, '${s.title}', ${s.category === 'seragam' ? 4 : 1})" class="w-full py-3 px-4 rounded-xl bg-cream hover:bg-terracotta hover:text-white text-espresso font-semibold text-xs border border-[#E7DFD5] transition flex items-center justify-center gap-2">
            <i class="fa-solid fa-calculator"></i>
            <span>Pilih & Hitung di Kalkulator</span>
          </button>
        </div>
      </article>
    `).join('');
  }
  renderCatalog('all');
  
  function filterCatalog(cat, btn) {
    document.querySelectorAll('.cat-filter-btn').forEach(b => {
      b.classList.remove('bg-espresso', 'text-cream', 'shadow-md');
      b.classList.add('bg-white', 'text-espresso', 'border', 'border-[#E7DFD5]');
    });
    btn.classList.add('bg-espresso', 'text-cream', 'shadow-md');
    btn.classList.remove('bg-white', 'text-espresso', 'border', 'border-[#E7DFD5]');
    renderCatalog(cat);
  }
  
  function selectServiceForEstimator(price, title, qty = 1) {
    const sel = document.getElementById('estGarment');
    if (!sel) return;
    for (let i = 0; i < sel.options.length; i++) {
      if (parseInt(sel.options[i].value) === price) {
        sel.selectedIndex = i;
        break;
      }
    }
    document.getElementById('estQty').value = qty;
    runEstimator();
    document.getElementById('estimatorBox').scrollIntoView({ behavior: 'smooth' });
  }
  
  let currentEstimateNote = "";
  
  function runEstimator() {
    const garmentSel = document.getElementById('estGarment');
    if (!garmentSel) return;
  
    const basePrice = parseInt(garmentSel.value);
    const garmentLabel = garmentSel.options[garmentSel.selectedIndex].getAttribute('data-label');
    const qty = Math.max(1, parseInt(document.getElementById('estQty').value) || 1);
  
    const detailSel = document.getElementById('estDetail');
    const detailPrice = parseInt(detailSel.value);
    const baseDays = parseInt(detailSel.options[detailSel.selectedIndex].getAttribute('data-days'));
  
    const fabricPrice = parseInt(document.getElementById('estFabric').value);
    const isExpress = document.getElementById('estExpress').checked;
    const expressPrice = isExpress ? 50000 : 0;
  
    const subtotal = (basePrice + detailPrice + fabricPrice + expressPrice) * qty;
    const discount = qty >= 4 ? Math.round(subtotal * 0.10) : 0;
    const grandTotal = subtotal - discount;
  
    const timeLabel = isExpress ? '3–4 Hari Kerja (Kilat)' : `${baseDays}–${baseDays + 3} Hari Kerja`;
    document.getElementById('estTimeBadge').textContent = `⏱️ ${timeLabel}`;
  
    let rows = `
      <div class="flex justify-between">
        <span class="text-cream/75">${garmentLabel} (${qty} pcs)</span>
        <span class="font-semibold">Rp ${(basePrice * qty).toLocaleString('id-ID')}</span>
      </div>
    `;
    if (detailPrice > 0) {
      rows += `
        <div class="flex justify-between">
          <span class="text-cream/75">Furing / Payet Detail</span>
          <span class="font-semibold">+ Rp ${(detailPrice * qty).toLocaleString('id-ID')}</span>
        </div>
      `;
    }
    if (fabricPrice > 0) {
      rows += `
        <div class="flex justify-between">
          <span class="text-cream/75">Bahan Kain dari Muzalia</span>
          <span class="font-semibold">+ Rp ${(fabricPrice * qty).toLocaleString('id-ID')}</span>
        </div>
      `;
    }
    if (isExpress) {
      rows += `
        <div class="flex justify-between text-dusty">
          <span>Prioritas Express</span>
          <span class="font-semibold">+ Rp ${(expressPrice * qty).toLocaleString('id-ID')}</span>
        </div>
      `;
    }
    if (discount > 0) {
      rows += `
        <div class="flex justify-between text-[#4ADE80] font-semibold">
          <span>🎉 Diskon Paket Keluarga (10%)</span>
          <span>- Rp ${discount.toLocaleString('id-ID')}</span>
        </div>
      `;
    }
  
    document.getElementById('estBreakdown').innerHTML = rows;
    document.getElementById('estTotalText').textContent = `Rp ${grandTotal.toLocaleString('id-ID')}`;
  
    currentEstimateNote = `Simulasi Kalkulator: ${garmentLabel} (${qty} pcs) — Estimasi Rp ${grandTotal.toLocaleString('id-ID')} (${timeLabel})`;
  }
  runEstimator();
  
  function sendEstimateToOrder() {
    localStorage.setItem('muzaliaPrefillNote', currentEstimateNote + "\nDetail ukuran (LD / Pinggang / Tinggi): ");
    window.location.href = 'order.html';
  }
  
  // -------------------------------------------------------------------------
  // 3. FABRIC GUIDE DATA (6 FABRICS)
  // -------------------------------------------------------------------------
  const fabricsList = [
    {
      name: "Armani Silk",
      tag: "Ultra Soft • Matte Luxury",
      drape: 96,
      breathable: 88,
      bestFor: "Gaun Bridesmaid, Gamis Pesta, Blouse Elegan",
      care: "Cuci lembut dengan tangan (handwash), hindari memeras terlalu kuat, setrika suhu rendah dari bagian dalam.",
      tip: "Sangat jatuh mengikuti tubuh tanpa mencetak lekuk berlebihan jika dipadukan pola A-line."
    },
    {
      name: "Brokat Prancis & Tile Payet",
      tag: "Intricate • Bridal & Graduation",
      drape: 72,
      breathable: 80,
      bestFor: "Kebaya Wisuda, Kebaya Akad, Tunik Lamaran",
      care: "Jangan dicuci mesin. Rendam sebentar dengan deterjen cair lembut dan jemur di tempat teduh.",
      tip: "Wajib dipasangkan furing Maxmara atau Satin Velvet dengan ukuran meter yang sama agar motif brokat menonjol."
    },
    {
      name: "Katun Toyobo Fodu",
      tag: "Cool • Structured • Daily",
      drape: 75,
      breathable: 98,
      bestFor: "Gamis Harian, Kemeja Koko Pria, Sarimbit Keluarga",
      care: "Mudah dicuci dan disetrika dengan suhu sedang. Warna sangat awet dan tidak berbulu.",
      tip: "Pilihan paling aman dan nyaman dipakai seharian penuh saat acara keluarga maupun aktivitas kerja."
    },
    {
      name: "Linen Rami Premium",
      tag: "Natural Texture • Effortless",
      drape: 82,
      breathable: 95,
      bestFor: "Midi Dress Kasual, Tunik, Kulot High-Waist, Outer",
      care: "Sebaiknya rendam kain dalam air bersih sebelum dijahit karena serat alami linen sedikit menyusut.",
      tip: "Memberikan tampilan klasik minimalis yang mahal dan sangat sejuk di cuaca tropis."
    },
    {
      name: "Satin Roberto Cavalli",
      tag: "Soft Glow • Budget Friendly",
      drape: 90,
      breathable: 82,
      bestFor: "Seragam Bridesmaid, Furing Kebaya, Rok Lilit",
      care: "Setrika uap atau suhu rendah agar permukaan satin tetap halus dan tidak mengilap gosong.",
      tip: "Memiliki kilau doff yang sopan dan harga ekonomis untuk pemesanan seragam rombongan."
    },
    {
      name: "Ceruty Babydoll",
      tag: "Airy • Layering & Ruffles",
      drape: 98,
      breathable: 90,
      bestFor: "Gamis Layer/Ruffle, Dress Syar'i, Outer Kimono",
      care: "Gunakan jarum halus saat menjahit. Karena sifatnya menerawang, wajib menggunakan lapisan furing penuh.",
      tip: "Sangat cantik untuk model lengan balon atau rok bertingkat karena efek melayangnya yang ringan."
    }
  ];
  
  function renderFabrics() {
    const grid = document.getElementById('fabricCardsGrid');
    if (!grid) return;
    grid.innerHTML = fabricsList.map(f => `
      <article class="editorial-card bg-white rounded-3xl p-7 border border-[#E7DFD5] flex flex-col justify-between">
        <div>
          <span class="inline-block text-[11px] font-bold uppercase tracking-wider text-terracotta bg-terracotta-light px-3 py-1 rounded-full mb-3">${f.tag}</span>
          <h3 class="font-serif text-2xl sm:text-3xl font-bold text-espresso mb-4">${f.name}</h3>
  
          <div class="space-y-3 mb-5 bg-cream p-4 rounded-2xl border border-[#E7DFD5]">
            <div>
              <div class="flex justify-between text-xs font-bold mb-1">
                <span>Tingkat Jatuh Kain (Drape)</span>
                <span class="text-terracotta">${f.drape}%</span>
              </div>
              <div class="w-full h-1.5 bg-[#E7DFD5] rounded-full overflow-hidden">
                <div class="h-full bg-terracotta rounded-full" style="width:${f.drape}%"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between text-xs font-bold mb-1">
                <span>Kesejukan & Breathability</span>
                <span class="text-sage-dark">${f.breathable}%</span>
              </div>
              <div class="w-full h-1.5 bg-[#E7DFD5] rounded-full overflow-hidden">
                <div class="h-full bg-sage rounded-full" style="width:${f.breathable}%"></div>
              </div>
            </div>
          </div>
  
          <div class="space-y-2.5 text-xs text-espresso-soft leading-relaxed">
            <p><strong class="text-espresso">👗 Rekomendasi Model:</strong> ${f.bestFor}</p>
            <p><strong class="text-espresso">🧺 Perawatan Kain:</strong> ${f.care}</p>
            <p class="p-3 rounded-xl bg-sage-light/60 text-espresso border border-sage/20">
              <strong>💡 Tips Penjahit:</strong> ${f.tip}
            </p>
          </div>
        </div>
  
        <a href="ukuran.html" class="block text-center mt-6 w-full py-2.5 px-4 rounded-xl bg-cream hover:bg-espresso hover:text-white text-espresso font-semibold text-xs border border-[#E7DFD5] transition">
          Hitung Kebutuhan Meter Kain →
        </a>
      </article>
    `).join('');
  }
  renderFabrics();
  
  // -------------------------------------------------------------------------
  // 4. GALLERY SHOWCASE & DETAIL MODAL
  // -------------------------------------------------------------------------
  const galleryWorks = [
    {
      id: 1,
      cat: 'kebaya',
      catLabel: 'Kebaya & Pesta',
      title: 'Kebaya Kutubaru Payet Mutiara',
      fabric: 'Brokat Prancis + Furing Maxmara',
      days: '10 Hari Kerja',
      price: 'Rp 285.000',
      img: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=750&q=80',
      notes: 'Potongan pinggang kupnat presisi mengikuti lekuk tubuh tanpa terasa sesak, dilengkapi kancing kait tersembunyi dan payet jahit tangan di kerah.'
    },
    {
      id: 2,
      cat: 'gamis',
      catLabel: 'Gamis & Dress',
      title: 'Armani Silk Bridesmaid Drapery',
      fabric: 'Armani Silk Champagne',
      days: '7 Hari Kerja',
      price: 'Rp 195.000',
      img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=750&q=80',
      notes: 'Aksen lipit lembut di bagian dada dengan manset lengan wudhu-friendly. Jahitan kelim bawah sangat halus sehingga kain jatuh sempurna.'
    },
    {
      id: 3,
      cat: 'seragam',
      catLabel: 'Seragam & Batik',
      title: 'Kemeja Batik Sanggit Lapis Furing',
      fabric: 'Katun Batik Primisima + Furing Hero',
      days: '5 Hari Kerja',
      price: 'Rp 160.000',
      img: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=750&q=80',
      notes: 'Motif batik disambung presisi menyatu di bagian plaket kancing depan dan saku dalam. Dilapisi furing katun adem.'
    },
    {
      id: 4,
      cat: 'gamis',
      catLabel: 'Gamis & Dress',
      title: 'Midi Dress Linen Rami Minimalis',
      fabric: 'Linen Rami Premium',
      days: '5 Hari Kerja',
      price: 'Rp 150.000',
      img: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=750&q=80',
      notes: 'Siluet santai nan rapi untuk busana harian, dilengkapi saku tersembunyi di sisi kanan-kiri dan resleting Jepang di belakang.'
    },
    {
      id: 5,
      cat: 'seragam',
      catLabel: 'Seragam & Batik',
      title: 'Paket Sarimbit Keluarga (5 Pcs)',
      fabric: 'Katun Toyobo Fodu + Tenun',
      days: '12 Hari Kerja',
      price: 'Rp 720.000 (Paket Hemat)',
      img: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=750&q=80',
      notes: 'Pesanan seragam keluarga untuk acara lamaran terdiri dari gamis ibu, kemeja ayah, dan 3 busana anak dengan aksen list senada.'
    },
    {
      id: 6,
      cat: 'kebaya',
      catLabel: 'Kebaya & Pesta',
      title: 'Tunik Brokat Panjang & Rok Lilit',
      fabric: 'Tile Akar Mutiara + Satin Velvet',
      days: '9 Hari Kerja',
      price: 'Rp 250.000',
      img: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=750&q=80',
      notes: 'Model tunik santun selutut dipadukan rok lilit instan yang mudah dipakai, kampuh dalam dibungkus rapi agar tidak gatal di kulit.'
    }
  ];
  
  function renderGallery(filter = 'all') {
    const grid = document.getElementById('galleryShowcaseGrid');
    if (!grid) return;
    const items = filter === 'all' ? galleryWorks : galleryWorks.filter(g => g.cat === filter);
  
    grid.innerHTML = items.map(g => `
      <article onclick="openGalModal(${g.id})" class="editorial-card group bg-white rounded-3xl overflow-hidden border border-[#E7DFD5] cursor-pointer">
        <div class="relative h-72 overflow-hidden">
          <img src="${g.img}" alt="${g.title}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" onerror="this.src='https://placehold.co/700x550/F6E7E2/C26449?text=${encodeURIComponent(g.title)}'">
          <div class="absolute inset-0 bg-gradient-to-t from-espresso/75 via-transparent to-transparent"></div>
          <span class="absolute top-3.5 left-3.5 bg-white/95 text-espresso text-[11px] font-bold px-3 py-1 rounded-full">${g.catLabel}</span>
          <div class="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-white">
            <span class="text-xs font-medium"><i class="fa-regular fa-eye mr-1"></i> Klik Detail</span>
            <span class="text-xs font-bold bg-terracotta px-2.5 py-1 rounded-lg">${g.price}</span>
          </div>
        </div>
        <div class="p-6">
          <h3 class="font-serif text-2xl font-bold text-espresso group-hover:text-terracotta transition">${g.title}</h3>
          <p class="text-xs text-espresso-soft mt-1.5 line-clamp-2">${g.notes}</p>
        </div>
      </article>
    `).join('');
  }
  renderGallery('all');
  
  function filterGallery(cat, btn) {
    document.querySelectorAll('.gal-filter-btn').forEach(b => {
      b.classList.remove('bg-terracotta', 'text-white', 'shadow-md');
      b.classList.add('bg-white', 'text-espresso', 'border', 'border-[#E7DFD5]');
    });
    btn.classList.add('bg-terracotta', 'text-white', 'shadow-md');
    btn.classList.remove('bg-white', 'text-espresso', 'border', 'border-[#E7DFD5]');
    renderGallery(cat);
  }
  
  function openGalModal(id) {
    const item = galleryWorks.find(g => g.id === id);
    if (!item) return;
  
    document.getElementById('galModalImg').src = item.img;
    document.getElementById('galModalTag').textContent = item.catLabel;
    document.getElementById('galModalTitle').textContent = item.title;
    document.getElementById('galModalNotes').textContent = item.notes;
    document.getElementById('galModalFabric').textContent = item.fabric;
    document.getElementById('galModalDays').textContent = item.days;
    document.getElementById('galModalPrice').textContent = item.price;
  
    document.getElementById('galModalOrderBtn').onclick = () => {
      localStorage.setItem('muzaliaPrefillNote', `Saya ingin memesan model serupa portofolio: "${item.title}" (${item.fabric}).\nUkuran tubuh saya: `);
      window.location.href = 'order.html';
    };
  
    const modal = document.getElementById('galModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }
  
  function closeGalModal() {
    const modal = document.getElementById('galModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
  
  // -------------------------------------------------------------------------
  // 5. SMART SIZE & FABRIC LENGTH CHECKER
  // -------------------------------------------------------------------------
  const sizeCheckerForm = document.getElementById('sizeCheckerForm');
  if (sizeCheckerForm) {
    sizeCheckerForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const ld = parseInt(document.getElementById('chkLD').value);
      const lp = parseInt(document.getElementById('chkLP').value);
      const tb = parseInt(document.getElementById('chkTB').value);
      const model = document.getElementById('chkModel').value;
  
      let baseSize = 'M';
      if (ld <= 88 && lp <= 72) baseSize = 'S';
      else if (ld <= 96 && lp <= 78) baseSize = 'M';
      else if (ld <= 104 && lp <= 85) baseSize = 'L';
      else if (ld <= 112 && lp <= 92) baseSize = 'XL';
      else baseSize = 'XXL (Custom Plus Size)';
  
      let meters = '2 meter';
      let advice = 'Ukuran standar pas untuk lebar kain 1,5 meter.';
  
      if (model === 'gamis') {
        if (tb > 165 || ld > 104) {
          meters = '3 – 3,5 meter';
          advice = 'Karena tinggi badan >165cm atau lingkar dada >104cm, panjang 3–3,5m memastikan rok A-line tidak ngatung.';
        } else {
          meters = '2,5 – 3 meter';
          advice = 'Cukup untuk gamis model A-line standar dengan lengan panjang.';
        }
      } else if (model === 'kebaya') {
        meters = ld > 104 ? '2,5 meter' : '2 meter';
        advice = 'Belilah kain furing (Maxmara/Satin) dengan panjang meter yang sama dengan brokatnya.';
      } else if (model === 'kemeja') {
        meters = ld > 106 ? '2,25 meter' : '1,75 – 2 meter';
        advice = 'Tambahkan +0,25m jika kain bermotif batik besar agar motif bisa disambung simetris (sanggit).';
      } else {
        meters = ld > 104 ? '1,75 meter' : '1,5 meter';
        advice = 'Untuk model lengan balon/kerut, disarankan menambah 0,25 meter kain.';
      }
  
      const out = document.getElementById('sizeCheckerOutput');
      out.classList.remove('hidden');
      out.innerHTML = `
        <p class="font-bold text-sage-dark"><i class="fa-solid fa-circle-check mr-1"></i> Rekomendasi Pola & Kebutuhan Kain:</p>
        <p>• <strong>Patokan Size Dasar:</strong> Size <span class="font-bold text-espresso">${baseSize}</span> (LD ${ld}cm / LP ${lp}cm)</p>
        <p>• <strong>Panjang Kain (Lebar 1,5m):</strong> Beli <span class="font-bold text-terracotta text-base">${meters}</span></p>
        <p class="text-[11px] text-espresso-soft pt-1">💡 <strong>Saran Penjahit:</strong> ${advice}</p>
      `;
    });
  }
  
  // -------------------------------------------------------------------------
  // 6. CUSTOMER REVIEWS + DYNAMIC ADD REVIEW
  // -------------------------------------------------------------------------
  let customerReviews = [
    {
      name: "Nabila Putri",
      category: "Kebaya & Pesta",
      rating: 5,
      date: "2 minggu lalu",
      comment: "Kebaya wisudaku pas banget di badan tanpa perlu permak lagi, padahal aku kirim ukuran dari luar kota. Payetnya juga rapi dan halus di kulit!"
    },
    {
      name: "Ibu Ratna Sari",
      category: "Seragam Keluarga",
      rating: 5,
      date: "1 bulan lalu",
      comment: "Pesan 6 baju sarimbit keluarga untuk Lebaran di sini. Motif batik suami dan anak-anak nyambung simetris di bagian kancing depan. Puas sekali!"
    },
    {
      name: "Dinda Ayuningtyas",
      category: "Gamis & Dress",
      rating: 5,
      date: "1 bulan lalu",
      comment: "Suka banget karena bisa konsultasi dulu butuh kain berapa meter sebelum beli. Hasil dress bridesmaid Armani Silk-nya jatuh mewah!"
    },
    {
      name: "Clarissa Wijaya",
      category: "Kebaya & Pesta",
      rating: 5,
      date: "2 bulan lalu",
      comment: "Jahit kebaya lamaran di Muzalia tepat waktu banget sesuai janji. Bagian dalam obrasnya bersih dan bustier-nya nyaman dipakai 6 jam."
    }
  ];
  
  let activeReviewFilter = 'all';
  
  function renderReviews(filter = 'all') {
    activeReviewFilter = filter;
    const grid = document.getElementById('reviewsListGrid');
    if (!grid) return;
    const filtered = filter === 'all' ? customerReviews : customerReviews.filter(r => r.category === filter);
  
    grid.innerHTML = filtered.map(r => {
      const initials = r.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
      const stars = '<i class="fa-solid fa-star"></i>'.repeat(r.rating);
      return `
        <article class="bg-white p-6 rounded-3xl border border-[#E7DFD5] shadow-xs flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-2 mb-3">
              <span class="text-[11px] font-bold px-2.5 py-1 rounded-full bg-terracotta-light text-terracotta">${r.category}</span>
              <div class="text-amber-500 text-xs">${stars}</div>
            </div>
            <p class="text-xs sm:text-sm text-espresso-soft italic leading-relaxed mb-5">“${r.comment}”</p>
          </div>
          <div class="flex items-center justify-between pt-3.5 border-t border-[#E7DFD5]">
            <div class="flex items-center gap-2.5">
              <div class="w-8 h-8 rounded-full bg-espresso text-cream flex items-center justify-center font-serif font-bold text-xs">${initials}</div>
              <div>
                <p class="text-xs font-bold text-espresso">${r.name}</p>
                <p class="text-[10px] text-espresso-soft">Pelanggan Terverifikasi</p>
              </div>
            </div>
            <span class="text-[10px] text-espresso-soft">${r.date}</span>
          </div>
        </article>
      `;
    }).join('');
  }
  renderReviews('all');
  
  function filterReviews(cat, btn) {
    document.querySelectorAll('.rev-filter-btn').forEach(b => {
      b.classList.remove('bg-espresso', 'text-cream');
      b.classList.add('bg-white', 'text-espresso', 'border', 'border-[#E7DFD5]');
    });
    btn.classList.add('bg-espresso', 'text-cream');
    btn.classList.remove('bg-white', 'text-espresso', 'border', 'border-[#E7DFD5]');
    renderReviews(cat);
  }
  
  const addReviewForm = document.getElementById('addReviewForm');
  if (addReviewForm) {
    addReviewForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const name = document.getElementById('revName').value.trim();
      const category = document.getElementById('revCategory').value;
      const rating = parseInt(document.getElementById('revRating').value);
      const comment = document.getElementById('revComment').value.trim();
  
      customerReviews.unshift({
        name,
        category,
        rating,
        date: "Baru saja",
        comment
      });
  
      this.reset();
      renderReviews(activeReviewFilter);
    });
  }
  
  // -------------------------------------------------------------------------
  // 7. DIRECT WHATSAPP ORDER & LIVE ORDER TRACKER
  // -------------------------------------------------------------------------
  const waCatatanEl = document.getElementById('waCatatan');
  if (waCatatanEl && localStorage.getItem('muzaliaPrefillNote')) {
    waCatatanEl.value = localStorage.getItem('muzaliaPrefillNote');
    localStorage.removeItem('muzaliaPrefillNote');
  }
  
  const directWaForm = document.getElementById('directWaForm');
  if (directWaForm) {
    directWaForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const nama = document.getElementById('waNama').value.trim();
      const layanan = document.getElementById('waLayanan').value;
      const metode = document.getElementById('waMetode').value;
      const tanggal = document.getElementById('waTanggal').value;
      const catatan = document.getElementById('waCatatan').value.trim();
  
      const formattedMsg =
  `Halo Muzalia Collection! Saya ingin booking jadwal jahit custom:
  
  • Nama: ${nama}
  • Layanan: ${layanan}
  • Metode Ukur: ${metode}
  • Target Dipakai: ${tanggal}
  • Detail & Catatan: ${catatan || '-'}
  
  Mohon konfirmasi ketersediaan kuota jahit minggu ini ya, terima kasih!`;
  
      const waUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(formattedMsg)}`;
  
      document.getElementById('waPreviewContent').textContent = formattedMsg;
      document.getElementById('waSendAnchor').href = waUrl;
      document.getElementById('waPreviewBox').classList.remove('hidden');
    });
  }
  
  function copyOrderSummary() {
    const txt = document.getElementById('waPreviewContent').textContent;
    const el = document.createElement('textarea');
    el.value = txt;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
  }
  
  const trackingDatabase = {
    "MZ-2026-01": {
      code: "MZ-2026-01",
      customer: "Nabila Putri",
      garment: "Kebaya Wisuda Brokat Sage + Furing",
      dueDate: "25 November 2026",
      step: 3,
      note: "Jahitan utama selesai. Saat ini sedang tahap pemasangan payet mutiara di bagian kerah & ujung lengan."
    },
    "MZ-2026-02": {
      code: "MZ-2026-02",
      customer: "Ibu Ratna Sari",
      garment: "Paket Sarimbit Keluarga (5 Pcs)",
      dueDate: "22 November 2026",
      step: 4,
      note: "Sudah lolos Quality Control & setrika uap. Paket siap diambil di atelier atau dikirim via kurir hari ini!"
    },
    "MZ-2026-03": {
      code: "MZ-2026-03",
      customer: "Dinda Ayuningtyas",
      garment: "Dress Bridesmaid Armani Silk (3 Pcs)",
      dueDate: "29 November 2026",
      step: 2,
      note: "Pola dan pemotongan kain selesai. Sedang dalam proses penjahitan badan utama dan pemasangan furing."
    }
  };
  
  function loadDemoTracking(code) {
    document.getElementById('trackInput').value = code;
    renderTracker(code);
  }
  
  function handleTrackSubmit(e) {
    e.preventDefault();
    const val = document.getElementById('trackInput').value.trim().toUpperCase();
    renderTracker(val);
  }
  
  function renderTracker(code) {
    const card = document.getElementById('trackOutputCard');
    if (!card) return;
    const data = trackingDatabase[code];
  
    if (!data) {
      card.innerHTML = `
        <div class="text-center py-4">
          <i class="fa-solid fa-circle-exclamation text-terracotta text-2xl mb-2"></i>
          <p class="font-bold text-sm text-espresso">Kode Nota "${code}" Tidak Ditemukan</p>
          <p class="text-xs text-espresso-soft mt-1">Silakan periksa kembali kode pada nota WhatsApp Anda, atau klik salah satu kode demo di atas.</p>
        </div>
      `;
      return;
    }
  
    const stages = [
      { id: 1, label: "Pola & Potong", icon: "fa-scissors" },
      { id: 2, label: "Proses Jahit", icon: "fa-shirt" },
      { id: 3, label: "Payet & Finishing", icon: "fa-wand-magic-sparkles" },
      { id: 4, label: "Siap Diambil/Kirim", icon: "fa-box-open" }
    ];
  
    card.innerHTML = `
      <div class="flex flex-wrap justify-between items-start gap-2 border-b border-[#E7DFD5] pb-3.5 mb-4">
        <div>
          <span class="text-[11px] font-mono font-bold text-terracotta bg-terracotta-light px-2.5 py-0.5 rounded">${data.code}</span>
          <h4 class="font-serif text-xl font-bold mt-1">${data.garment}</h4>
          <p class="text-xs text-espresso-soft">Pemesan: <strong>${data.customer}</strong></p>
        </div>
        <div class="sm:text-right">
          <span class="text-[10px] uppercase tracking-wider text-espresso-soft block">Target Selesai</span>
          <span class="text-xs font-bold text-sage-dark">${data.dueDate}</span>
        </div>
      </div>
  
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4">
        ${stages.map(st => {
          const active = st.id === data.step;
          const passed = st.id < data.step;
          return `
            <div class="p-3 rounded-xl border ${active ? 'border-terracotta bg-terracotta-light/40' : passed ? 'border-sage/40 bg-sage-light/40' : 'border-[#E7DFD5] bg-cream opacity-55'}">
              <div class="w-7 h-7 rounded-full ${active ? 'bg-terracotta text-white' : passed ? 'bg-sage text-white' : 'bg-[#DCD2C6] text-espresso'} flex items-center justify-center text-xs mb-1.5">
                <i class="fa-solid ${st.icon}"></i>
              </div>
              <p class="text-[11px] font-bold text-espresso leading-tight">${st.label}</p>
              <p class="text-[10px] text-espresso-soft mt-0.5">${active ? 'Sedang Proses' : passed ? 'Selesai ✓' : 'Antrean'}</p>
            </div>
          `;
        }).join('')}
      </div>
  
      <div class="p-3.5 rounded-xl bg-cream border border-[#E7DFD5] text-xs text-espresso-soft">
        <strong class="text-espresso">Catatan Penjahit:</strong> ${data.note}
      </div>
    `;
  }
  renderTracker("MZ-2026-01");