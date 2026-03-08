function menuDegistir(element, sayfa) {
    var menuler = document.querySelectorAll('.sidebar a');
    for (var i = 0; i < menuler.length; i++) {
        menuler[i].classList.remove('active');
    }
    element.classList.add('active');

    document.getElementById('anasayfa-sayfa').style.display = 'none';
    document.getElementById('kitaplar-sayfa').style.display = 'none';
    document.getElementById('siparisler-sayfa').style.display = 'none';
    document.getElementById('musteriler-sayfa').style.display = 'none';

    if (sayfa === 'anasayfa') {
        document.getElementById('anasayfa-sayfa').style.display = 'block';
    } else if (sayfa === 'kitaplar') {
        document.getElementById('kitaplar-sayfa').style.display = 'block';
        tumKitaplariGoster();
    } else if (sayfa === 'siparisler') {
        document.getElementById('siparisler-sayfa').style.display = 'block';
    } else if (sayfa === 'musteriler') {
        document.getElementById('musteriler-sayfa').style.display = 'block';
    }
}

function yeniKitapFormu() {
    alert("Şu an maalesef çalışmıyor")
}
function kitapSil(id) {
    alert("Şu an maalesef çalışmıyor")
}
function cikisYap() {
    alert('Çıkış yapılıyor');
    window.location.href = 'index.html';
}
