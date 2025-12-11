// 1. Ambil elemen tombol CTA
const whatsappCta = document.getElementById('whatsapp-cta');

// 2. Tentukan nomor WhatsApp dan pesan awal
// Catatan: Ganti '628123456789' dengan nomor telepon Anda.
// Gunakan format internasional tanpa tanda '+' atau '00'.
const phoneNumber = '62881012713528';

// Pesan yang akan muncul otomatis di kolom chat.
// Ganti pesan ini sesuai keinginan Anda.
const message = 'hal apakah semua pesanan ready'; 

// Gunakan encodeURIComponent untuk memastikan spasi dan karakter khusus terbaca.
const encodedMessage = encodeURIComponent(message);

// 3. Buat URL WhatsApp
// Formatnya adalah: https://wa.me/nomorwhatsapp?text=pesan
// MENGGUNAKAN VARIABEL: phoneNumber dan encodedMessage
const whatsappUrl =`https://wa.me/62881012713528?text=halo apakah semua pesanan ready`;

// 4. Tambahkan event listener untuk merespons klik
whatsappCta.addEventListener('click', () => {
    // Buka URL WhatsApp di tab baru
    window.open(whatsappUrl, '_blank');
});


const gcfe = document.querySelector('.gcfe');
const ocfe = document.querySelector('.ocfe');
const pcfe = document.querySelector('.pcfe');
const green = document.querySelector('.green');
const orange = document.querySelector('.orange');
const pink = document.querySelector('.pink');

gcfe.addEventListener('click', ()=>{
    green.style.opacity = '1'
    green.style.transform = 'rotate(0deg)'

    pink.style.opacity = '0'
    pink.style.transform = 'rotate(-90deg)'
    orange.style.opacity = '0'
    orange.style.transform = 'rotate(-90deg)'
})

ocfe.addEventListener('click', ()=>{
    orange.style.opacity = '1'
    orange.style.transform = 'rotate(0deg)'

    pink.style.opacity = '0'
    pink.style.transform = 'rotate(-90deg)'
    green.style.opacity = '0'
    green.style.transform = 'rotate(-90deg)'
})

pcfe.addEventListener('click', ()=>{
    pink.style.opacity = '1'
    pink.style.transform = 'rotate(0deg)'

    green.style.opacity = '0'
    green.style.transform = 'rotate(-90deg)'
    orange.style.opacity = '0'
    orange.style.transform = 'rotate(-90deg)'
})

