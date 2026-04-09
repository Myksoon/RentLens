// ============================================
// RentLens — CRUD + Katalog + Filter + Tanggal
// Vanilla JavaScript (localStorage)
// ============================================

var STORAGE_KEY = 'rentlens_data';
// Harga per item berbeda — ada di KATALOG[].harga
function cariHarga(namaKamera) {
    for (var i = 0; i < KATALOG.length; i++) {
        if (KATALOG[i].nama === namaKamera) return KATALOG[i].harga;
    }
    return 100000; // fallback
}

var KATALOG = [
    { brand: 'Sony',        nama: 'Sony FX6 Cinema Line',             harga: 1100000, img: 'img/sony_fx6_cinema_line.jpg' },
    { brand: 'Sony',        nama: 'Sony FX3 Cinema Line',             harga: 650000,  img: 'img/sony_fx3_cinema_line.jpg' },
    { brand: 'Sony',        nama: 'Sony A7S Mark III',                harga: 650000,  img: 'img/sony_a7s_mark_iii.jpg' },
    { brand: 'Sony',        nama: 'Sony FX30 Cinema Line',            harga: 400000,  img: 'img/sony_fx30_cinema_line.jpg' },
    { brand: 'Blackmagic',  nama: 'BMPCC 6K G2',                      harga: 600000,  img: 'img/blackmagic_design_pocket_cinema_camera_bmpcc_6k_g2.jpg' },
    { brand: 'Fujifilm',    nama: 'Fujifilm X-T5',                    harga: 350000,  img: 'img/fujifilm_x_t5.jpg' },
    { brand: 'DJI',         nama: 'DJI Mavic Air 2S Fly More Combo',  harga: 1000000, img: 'img/dji_mavic_air_2s_fly_more_combo.jpg' },
    { brand: 'DJI',         nama: 'DJI Osmo Pocket 3 Creator Combo',  harga: 250000,  img: 'img/dji_osmo_pocket_3_creator_combo.jpg' },
    { brand: 'Insta360',    nama: 'Insta360 X4 360° 8K Camera',       harga: 350000,  img: 'img/insta360_x4_360_8k_camera.jpg' },
    { brand: 'Sony Lens',   nama: 'G Master Fix 4 Lens Package',      harga: 1000000, img: 'img/sony_g_master_fix_4_lens_package_24_35_50_85mm_.jpg' },
    { brand: 'Sony Lens',   nama: 'G Master Trinity Lens Package',    harga: 800000,  img: 'img/sony_g_master_trinity_lens_package_16_35_24_70_70_200mm_.jpg' },
    { brand: 'Samyang',     nama: 'VDSLR MK2 4 Lens EF Package',      harga: 400000,  img: 'img/samyang_vdslr_mk2_4_lens_ef_package_24_35_50_85mm_.jpg' },
    { brand: 'Fujifilm',    nama: 'Fujifilm XF 16-55mm f/2.8',        harga: 175000,  img: 'img/fujifilm_xf_16_55mm_f_2_8_r_lm_wr.jpg' },
    { brand: 'DJI',         nama: 'DJI Ronin S3 / RS3 Pro Combo',     harga: 500000,  img: 'img/dji_ronin_s3_rs3_pro_combo.jpg' },
    { brand: 'Atomos',      nama: 'Ninja V+ Plus 8K Monitor',         harga: 500000,  img: 'img/atomos_ninja_v_plus_5_2_8k_hdmi_h_265_raw_recording_monitor_ssd_1_tb_.jpg' },
    { brand: 'Hollyland',   nama: 'Solidcom C1-6S Intercom',          harga: 600000,  img: 'img/hollyland_solidcom_c1_6s_intercom_6_person.jpg' }
];

var keranjang = [];

// ===========================
// localStorage
// ===========================
function ambilData() {
    var json = localStorage.getItem(STORAGE_KEY);
    if (!json) return [];
    var data = JSON.parse(json);
    // Migrasi format lama
    if (data.length > 0 && !data[0].items) {
        var m = [];
        for (var i = 0; i < data.length; i++) {
            m.push({
                nama: data[i].nama,
                tanggal: data[i].tanggal || new Date().toISOString().split('T')[0],
                items: [{ kamera: data[i].kamera, hari: data[i].lama || 1 }],
                total: data[i].total,
                status: data[i].status
            });
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(m));
        return m;
    }
    return data;
}

function simpanKeStorage(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function formatRupiah(n) {
    return 'Rp ' + n.toLocaleString('id-ID');
}

function formatTanggal(dateStr) {
    if (!dateStr) return '-';
    var bulan = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
    var parts = dateStr.split('-');
    var d = parseInt(parts[2]);
    var m = parseInt(parts[1]) - 1;
    var y = parts[0];
    return d + ' ' + bulan[m] + ' ' + y;
}

// ===========================
// Set tanggal hari ini sebagai default
// ===========================
function setDefaultTanggal() {
    var today = new Date();
    var yyyy = today.getFullYear();
    var mm = String(today.getMonth() + 1).padStart(2, '0');
    var dd = String(today.getDate()).padStart(2, '0');
    document.getElementById('tanggalSewa').value = yyyy + '-' + mm + '-' + dd;
}

// ===========================
// Katalog
// ===========================
function renderKatalog() {
    var grid = document.getElementById('catalogGrid');
    grid.innerHTML = '';
    for (var i = 0; i < KATALOG.length; i++) {
        (function(idx) {
            var item = KATALOG[idx];
            var ada = cekKeranjang(item.nama);
            var div = document.createElement('div');
            div.className = 'catalog-card' + (ada ? ' in-cart' : '');
            var img = document.createElement('img');
            img.className = 'catalog-img'; img.src = item.img; img.alt = item.nama;
            var body = document.createElement('div');
            body.className = 'catalog-body';
            body.innerHTML =
                '<div class="catalog-brand">' + item.brand + '</div>' +
                '<div class="catalog-name">' + item.nama + '</div>' +
                '<div class="catalog-price">' + formatRupiah(item.harga) + ' <span>/ hari</span></div>';
            var btn = document.createElement('button');
            btn.className = 'btn-sewa-catalog' + (ada ? ' added' : '');
            btn.textContent = ada ? '✓ Ditambahkan' : '+ Tambah';
            if (!ada) { btn.onclick = function() { tambahKeranjang(item.nama); }; }
            body.appendChild(btn);
            div.appendChild(img);
            div.appendChild(body);
            grid.appendChild(div);
        })(i);
    }
}

function cekKeranjang(nama) {
    for (var i = 0; i < keranjang.length; i++) { if (keranjang[i].nama === nama) return true; }
    return false;
}

// ===========================
// Keranjang
// ===========================
function tambahKeranjang(namaKamera) {
    if (cekKeranjang(namaKamera)) return;
    var h = parseInt(document.getElementById('hariGlobal').value) || 1;
    var harga = cariHarga(namaKamera);
    keranjang.push({ nama: namaKamera, hari: h, harga: harga });
    renderKatalog();
    renderCart();
}

function hapusKeranjang(idx) {
    keranjang.splice(idx, 1);
    renderKatalog();
    renderCart();
}

function renderCart() {
    var wrap = document.getElementById('cartTableWrap');
    var empty = document.getElementById('cartEmpty');
    var tbody = document.getElementById('cartBody');
    var countEl = document.getElementById('cartItemCount');
    var totalEl = document.getElementById('cartGrandTotal');
    var btnSimpan = document.getElementById('btnSimpan');

    if (keranjang.length === 0) {
        wrap.style.display = 'none'; empty.style.display = 'block'; btnSimpan.disabled = true; return;
    }
    wrap.style.display = 'block'; empty.style.display = 'none'; btnSimpan.disabled = false;
    tbody.innerHTML = '';
    var samakan = document.getElementById('toggleSamakan').checked;
    var grand = 0;

    for (var i = 0; i < keranjang.length; i++) {
        (function(idx) {
            var item = keranjang[idx];
            var sub = item.hari * (item.harga || cariHarga(item.nama));
            grand += sub;
            var tr = document.createElement('tr');

            var tdNo = document.createElement('td'); tdNo.textContent = idx + 1;
            var tdNm = document.createElement('td'); tdNm.textContent = item.nama;

            var tdH = document.createElement('td');
            var inp = document.createElement('input');
            inp.type = 'number'; inp.className = 'input-hari-item'; inp.min = '1';
            inp.value = item.hari; inp.disabled = samakan;
            inp.oninput = function() {
                keranjang[idx].hari = Math.max(1, parseInt(this.value) || 1);
                updateCartTotals();
            };
            tdH.appendChild(inp);

            var tdSub = document.createElement('td');
            tdSub.className = 'subtotal-cell'; tdSub.textContent = formatRupiah(sub);

            var tdDel = document.createElement('td');
            var btnDel = document.createElement('button');
            btnDel.className = 'btn-remove-item'; btnDel.textContent = '✕';
            btnDel.onclick = function() { hapusKeranjang(idx); };
            tdDel.appendChild(btnDel);

            tr.appendChild(tdNo); tr.appendChild(tdNm); tr.appendChild(tdH);
            tr.appendChild(tdSub); tr.appendChild(tdDel);
            tbody.appendChild(tr);
        })(i);
    }
    countEl.textContent = keranjang.length;
    totalEl.textContent = formatRupiah(grand);
}

function updateCartTotals() {
    var total = 0;
    var rows = document.getElementById('cartBody').querySelectorAll('tr');
    for (var i = 0; i < keranjang.length; i++) {
        var sub = keranjang[i].hari * (keranjang[i].harga || cariHarga(keranjang[i].nama));
        total += sub;
        if (rows[i]) rows[i].querySelector('.subtotal-cell').textContent = formatRupiah(sub);
    }
    document.getElementById('cartGrandTotal').textContent = formatRupiah(total);
}

function toggleSamakan() {
    var samakan = document.getElementById('toggleSamakan').checked;
    if (samakan) {
        var h = parseInt(document.getElementById('hariGlobal').value) || 1;
        for (var i = 0; i < keranjang.length; i++) keranjang[i].hari = h;
    }
    renderCart();
}

function updateHariGlobal() {
    if (!document.getElementById('toggleSamakan').checked) return;
    var h = Math.max(1, parseInt(document.getElementById('hariGlobal').value) || 1);
    for (var i = 0; i < keranjang.length; i++) keranjang[i].hari = h;
    renderCart();
}

// ===========================
// SIMPAN
// ===========================
function simpanSewa() {
    var nama = document.getElementById('nama').value.trim();
    var tanggal = document.getElementById('tanggalSewa').value;

    if (!nama) { alert('Mohon isi nama penyewa.'); document.getElementById('nama').focus(); return; }
    if (!tanggal) { alert('Mohon pilih tanggal sewa.'); document.getElementById('tanggalSewa').focus(); return; }
    if (keranjang.length === 0) return;

    var items = [];
    var total = 0;
    for (var i = 0; i < keranjang.length; i++) {
        var h = keranjang[i].hari || 1;
        var harga = keranjang[i].harga || cariHarga(keranjang[i].nama);
        items.push({ kamera: keranjang[i].nama, hari: h, harga: harga });
        total += h * harga;
    }

    var data = ambilData();
    data.push({
        nama: nama,
        tanggal: tanggal,
        items: items,
        total: total,
        status: 'Aktif'
    });
    simpanKeStorage(data);

    keranjang = [];
    document.getElementById('nama').value = '';
    setDefaultTanggal();
    document.getElementById('hariGlobal').value = 1;
    renderKatalog();
    renderCart();
    renderRiwayat();
    document.getElementById('riwayat').scrollIntoView({ behavior: 'smooth' });
}

// ===========================
// RIWAYAT + FILTER + SORT
// ===========================
function renderRiwayat() {
    var data = ambilData();
    var container = document.getElementById('riwayatList');
    var empty = document.getElementById('pesanKosong');

    // Filter
    var filterStatus = document.getElementById('filterStatus').value;
    var searchNama = document.getElementById('searchNama').value.trim().toLowerCase();
    var sortBy = document.getElementById('sortBy').value;

    // Apply filters
    var filtered = [];
    for (var i = 0; i < data.length; i++) {
        var trx = data[i];
        // Status filter
        if (filterStatus !== 'Semua' && trx.status !== filterStatus) continue;
        // Search filter
        if (searchNama && trx.nama.toLowerCase().indexOf(searchNama) === -1) continue;
        filtered.push({ data: trx, originalIndex: i });
    }

    // Sort
    filtered.sort(function(a, b) {
        if (sortBy === 'terbaru') return (b.data.tanggal || '').localeCompare(a.data.tanggal || '');
        if (sortBy === 'terlama') return (a.data.tanggal || '').localeCompare(b.data.tanggal || '');
        if (sortBy === 'nama-az') return a.data.nama.localeCompare(b.data.nama);
        if (sortBy === 'nama-za') return b.data.nama.localeCompare(a.data.nama);
        if (sortBy === 'total-tinggi') return b.data.total - a.data.total;
        if (sortBy === 'total-rendah') return a.data.total - b.data.total;
        return 0;
    });

    container.innerHTML = '';

    if (filtered.length === 0) {
        empty.style.display = 'block';
    } else {
        empty.style.display = 'none';

        for (var f = 0; f < filtered.length; f++) {
            (function(entry) {
                var trx = entry.data;
                var idx = entry.originalIndex;
                var badgeClass = trx.status === 'Aktif' ? 'badge-aktif' : 'badge-selesai';

                var card = document.createElement('div');
                card.className = 'riwayat-card';

                // Top
                var top = document.createElement('div');
                top.className = 'riwayat-top';

                var info = document.createElement('div');
                info.className = 'riwayat-info';

                var h3 = document.createElement('h3');
                h3.textContent = trx.nama;

                var meta = document.createElement('div');
                meta.className = 'riwayat-meta';
                meta.innerHTML =
                    '<span>📅 ' + formatTanggal(trx.tanggal) + '</span>' +
                    '<span>' + trx.items.length + ' kamera</span>' +
                    '<span class="badge ' + badgeClass + '">' + trx.status + '</span>';

                info.appendChild(h3);
                info.appendChild(meta);

                // Actions
                var actions = document.createElement('div');
                actions.className = 'riwayat-actions';

                if (trx.status === 'Aktif') {
                    var btnDone = document.createElement('button');
                    btnDone.className = 'btn-aksi btn-selesai';
                    btnDone.textContent = 'Selesai';
                    btnDone.onclick = function() {
                        var d = ambilData(); d[idx].status = 'Selesai'; simpanKeStorage(d); renderRiwayat();
                    };
                    actions.appendChild(btnDone);
                }

                var btnEdit = document.createElement('button');
                btnEdit.className = 'btn-aksi btn-edit';
                btnEdit.textContent = 'Edit';
                btnEdit.onclick = function() { editTransaksi(idx); };
                actions.appendChild(btnEdit);

                var btnDel = document.createElement('button');
                btnDel.className = 'btn-aksi btn-hapus';
                btnDel.textContent = 'Hapus';
                btnDel.onclick = function() { showConfirm(card, idx); };
                actions.appendChild(btnDel);

                top.appendChild(info);
                top.appendChild(actions);
                card.appendChild(top);

                // Items
                var itemsDiv = document.createElement('div');
                itemsDiv.className = 'riwayat-items';
                for (var j = 0; j < trx.items.length; j++) {
                    var it = trx.items[j];
                    var row = document.createElement('div');
                    row.className = 'riwayat-item';
                    var nameSpan = document.createElement('span');
                    nameSpan.className = 'riwayat-item-nama';
                    nameSpan.textContent = it.kamera;
                    var detailDiv = document.createElement('div');
                    detailDiv.className = 'riwayat-item-detail';
                    detailDiv.innerHTML = '<span>' + it.hari + ' hari</span><span class="sub-amount">' + formatRupiah(it.hari * (it.harga || cariHarga(it.kamera))) + '</span>';
                    row.appendChild(nameSpan);
                    row.appendChild(detailDiv);
                    itemsDiv.appendChild(row);
                }
                card.appendChild(itemsDiv);

                // Footer
                var footer = document.createElement('div');
                footer.className = 'riwayat-footer';
                footer.innerHTML = '<span class="total-label">Total Bayar</span><span class="total-value">' + formatRupiah(trx.total) + '</span>';
                card.appendChild(footer);

                container.appendChild(card);
            })(filtered[f]);
        }
    }

    updateStats(data);
}

// ===========================
// Inline confirm (no browser confirm())
// ===========================
function showConfirm(cardEl, idx) {
    var existing = cardEl.querySelector('.confirm-bar');
    if (existing) { existing.remove(); return; }

    var bar = document.createElement('div');
    bar.className = 'confirm-bar';
    var msg = document.createElement('span');
    msg.textContent = 'Yakin hapus data ini?';
    var btnYes = document.createElement('button');
    btnYes.className = 'btn-confirm-yes';
    btnYes.textContent = 'Ya, Hapus';
    btnYes.onclick = function() {
        var d = ambilData(); d.splice(idx, 1); simpanKeStorage(d); renderRiwayat();
    };
    var btnNo = document.createElement('button');
    btnNo.className = 'btn-confirm-no';
    btnNo.textContent = 'Batal';
    btnNo.onclick = function() { bar.remove(); };
    bar.appendChild(msg); bar.appendChild(btnNo); bar.appendChild(btnYes);
    cardEl.appendChild(bar);
}

// ===========================
// Edit
// ===========================
function editTransaksi(idx) {
    var data = ambilData();
    var trx = data[idx];
    keranjang = [];
    for (var i = 0; i < trx.items.length; i++) {
        keranjang.push({ nama: trx.items[i].kamera, hari: trx.items[i].hari, harga: trx.items[i].harga || cariHarga(trx.items[i].kamera) });
    }
    document.getElementById('nama').value = trx.nama;
    document.getElementById('tanggalSewa').value = trx.tanggal || '';
    document.getElementById('toggleSamakan').checked = false;

    data.splice(idx, 1);
    simpanKeStorage(data);
    renderKatalog(); renderCart(); renderRiwayat();
    document.getElementById('formSewa').scrollIntoView({ behavior: 'smooth' });
}

// ===========================
// Stats
// ===========================
function updateStats(data) {
    var a = 0, s = 0;
    for (var i = 0; i < data.length; i++) {
        if (data[i].status === 'Aktif') a++; else s++;
    }
    document.getElementById('statTotal').textContent = data.length;
    document.getElementById('statAktif').textContent = a;
    document.getElementById('statSelesai').textContent = s;
}

// ===========================
// Init
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    setDefaultTanggal();

    document.getElementById('btnSimpan').onclick = simpanSewa;
    document.getElementById('toggleSamakan').onchange = toggleSamakan;
    document.getElementById('hariGlobal').oninput = updateHariGlobal;

    // Filter & Sort listeners — re-render riwayat on change
    document.getElementById('filterStatus').onchange = renderRiwayat;
    document.getElementById('sortBy').onchange = renderRiwayat;
    document.getElementById('searchNama').oninput = renderRiwayat;

    renderKatalog();
    renderCart();
    renderRiwayat();
});
