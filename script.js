
const semuaHalaman = document.querySelectorAll(".halaman");
const semuaMenu = document.querySelectorAll(".menu a");

const menu = document.getElementById("menu");
const menuToggle = document.getElementById("menuToggle");

function bukaHalaman(id) {
    const halamanTujuan = document.getElementById(id);

    if (!halamanTujuan) return;

    semuaHalaman.forEach(halaman => {
        halaman.classList.remove("aktif");
    });

    semuaMenu.forEach(link => {
        link.classList.remove("aktif");
    });

    halamanTujuan.classList.add("aktif");

    const menuAktif = document.querySelector(
        '.menu a[href="#' + id + '"]'
    );

    if (menuAktif) {
        menuAktif.classList.add("aktif");
    }

    menu.classList.remove("buka");
}

semuaMenu.forEach(link => {
    link.addEventListener("click", function(event) {
        event.preventDefault();

        const tujuan = this.getAttribute("href").substring(1);

        bukaHalaman(tujuan);

        history.replaceState(null, "", "#" + tujuan);
    });
});

document.querySelector(".tombol-masuk").addEventListener("click", function(event) {
    event.preventDefault();

    bukaHalaman("masuk");
    history.replaceState(null, "", "#masuk");
});

document.querySelector(".tombol-utama").addEventListener("click", function(event) {
    event.preventDefault();

    bukaHalaman("pemikiran");
    history.replaceState(null, "", "#pemikiran");
});

menuToggle.addEventListener("click", function() {
    menu.classList.toggle("buka");
});

// MEMBUKA HALAMAN SESUAI TAUTAN
const halamanAwal = window.location.hash.substring(1);

if (halamanAwal && document.getElementById(halamanAwal)) {
    bukaHalaman(halamanAwal);
} else {
    bukaHalaman("beranda");
}

// FORM MASUK DEMO
const formMasuk = document.getElementById("formMasuk");

formMasuk.addEventListener("submit", function(event) {
    event.preventDefault();

    const nama = document.getElementById("namaPengguna").value;
    const sandi = document.getElementById("kataSandi").value;
    const pesan = document.getElementById("pesanMasuk");

    if (nama === "fagijar" && sandi === "12345") {
        pesan.textContent = "Berhasil masuk. Selamat datang, " + nama + "!";
        pesan.style.color = "#00cc66";
    } else {
        pesan.textContent = "Nama pengguna atau kata sandi salah.";
        pesan.style.color = "#ff4444";
    }
});
