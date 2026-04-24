document.addEventListener('DOMContentLoaded', () => {
    let timeLeft = 10;
    const countdownElement = document.getElementById('countdown');
    const countdownContainer = document.getElementById('countdown-container');
    const videoContainer = document.getElementById('video-container');
    const happyVideo = document.getElementById('happy-video');
    const startContainer = document.getElementById('start-container');
    const startBtn = document.getElementById('start-btn');

    startBtn.addEventListener('click', () => {
        // إخفاء زر البداية وإظهار العد التنازلي
        startContainer.classList.add('hidden');
        countdownContainer.classList.remove('hidden');
        
        const countdownInterval = setInterval(() => {
            timeLeft--;
            
            // Add animation class
            countdownElement.classList.remove('animate-pop');
            void countdownElement.offsetWidth; // Trigger reflow
            countdownElement.classList.add('animate-pop');
            
            countdownElement.textContent = timeLeft;

            if (timeLeft <= 0) {
                clearInterval(countdownInterval);
                
                // Hide countdown
                countdownContainer.style.opacity = '0';
                
                setTimeout(() => {
                    countdownContainer.classList.add('hidden');
                    
                    // Show and play video
                    videoContainer.classList.remove('hidden');
                    // Allow a small delay for display:flex to apply before changing opacity
                    setTimeout(() => {
                        videoContainer.classList.add('visible');
                        happyVideo.play().catch(e => console.error("Error playing video:", e));
                    }, 50);
                    
                }, 1000); // Wait for fade out
            }
        }, 1000);
    });
});
