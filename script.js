var sepetUrunleri = [];

function sepetModalAc() {
    document.getElementById("sepetModal").style.display = "block";
    sepetiGoster();
}

function sepetModalKapat() {
    document.getElementById("sepetModal").style.display = "none";
}

function sepeteEkle(kitap) {
    var sepet = parseInt(document.getElementById("sepet-yazi").innerText);
    document.getElementById("sepet-yazi").innerText = sepet + 1;

    sepetUrunleri.push(kitap);

    alert("Kitap sepete eklendi");
}

function sepetiGoster() {
    var sepetSayac = parseInt(document.getElementById("sepet-yazi").innerText);
    var sepetBos = document.getElementById("sepet-bos");
    var sepetDolu = document.getElementById("sepet-dolu");

    if (sepetSayac === 0) {
        sepetBos.style.display = "block";
        sepetDolu.style.display = "none";
        toplamHesapla();
    } else {
        sepetBos.style.display = "none";
        sepetDolu.style.display = "block";

        var html = '';
        for (var i = 0; i < sepetUrunleri.length; i++) {
            html += '<div class="sepet-urun">';
            html += '  <i class="fa-solid fa-book" style="font-size: 35px; color: #6aaf08; margin-right: 15px;"></i>';
            html += '  <div class="sepet-urun-bilgi">';
            html += '  <div class="sepet-urun-isim">' + sepetUrunleri[i] + '</div>';
            html += '  </div>';
            html += '  <i class="fa-solid fa-trash sepet-urun-sil" onclick="urunSil(' + i + ')"></i>';
            html += '</div>';
        }
        sepetDolu.innerHTML = html;

        toplamHesapla();
    }
}

function toplamHesapla() {
    var toplam = 0;
    if (sepetUrunleri.length != 0) {
        for (var i = 0; i < sepetUrunleri.length; i++) {
            var fiyatStr = sepetUrunleri[i].split(' ');
            var fiyat = fiyatStr[fiyatStr.length - 1];
            fiyat = fiyat.replace('₺', '').replace(',', '.');
            toplam += parseFloat(fiyat);
        }

    }
    else if (sepetUrunleri.length == 0) {
        toplam = 0;
    }


    document.getElementById("toplam-fiyat").innerText = toplam.toFixed(2).replace('.', ',') + ' ₺';
}

function urunSil(index) {
    sepetUrunleri.splice(index, 1);
    document.getElementById("sepet-yazi").innerText = sepetUrunleri.length;
    sepetiGoster();
}

function sepetiTemizle() {
    sepetUrunleri = [];
    document.getElementById("sepet-yazi").innerText = 0;
    document.getElementById("toplam-fiyat").innerText = "0,00 ₺";
    sepetModalKapat();
    alert("Sepetteki ürünler silinmiştir")
}

function siparisVer() {
    var sepetSayac = parseInt(document.getElementById("sepet-yazi").innerText);

    if (sepetSayac === 0) {
        alert("Sepetiniz boş!");
        return;
    }

    var toplam = document.getElementById("toplam-fiyat").innerText;
    alert("Sipariş vermek için giriş yapmanız gerekmektedir");
    sepetModalKapat();
}
function filtre(kategori) {
    var romanlar = document.getElementsByClassName("roman");
    var bilimler = document.getElementsByClassName("bilim");
    var tarihler = document.getElementsByClassName("tarih");

    if (kategori === "hepsi") {
        for (var i = 0; i < romanlar.length; i++) {
            romanlar[i].style.display = "block";
        }
        for (var i = 0; i < bilimler.length; i++) {
            bilimler[i].style.display = "block";
        }
        for (var i = 0; i < tarihler.length; i++) {
            tarihler[i].style.display = "block";
        }
        document.getElementById("kategori-buton").innerText="Tümü"
    }
    else if (kategori === "roman") {
        for (var i = 0; i < romanlar.length; i++) {
            romanlar[i].style.display = "block";
        }
        for (var i = 0; i < bilimler.length; i++) {
            bilimler[i].style.display = "none";
        }
        for (var i = 0; i < tarihler.length; i++) {
            tarihler[i].style.display = "none";
        }
        document.getElementById("kategori-buton").innerText="Roman"
    }
    else if (kategori === "bilim") {
        for (var i = 0; i < romanlar.length; i++) {
            romanlar[i].style.display = "none";
        }
        for (var i = 0; i < bilimler.length; i++) {
            bilimler[i].style.display = "block";
        }
        for (var i = 0; i < tarihler.length; i++) {
            tarihler[i].style.display = "none";
        }
        document.getElementById("kategori-buton").innerText="Bilim Kurgu"
    }
    else if (kategori === "tarih") {
        for (var i = 0; i < romanlar.length; i++) {
            romanlar[i].style.display = "none";
        }
        for (var i = 0; i < bilimler.length; i++) {
            bilimler[i].style.display = "none";
        }
        for (var i = 0; i < tarihler.length; i++) {
            tarihler[i].style.display = "block";
        }
        document.getElementById("kategori-buton").innerText="Tarih"
    }
}
function gonder() {
    if (document.getElementById("TextBox1").value == "" || document.getElementById("TextBox2").value == "" ||
        document.getElementById("TextBox3").value == "") {
        alert("Lütfen tüm alanları doldurunuz");
    }
    else {
        alert("Mesajınız iletilmiştir");
    }
}
function modalAc() {
    document.getElementById("girisModal").style.display = "block";
}

function modalKapat() {
    document.getElementById("girisModal").style.display = "none";
}

function tabDegistir(tab) {
    var girisTab = document.getElementById("girisTab");
    var kayitTab = document.getElementById("kayitTab");
    var girisForm = document.getElementById("girisForm");
    var kayitForm = document.getElementById("kayitForm");

    if (tab === 'giris') {
        girisForm.style.display = "block";
        kayitForm.style.display = "none";
        girisTab.classList.add("sekme-aktif");
        kayitTab.classList.remove("sekme-aktif");
    } else {
        girisForm.style.display = "none";
        kayitForm.style.display = "block";
        kayitTab.classList.add("sekme-aktif");
        girisTab.classList.remove("sekme-aktif");
    }
}

function girisYap() {
    var email = document.getElementById("girisEmail").value;
    var sifre = document.getElementById("girisSifre").value;

    if (email === "" || sifre == "") {
        alert("Lütfen tüm alanları doldurunuz!");
    } else {
        modalKapat();
    }
    if (email == "admin" && sifre == "admin123") {
        window.location.href = "admin.html";
    }
}

function kayitOl() {
    var adSoyad = document.getElementById("kayitAdSoyad").value;
    var email = document.getElementById("kayitEmail").value;
    var sifre = document.getElementById("kayitSifre").value;
    var sifreTekrar = document.getElementById("kayitSifreTekrar").value;

    if (adSoyad === "" || email === "" || sifre === "" || sifreTekrar === "") {
        alert("Lütfen tüm alanları doldurunuz!");
    } else if (sifre !== sifreTekrar) {
        alert("Şifreler eşleşmiyor!");
    } else if (sifre.length < 6) {
        alert("Şifre en az 6 karakter olmalıdır!");
    } else {
        alert("Kayıt başarılı! Giriş yapabilirsiniz.");
        tabDegistir('giris');
    }
}
function favori(){
    alert("Favorileri görüntülemek için giriş yapmanız gerekmektedir.");
}
function favoriEkle(){
    var yeni=parseInt(document.getElementById("favori-yazi").innerText);
    document.getElementById("favori-yazi").innerText=yeni+1;
    alert("Kitap favorilere eklendi");
}
function siteyukle(){
    window.location.href="index.html";
}