
let transaksi = JSON.parse(localStorage.getItem("transaksi")) || [];
let kategori = JSON.parse(localStorage.getItem("kategori")) || [
    "Makanan", "Transportasi", "Gaji", "Belanja"
];

function rupiah(angka) {
    return "Rp" + angka.toLocaleString("id-ID");
}

function simpan() {
    localStorage.setItem("transaksi", JSON.stringify(transaksi));
    localStorage.setItem("kategori", JSON.stringify(kategori));
}

function showPage(id, tombol) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.add("hidden");
    });

    document.getElementById(id).classList.remove("hidden");

    document.querySelectorAll(".sidebar a").forEach(link => {
        link.classList.remove("active");
    });

    tombol.classList.add("active");
}

document.getElementById("formTransaksi").addEventListener("submit", function(e) {
    e.preventDefault();

    const data = {
        id: Date.now(),
        nama: document.getElementById("nama").value,
        jenis: document.getElementById("jenis").value,
        kategori: document.getElementById("kategoriInput").value,
        nominal: Number(document.getElementById("nominal").value),
        tanggal: document.getElementById("tanggal").value
    };

    transaksi.push(data);
    simpan();
    this.reset();
    tampilkan();
    alert("Transaksi berhasil ditambahkan!");
});

function hapusTransaksi(id) {
    transaksi = transaksi.filter(item => item.id !== id);
    simpan();
    tampilkan();
}

function tampilkan() {
    let masuk = 0;
    let keluar = 0;

    transaksi.forEach(item => {
        if (item.jenis === "pemasukan") {
            masuk += item.nominal;
        } else {
            keluar += item.nominal;
        }
    });

    document.getElementById("saldo").textContent = rupiah(masuk - keluar);
    document.getElementById("pemasukan").textContent = rupiah(masuk);
    document.getElementById("pengeluaran").textContent = rupiah(keluar);

    const daftar = document.getElementById("daftarTransaksi");
    const terbaru = document.getElementById("transaksiTerbaru");

    daftar.innerHTML = "";
    terbaru.innerHTML = "";

    transaksi.slice().reverse().forEach(item => {
        const warna = item.jenis === "pemasukan" ? "#27976a" : "#d66f98";

        const html = `
            <div class="item">
                <strong>${item.nama}</strong>
                <p>${item.kategori} | ${item.tanggal}</p>
                <p style="color:${warna}">
                    ${item.jenis === "pemasukan" ? "+" : "-"}${rupiah(item.nominal)}
                </p>
                <button onclick="hapusTransaksi(${item.id})">Hapus</button>
            </div>
        `;

        daftar.innerHTML += html;
        if (terbaru.children.length < 5) {
            terbaru.innerHTML += html;
        }
    });
}

document.getElementById("formKategori").addEventListener("submit", function(e) {
    e.preventDefault();

    const nama = document.getElementById("namaKategori").value.trim();

    if (!nama) return;

    kategori.push(nama);
    simpan();
    this.reset();
    tampilkanKategori();
});

function hapusKategori(index) {
    kategori.splice(index, 1);
    simpan();
    tampilkanKategori();
}

function tampilkanKategori() {
    const daftar = document.getElementById("daftarKategori");
    daftar.innerHTML = "";

    kategori.forEach((nama, index) => {
        daftar.innerHTML += `
            <div class="item">
                ${nama}
                <button onclick="hapusKategori(${index})">Hapus</button>
            </div>
        `;
    });
}

tampilkan();
tampilkanKategori();
