// Hamburger Menü İşlemleri
const hamburger = document.getElementById('hamburger');
const menuOverlay = document.getElementById('menu-overlay');
const closeMenu = document.getElementById('close-menu');

hamburger.addEventListener('click', () => {
    menuOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
});

closeMenu.addEventListener('click', () => {
    menuOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Menü linklerine tıklanınca menüyü kapat (Link engelleme kaldırıldı)
const menuLinks = document.querySelectorAll('.menu-link');
menuLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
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

// Yıldız Puanlama Sistemi
const stars = document.querySelectorAll('.star');
const ratingInput = document.getElementById('rating');
const ratingError = document.getElementById('rating-error');

stars.forEach(star => {
    star.addEventListener('click', () => {
        const value = star.getAttribute('data-value');
        ratingInput.value = value;
        if(ratingError) ratingError.classList.remove('show');
        
        stars.forEach(s => {
            if (s.getAttribute('data-value') <= value) {
                s.classList.add('active');
                s.style.color = '#ffc107';
            } else {
                s.classList.remove('active');
                s.style.color = '#ddd';
            }
        });
    });
});

// Yorum Formu Gönderimi
const reviewForm = document.getElementById('review-form');
if (reviewForm) {
    reviewForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const rating = ratingInput.value;
        if (rating === '0' || rating === '') {
            if(ratingError) ratingError.classList.add('show');
            return;
        }
        const email = document.getElementById('email').value;
        alert(`Yorumunuz alındı Hamit! İncelendikten sonra yayına alınacaktır.\nE-posta: ${email}`);
        reviewForm.reset();
        ratingInput.value = '0';
        stars.forEach(s => { s.style.color = '#ddd'; s.classList.remove('active'); });
    });
}

// Sorgu Modalı İşlemleri
const queryButton = document.getElementById('query-button');
const queryModal = document.getElementById('query-modal');
const closeQueryBtn = document.getElementById('close-query');
const queryFormElement = document.getElementById('query-form-element');

if (queryButton) {
    queryButton.addEventListener('click', () => {
        queryModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
}

if (closeQueryBtn) {
    closeQueryBtn.addEventListener('click', () => {
        queryModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
}

// ESC ile Kapatma
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        menuOverlay.classList.remove('active');
        supportModal.classList.remove('active');
        if(queryModal) queryModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Destek Balonu Sürükleme (Stabilize Edildi)
let isDragging = false;
let currentX, currentY, initialX, initialY;
let xOffset = 0, yOffset = 0;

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
    if (e.target === supportBubble || supportBubble.contains(e.target)) isDragging = true;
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
        xOffset = currentX; yOffset = currentY;
        supportBubble.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
    }
}

function dragEnd() {
    initialX = currentX; initialY = currentY;
    isDragging = false;
}

// Yükleme Animasyonu
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});
