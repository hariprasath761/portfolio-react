# Image Assets Guide

This folder contains all image assets used in the portfolio.

## 📁 Folder Structure

```
assets/
├── profile/          # Profile pictures
├── screenshots/      # App/Project screenshots
└── app-icons/       # Deployed app icons
```

## 📏 Required Image Sizes & Specifications

### 1. Profile Picture (`profile/`)
- **File name**: `profile.jpg` or `profile.png`
- **Recommended size**: **300x300 pixels** (minimum)
- **Aspect ratio**: 1:1 (Square)
- **Format**: JPG or PNG
- **Max file size**: 500KB
- **Usage**: Hero section profile display
- **Notes**: Image will be displayed as a circle with gradient border

### 2. Project Screenshots (`screenshots/`)
- **File names**: `project1.jpg`, `project2.jpg`, etc. (or descriptive names)
- **Recommended size**: **800x500 pixels**
- **Aspect ratio**: 16:10 or 8:5
- **Format**: JPG or PNG
- **Max file size**: 1MB per image
- **Usage**: Featured projects section
- **Notes**: 
  - Landscape orientation works best
  - Will be cropped to 220px height on display
  - Use high-quality screenshots for best results

**Naming convention for projects:**
- `finflow-screenshot.jpg` - FinFlow Finance Manager
- `trackmate-screenshot.jpg` - TrackMate Employee Tracker
- `shophub-screenshot.jpg` - ShopHub Shopping Platform
- `fitpro-screenshot.jpg` - FitPro Fitness Companion
- `learnsphere-screenshot.jpg` - LearnSphere Learning Platform
- `skyview-screenshot.jpg` - SkyView Weather App

### 3. Deployed App Icons (`app-icons/`)
- **File names**: Descriptive names like `canfin-icon.png`, `flexsmart-icon.png`
- **Recommended size**: **512x512 pixels** (or 1024x1024 for retina)
- **Aspect ratio**: 1:1 (Square)
- **Format**: PNG (with transparency if needed)
- **Max file size**: 200KB per icon
- **Usage**: Deployed Apps section
- **Notes**: 
  - Should be the actual app icon used in stores
  - Displayed at 90px, but high-res ensures clarity
  - Rounded corners applied via CSS

**Naming convention for deployed apps:**
- `canfin-icon.png` - Canfin Home Loans
- `flexsmart-icon.png` - FlexSmart
- `routebus-icon.png` - Route-Bus Tracker
- `employee-tracker-icon.png` - Employee Tracker Pro

## 📝 How to Add Your Images

1. Place your images in the appropriate folders
2. Rename them according to the conventions above
3. The components will automatically use them
4. Supported formats: JPG, PNG, WebP

## 🎨 Image Optimization Tips

- Compress images before uploading (use tools like TinyPNG, ImageOptim)
- Use WebP format for better compression (optional)
- Ensure good contrast and clarity
- Profile picture should have a clean background or use a professional headshot
- Screenshots should show the best features of your apps
- App icons should be the official store icons for consistency

## 🔄 Fallback

If an image is missing, placeholder images will be displayed until you add your actual images.
