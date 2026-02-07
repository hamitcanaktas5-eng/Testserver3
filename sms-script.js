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

// Menü overlay dışına tıklanınca kapat
menuOverlay.addEventListener('click', (e) => {
    if (e.target === menuOverlay) {
        menuOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Destek Balonu İşlemleri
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

// Modal dışına tıklanınca kapat
supportModal.addEventListener('click', (e) => {
    if (e.target === supportModal) {
        supportModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Satın Alma ve Toplu Sipariş İşlemleri
const purchaseModal = document.getElementById('purchase-modal');
const closePurchaseBtn = document.getElementById('close-purchase');
const selectedServiceSpan = document.getElementById('selected-service');
const selectedPriceSpan = document.getElementById('selected-price');

// Tüm butonları (Normal ve Toplu) tek seferde tanımlayalım
const allOrderButtons = document.querySelectorAll('.buy-button, .bulk-button');

allOrderButtons.forEach(button => {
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

// Satın alma modal dışına tıklanınca kapat
purchaseModal.addEventListener('click', (e) => {
    if (e.target === purchaseModal) {
        purchaseModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// ESC tuşu ile modalları kapat
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        menuOverlay.classList.remove('active');
        supportModal.classList.remove('active');
        purchaseModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Destek balonu sürükleme özelliği (Mobil ve Masaüstü)
let isDragging = false;
let currentX;
let currentY;
let initialX;
let initialY;
let xOffset = 0;
let yOffset = 0;

supportBubble.addEventListener('mousedown', dragStart);
supportBubble.addEventListener('touchstart', dragStart, {passive: false});

document.addEventListener('mousemove', drag);
document.addEventListener('touchmove', drag, {passive: false});

document.addEventListener('mouseup', dragEnd);
document.addEventListener('touchend', dragEnd);

function dragStart(e) {
    if (e.type === 'touchstart') {
        initialX = e.touches[0].clientX - xOffset;
        initialY = e.touches[0].clientY - yOffset;
    } else {
        initialX = e.clientX - xOffset;
        initialY = e.clientY - yOffset;
    }
    if (e.target === supportBubble || supportBubble.contains(e.target)) {
        isDragging = true;
    }
}

function drag(e) {
    if (isDragging) {
        if (e.type === 'touchmove') {
            currentX = e.touches[0].clientX - initialX;
            currentY = e.touches[0].clientY - initialY;
        } else {
            currentX = e.clientX - initialX;
            currentY = e.clientY - initialY;
        }
        xOffset = currentX;
        yOffset = currentY;
        setTranslate(currentX, currentY, supportBubble);
    }
}

function dragEnd() {
    initialX = currentX;
    initialY = currentY;
    isDragging = false;
}

function setTranslate(xPos, yPos, el) {
    el.style.transform = `translate3d(${xPos}px, ${yPos}px, 0)`;
}

// Sayfa yüklendiğinde efektleri çalıştır
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});
