// Sakura Animation
function createSakura() {
    const container = document.getElementById('sakura-container');
    const petal = document.createElement('div');
    petal.classList.add('petal');

    // Randomize starting position, size, and duration
    const startLeft = Math.random() * 100;
    const size = Math.random() * 20 + 10; // 10px to 30px
    const duration = Math.random() * 5 + 5; // 5s to 10s
    const delay = Math.random() * 5;

    petal.style.left = startLeft + 'vw';
    petal.style.width = size + 'px';
    petal.style.height = size + 'px';
    petal.style.animationDuration = duration + 's';
    petal.style.animationDelay = delay + 's';

    container.appendChild(petal);

    // Remove petal after animation to keep DOM clean
    setTimeout(() => {
        petal.remove();
    }, (duration + delay) * 1000);
}

// Create petals continuously
setInterval(createSakura, 300);

// Gift Box Logic
function openGift(boxNumber) {
    const content = document.getElementById(`content-${boxNumber}`).innerHTML;
    const modalBody = document.getElementById('modal-body-content');
    modalBody.innerHTML = content;
    
    const modal = document.getElementById('gift-modal');
    modal.classList.remove('hidden');
    modal.classList.add('active');

    // Optional: Add a sound effect here if desired
}

function closeModal() {
    const modal = document.getElementById('gift-modal');
    modal.classList.remove('active');
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 300);
}

// Close modal when clicking outside content
window.onclick = function(event) {
    const modal = document.getElementById('gift-modal');
    if (event.target == modal) {
        closeModal();
    }
}
