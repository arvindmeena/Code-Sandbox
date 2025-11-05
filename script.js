// Time Update
function updateTime() {
    const timeElement = document.getElementById('time');
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    timeElement.textContent = `${hours}:${minutes}`;
}

updateTime();
setInterval(updateTime, 1000);

// Control Center Toggle
const controlCenter = document.getElementById('controlCenter');
const closeControl = document.getElementById('closeControl');
const statusBar = document.querySelector('.status-bar');

// Open control center by clicking on status bar right side
statusBar.addEventListener('click', (e) => {
    const rect = statusBar.getBoundingClientRect();
    const clickX = e.clientX - rect.left;

    // If clicked on right third of status bar
    if (clickX > (rect.width * 2 / 3)) {
        controlCenter.classList.toggle('show');
    }
});

// Close control center
closeControl.addEventListener('click', () => {
    controlCenter.classList.remove('show');
});

// Close control center when clicking outside
document.addEventListener('click', (e) => {
    if (!controlCenter.contains(e.target) &&
        !statusBar.contains(e.target) &&
        controlCenter.classList.contains('show')) {
        controlCenter.classList.remove('show');
    }
});

// App Click Handlers
const appIcons = document.querySelectorAll('.app-icon');
appIcons.forEach(icon => {
    icon.addEventListener('click', function() {
        const appName = this.getAttribute('data-app') || this.querySelector('.app-name')?.textContent;

        // Create ripple effect
        const ripple = document.createElement('div');
        ripple.style.position = 'absolute';
        ripple.style.width = '100px';
        ripple.style.height = '100px';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.5)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s ease-out';
        ripple.style.pointerEvents = 'none';

        const iconBg = this.querySelector('.icon-bg');
        iconBg.style.position = 'relative';
        iconBg.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);

        if (appName) {
            showNotification(`Opening ${appName}...`);
        }
    });
});

// Add ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }

    .notification {
        position: fixed;
        top: 60px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(20, 20, 20, 0.95);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        color: white;
        padding: 16px 24px;
        border-radius: 16px;
        z-index: 3000;
        font-size: 14px;
        font-weight: 500;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
        animation: slideDown 0.3s ease, slideUp 0.3s ease 2.7s;
        border: 1px solid rgba(255, 255, 255, 0.1);
    }

    @keyframes slideDown {
        from {
            transform: translateX(-50%) translateY(-100%);
            opacity: 0;
        }
        to {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }
    }

    @keyframes slideUp {
        from {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }
        to {
            transform: translateX(-50%) translateY(-100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Notification System
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Control Center Toggle Functionality
const controlItems = document.querySelectorAll('.control-item');
controlItems.forEach(item => {
    item.addEventListener('click', function() {
        this.style.background = 'rgba(255, 255, 255, 0.3)';

        setTimeout(() => {
            this.style.background = 'rgba(255, 255, 255, 0.15)';
        }, 200);

        const itemName = this.querySelector('span').textContent;
        showNotification(`${itemName} toggled`);
    });
});

// Brightness Slider
const brightnessSlider = document.querySelector('.brightness-control .slider');
brightnessSlider.addEventListener('input', function() {
    const brightness = this.value / 100;
    document.querySelector('.wallpaper').style.filter = `brightness(${0.5 + brightness * 0.5})`;
});

// Volume Slider
const volumeSlider = document.querySelector('.volume-control .slider');
volumeSlider.addEventListener('input', function() {
    // Visual feedback only
    const volume = this.value;
    if (volume == 0) {
        document.querySelector('.volume-control .control-label span:first-child').textContent = '🔇';
    } else if (volume < 50) {
        document.querySelector('.volume-control .control-label span:first-child').textContent = '🔉';
    } else {
        document.querySelector('.volume-control .control-label span:first-child').textContent = '🔊';
    }
});

// Page indicator animation (simulated swipe)
let currentPage = 0;
const dots = document.querySelectorAll('.dot');

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Space to open control center
    if ((e.ctrlKey || e.metaKey) && e.code === 'Space') {
        e.preventDefault();
        controlCenter.classList.toggle('show');
    }

    // Arrow keys to simulate page swipe
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        if (e.key === 'ArrowLeft' && currentPage > 0) {
            currentPage--;
        } else if (e.key === 'ArrowRight' && currentPage < dots.length - 1) {
            currentPage++;
        }

        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentPage);
        });
    }

    // Escape to close control center
    if (e.key === 'Escape') {
        controlCenter.classList.remove('show');
    }
});

// Touch/Mouse swipe detection for pages
let touchStartX = 0;
let touchEndX = 0;

document.querySelector('.home-screen').addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

document.querySelector('.home-screen').addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

// Mouse swipe for desktop
let mouseDown = false;
let mouseStartX = 0;

document.querySelector('.home-screen').addEventListener('mousedown', (e) => {
    mouseDown = true;
    mouseStartX = e.screenX;
});

document.querySelector('.home-screen').addEventListener('mouseup', (e) => {
    if (mouseDown) {
        touchStartX = mouseStartX;
        touchEndX = e.screenX;
        handleSwipe();
        mouseDown = false;
    }
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0 && currentPage < dots.length - 1) {
            // Swipe left
            currentPage++;
        } else if (diff < 0 && currentPage > 0) {
            // Swipe right
            currentPage--;
        }

        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentPage);
        });
    }
}

// Battery indicator animation
let batteryLevel = 100;
setInterval(() => {
    // Simulate battery drain (very slowly)
    if (Math.random() < 0.1 && batteryLevel > 20) {
        batteryLevel -= 1;
        document.querySelector('.battery').textContent = `🔋 ${batteryLevel}%`;
    }
}, 30000); // Update every 30 seconds

// Welcome notification on load
window.addEventListener('load', () => {
    setTimeout(() => {
        showNotification('Welcome to Zima OS');
    }, 1000);
});

console.log('🎨 Zima OS - iOS 26 Style UI loaded successfully!');
console.log('💡 Tip: Click the right side of the status bar to open Control Center');
console.log('⌨️  Keyboard shortcuts:');
console.log('   - Ctrl/Cmd + Space: Toggle Control Center');
console.log('   - Arrow keys: Switch pages');
console.log('   - Escape: Close Control Center');
