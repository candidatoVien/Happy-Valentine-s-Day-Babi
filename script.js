// Create floating heart balloons
function createBalloons() {
    const container = document.getElementById('balloonsContainer');
    const balloonCount = 25;

    for (let i = 0; i < balloonCount; i++) {
        const balloon = document.createElement('div');
        balloon.className = 'balloon';

        // Random positioning and animation
        balloon.style.left = Math.random() * 100 + 'vw';
        balloon.style.animationDuration = (Math.random() * 5 + 8) + 's';
        balloon.style.animationDelay = (Math.random() * 10) + 's';

        // Random sizes
        const size = Math.random() * 30 + 40;
        balloon.style.width = size + 'px';
        balloon.style.height = size * 1.4 + 'px';

        // Random colors
        const colors = ['#ffb6c1', '#ff69b4', '#ffc0cb', '#ff1493', '#db7093'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        balloon.style.background = `radial-gradient(ellipse at 30% 30%, ${randomColor}, ${randomColor})`;

        container.appendChild(balloon);
    }
}

// Initialize balloons when page loads
document.addEventListener('DOMContentLoaded', function() {
    createBalloons();
});

// Show envelope section (when Yes is clicked)
function showEnvelope() {
    document.getElementById('homeSection').classList.add('hidden');
    document.getElementById('envelopeSection').classList.remove('hidden');
}

// Show sad section (when No is clicked)
function showSad() {
    document.getElementById('homeSection').classList.add('hidden');
    document.getElementById('sadSection').classList.remove('hidden');
}

// Go back to home section
function goBack() {
    document.getElementById('sadSection').classList.add('hidden');
    document.getElementById('envelopeSection').classList.add('hidden');
    document.getElementById('loveLetterSection').classList.add('hidden');
    document.getElementById('homeSection').classList.remove('hidden');
}

// Open envelope to show love letter
function openEnvelope() {
    document.getElementById('envelopeSection').classList.add('hidden');
    document.getElementById('loveLetterSection').classList.remove('hidden');

    // Play the video with sound
    const video = document.querySelector('.love-video');
    if (video) {
        video.muted = false;
        video.play().catch(e => console.log('Video autoplay prevented'));
    }
}

// Go to home from love letter
function goToHome() {
    // Stop the video when going back
    const video = document.querySelector('.love-video');
    if (video) {
        video.pause();
        video.currentTime = 0;
    }

    document.getElementById('loveLetterSection').classList.add('hidden');
    document.getElementById('homeSection').classList.remove('hidden');
}