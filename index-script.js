// Giriş animasyonunu 3 saniye sonra gizle
setTimeout(() => {
    const welcome = document.getElementById('welcome-screen');
    if(welcome) welcome.style.display = 'none';
}, 3000);

// Hamburger Menü Elemanları
const hamburger = document.getElementById('hamburger');
const menuOverlay = document.getElementById('menu-overlay');
const closeMenu = document.getElementById('close-menu');

// Menüyü Aç
hamburger.addEventListener('click', () => {
    menuOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
});

// Menüyü Kapat
closeMenu.addEventListener('click', () => {
    menuOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Menü linklerine tıklanınca menüyü kapat ve SAYFAYA GİT
const menuLinks = document.querySelectorAll('.menu-link');
menuLinks.forEach(link => {
    link.addEventListener('click', () => {
        // e.preventDefault() KALDIRILDI - Artık sayfalar arası geçiş yapılabilecek.
        menuOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});

// Dışarı tıklayınca menü kapansın
menuOverlay.addEventListener('click', (e) => {
    if (e.target === menuOverlay) {
        menuOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Destek Modalı İşlemleri
const supportBubble = document.getElementById('support-bubble');
const supportModal = document.getElementById('support-modal');
const closeSupportBtn = document.getElementById('close-support');

supportBubble.addEventListener('click', () => {
    supportModal.classList.add('active');
    document.body.style.overflow = 'hidden';
});

closeSupportBtn.addEventListener('click', () => {
    supportModal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Satın Alma Modalı
const buyButtons = document.querySelectorAll('.buy-button');
const purchaseModal = document.getElementById('purchase-modal');
const closePurchaseBtn = document.getElementById('close-purchase');
const selectedServiceSpan = document.getElementById('selected-service');
const selectedPriceSpan = document.getElementById('selected-price');

buyButtons.forEach(button => {
    button.addEventListener('click', () => {
        const serviceName = button.getAttribute('data-service');
        const servicePrice = button.getAttribute('data-price');
        
        selectedServiceSpan.textContent = serviceName;
        selectedPriceSpan.textContent = servicePrice;
        
        purchaseModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

closePurchaseBtn.addEventListener('click', () => {
    purchaseModal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// ESC Tuşu Kontrolü
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        menuOverlay.classList.remove('active');
        supportModal.classList.remove('active');
        purchaseModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Sayfa yüklendiğinde gövdeye sınıf ekle
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});
