# Zima OS - iOS 26 Style UI 🎨

A beautiful, modern iOS-inspired user interface for Linux-based Zima OS, featuring glassmorphism effects, smooth animations, and an intuitive design.

![iOS 26 Style](https://img.shields.io/badge/Style-iOS%2026-blue)
![Platform](https://img.shields.io/badge/Platform-Linux-orange)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

- **Modern iOS Design**: Sleek, minimalist interface inspired by iOS 26
- **Glassmorphism Effects**: Beautiful frosted glass blur effects throughout the UI
- **Animated Wallpaper**: Dynamic gradient background with smooth transitions
- **App Icons**: 12 customizable app icons with gradient backgrounds
- **Dock**: iOS-style dock with your favorite apps
- **Control Center**: Quick access panel for system controls
- **Status Bar**: Real-time clock and system indicators
- **Interactive Elements**: Smooth animations and transitions
- **Responsive Design**: Works on desktop and mobile screens
- **Keyboard Shortcuts**: Quick navigation and control

## 🚀 Quick Start

1. Open `index.html` in your web browser:
   ```bash
   # Using Python
   python3 -m http.server 8000
   # Then visit http://localhost:8000

   # Or using Firefox/Chrome
   firefox index.html
   # or
   google-chrome index.html
   ```

2. Enjoy the iOS 26 style interface!

## 🎮 Interactive Features

### Control Center
- **Open**: Click the right side of the status bar
- **Close**: Click the X button or press Escape
- **Controls**: WiFi, Bluetooth, Airplane Mode, Silent Mode
- **Sliders**: Brightness and Volume controls

### App Launcher
- **Click any app icon** to launch (shows notification)
- **Hover effects** on all interactive elements
- **Ripple animation** on app clicks

### Navigation
- **Page Swipe**: Use arrow keys or swipe gestures
- **Page Indicators**: Three dots at the bottom show current page

### Keyboard Shortcuts
- `Ctrl/Cmd + Space`: Toggle Control Center
- `Arrow Keys`: Switch between pages
- `Escape`: Close Control Center

## 🎨 Design Elements

### Color Palette
- **Dynamic Gradient Wallpaper**: Purple, pink, and blue tones
- **Glassmorphism**: Semi-transparent panels with blur
- **Dark Theme**: Optimized for comfortable viewing

### Components
1. **Status Bar**: Time, signal, battery indicators
2. **App Grid**: 4x3 grid of app icons
3. **Dock**: 4 quick-access apps
4. **Control Center**: System controls and settings
5. **Notifications**: Toast-style messages

## 📱 Included Apps

1. **Files** - File manager
2. **Settings** - System configuration
3. **Browser** - Web browsing
4. **Terminal** - Command line access
5. **Photos** - Image gallery
6. **Music** - Media player
7. **Messages** - Messaging app
8. **Calendar** - Date and events
9. **Notes** - Note taking
10. **Calculator** - Math calculations
11. **Weather** - Weather info
12. **App Store** - Application marketplace

## 🛠️ Customization

### Adding New Apps
Edit `index.html` and add a new app icon:

```html
<div class="app-icon" data-app="myapp">
    <div class="icon-bg" style="background: linear-gradient(135deg, #color1 0%, #color2 100%);">
        <span class="icon-symbol">🎯</span>
    </div>
    <span class="app-name">My App</span>
</div>
```

### Changing Colors
Edit `styles.css` to modify the gradient wallpaper:

```css
.wallpaper {
    background: linear-gradient(135deg,
        #your-color-1 0%,
        #your-color-2 50%,
        #your-color-3 100%);
}
```

### Modifying Behavior
Edit `script.js` to customize interactions and animations.

## 🌟 Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Glassmorphism, animations, gradients
- **Vanilla JavaScript**: No frameworks, pure JS
- **Modern CSS Features**: Backdrop filters, CSS Grid, Flexbox

## 📐 Browser Compatibility

- ✅ Chrome/Chromium 88+
- ✅ Firefox 103+
- ✅ Safari 15.4+
- ✅ Edge 88+

**Note**: Glassmorphism effects require browsers with backdrop-filter support.

## 🎯 Project Structure

```
.
├── index.html      # Main HTML structure
├── styles.css      # CSS styling and animations
├── script.js       # JavaScript interactivity
└── README.md       # Documentation
```

## 💡 Usage Tips

1. **Best Experience**: Use a modern browser with hardware acceleration enabled
2. **Performance**: The animated wallpaper uses GPU acceleration for smooth animations
3. **Customization**: All colors and animations can be easily modified in CSS
4. **Responsive**: Works on both desktop and mobile devices

## 🚧 Future Enhancements

- [ ] Widget support
- [ ] App drawer with search
- [ ] Multi-page support with actual page switching
- [ ] Dark/Light theme toggle
- [ ] Customizable wallpapers
- [ ] Real app integration
- [ ] System tray functionality
- [ ] Gesture controls

## 📝 License

MIT License - feel free to use and modify for your projects!

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

## 👨‍💻 Author

Built with ❤️ for Zima OS

---

**Enjoy your iOS 26 style experience on Linux!** 🎉