# Image Assets Setup Guide

## 📁 Folder Structure

Your portfolio now uses local image assets. Add your images to these folders:

```
src/assets/
├── profile/          # Profile picture
├── screenshots/      # Project screenshots
└── app-icons/        # Deployed app icons
```

## 📐 Image Specifications

### Profile Picture (`assets/profile/`)
- **Filename**: `profile.jpg` or `profile.png`
- **Size**: 300x300px minimum (higher resolution recommended)
- **Aspect Ratio**: 1:1 (square)
- **Format**: JPG or PNG
- **Max File Size**: 500KB
- **Used in**: Hero section (displayed at 130px with circular mask)

### Project Screenshots (`assets/screenshots/`)
Required filenames:
- `finflow-screenshot.jpg`
- `trackmate-screenshot.jpg`
- `shophub-screenshot.jpg`
- `fitpro-screenshot.jpg`
- `learnsphere-screenshot.jpg`
- `skyview-screenshot.jpg`

**Specifications**:
- **Size**: 800x500px recommended
- **Aspect Ratio**: 16:10 (landscape)
- **Format**: JPG or PNG
- **Max File Size**: 1MB per image
- **Used in**: Projects section (displayed at 220px height, scales to 1.08x on hover)

### App Icons (`assets/app-icons/`)
Required filenames:
- `canfin-icon.png`
- `flexsmart-icon.png`
- `routebus-icon.png`
- `emptracker-icon.png`

**Specifications**:
- **Size**: 512x512px minimum
- **Aspect Ratio**: 1:1 (square)
- **Format**: PNG with transparency
- **Max File Size**: 200KB per icon
- **Used in**: Deployed Apps section (displayed at 90px)

## 🎨 Optimization Tips

1. **Compression**: Use tools like TinyPNG or ImageOptim to reduce file sizes
2. **Format Choice**: 
   - Use JPG for photos/screenshots (better compression)
   - Use PNG for logos/icons (supports transparency)
3. **Resolution**: Provide 2x resolution for Retina displays (e.g., 600x600px for 300px display)
4. **File Naming**: Use lowercase with hyphens, no spaces

## ⚙️ How It Works

The components use a fallback system:
- If your image file exists → It loads your actual image
- If file is missing → Shows a placeholder until you add the real image

This means the app will work even if you haven't added all images yet!

## 📝 Adding Images

1. Save your images with the exact filenames listed above
2. Place them in the correct folders under `src/assets/`
3. The app will automatically detect and load them
4. No code changes needed!

## 🔄 Customizing Filenames

If you want to use different filenames:

1. **Hero Profile**: Edit `Hero.jsx` line 8:
   ```js
   var profileImage = require('../../assets/profile/your-filename.jpg');
   ```

2. **Project Screenshots**: Update `Projects.jsx` lines 23-28:
   ```js
   screenshot: importScreenshot('your-filename.jpg'),
   ```

3. **App Icons**: Update `DeployedApps.jsx` lines 22, 31, 40, 49:
   ```js
   appIcon: importAppIcon('your-filename.png'),
   ```
