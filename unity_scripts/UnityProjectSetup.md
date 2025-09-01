# Cosmic Racers Unity Project Setup & Deployment Guide

## 🎮 Project Structure

```
CosmicRacers/
├── Assets/
│   ├── Scripts/
│   │   ├── KartController.cs
│   │   ├── RaceManager.cs
│   │   └── PowerUp.cs
│   ├── Models/
│   │   ├── cosmic_kart.fbx
│   │   └── track_segments/
│   ├── Materials/
│   │   ├── KartMaterials/
│   │   └── TrackMaterials/
│   ├── Prefabs/
│   │   ├── Kart.prefab
│   │   ├── PowerUps/
│   │   └── TrackPieces/
│   ├── Scenes/
│   │   ├── MainMenu.unity
│   │   ├── RaceTrack_01.unity
│   │   └── Garage.unity
│   └── UI/
│       ├── Sprites/
│       └── Fonts/
```

## 🚀 Step-by-Step Setup

### 1. Create Unity Project
```bash
# Using Unity Hub
1. Open Unity Hub
2. Click "New Project"
3. Select "3D (URP)" template for better performance
4. Name: "CosmicRacers"
5. Location: C:\Users\maiso\Projects\Unis.games\CosmicRacers
```

### 2. Import Assets from Blender
```bash
# In Unity:
1. Create folders: Assets/Models, Assets/Materials
2. Copy cosmic_kart.fbx to Assets/Models/
3. Unity will auto-import with materials
```

### 3. Scene Setup
```csharp
// Basic scene hierarchy
Scene: RaceTrack_01
├── Environment
│   ├── Track
│   ├── Barriers
│   └── Skybox
├── Lighting
│   ├── Directional Light
│   └── Reflection Probes
├── GameManagers
│   ├── RaceManager
│   └── AudioManager
├── Players
│   ├── PlayerKart
│   └── AIKarts
└── UI
    ├── HUD
    └── Menus
```

### 4. Input System Setup
```json
// Input Actions (InputSystem package)
{
  "actions": [
    {
      "name": "Drive",
      "type": "Value",
      "binding": "Keyboard/W,S or Gamepad/LeftStick/Y"
    },
    {
      "name": "Steer", 
      "type": "Value",
      "binding": "Keyboard/A,D or Gamepad/LeftStick/X"
    },
    {
      "name": "Boost",
      "type": "Button",
      "binding": "Keyboard/Space or Gamepad/ButtonSouth"
    }
  ]
}
```

### 5. Physics Settings
```csharp
// Project Settings > Physics
Fixed Timestep: 0.02 (50Hz for smooth racing)
Default Solver Iterations: 10
Default Solver Velocity Iterations: 2
Default Material: 
  - Dynamic Friction: 0.6
  - Static Friction: 0.6
  - Bounciness: 0
```

## 🎨 Visual Effects & Polish

### Particle Effects
```csharp
// Boost particles
- Type: Cone
- Start Lifetime: 0.5
- Start Speed: 10
- Color: Gradient (Yellow to Orange)
- Emission: 50 particles/sec

// Dust/Smoke trails
- Type: Box
- Start Lifetime: 2
- Start Speed: 0
- Color: Brown/Gray with alpha fade
```

### Post-Processing (URP)
```yaml
Volume Profile:
  - Bloom:
      Intensity: 0.5
      Threshold: 1.1
  - Vignette:
      Intensity: 0.3
  - Color Grading:
      Saturation: 10
      Contrast: 5
```

## 📦 Build Settings

### WebGL Build
```csharp
// Player Settings
Product Name: Cosmic Racers
Company: Unis.games
WebGL Template: Progressive
Compression: Gzip
Graphics API: WebGL 2.0

// Quality Settings
Pixel Light Count: 4
Shadow Resolution: Medium
Texture Quality: Half
Anti-aliasing: 2x

// Build size optimization
- Strip Engine Code: Yes
- IL2CPP Code Generation: Faster (smaller builds)
```

### Windows Standalone
```csharp
// Player Settings
Fullscreen Mode: Windowed
Default Resolution: 1920x1080
Graphics API: Direct3D11
Target Architecture: x86_64
```

## 🌐 Deployment Pipeline

### 1. WebGL Deployment (for Unis.games)
```bash
# Build for WebGL
1. File > Build Settings > WebGL
2. Player Settings:
   - Enable "Data Caching"
   - Set Memory Size: 512MB
3. Build to: ../builds/WebGL/

# Integration with Next.js
<iframe 
  src="/games/cosmic-racers/index.html"
  width="100%" 
  height="600px"
  frameborder="0">
</iframe>
```

### 2. Itch.io Deployment
```bash
# Using Butler CLI
butler push ../builds/WebGL/ unisgames/cosmic-racers:html5
butler push ../builds/Windows/ unisgames/cosmic-racers:windows
```

### 3. Steam Deployment (Future)
```yaml
app_build.vdf:
  appid: YOUR_APP_ID
  desc: "Cosmic Racers"
  buildoutput: ../builds/Steam/
  contentroot: ../builds/Windows/
  depots:
    depot_1:
      FileMapping:
        LocalPath: "*"
        DepotPath: "."
```

## 🔗 Web3 Integration (Coreum)

### Unity-Coreum Bridge
```csharp
using System.Runtime.InteropServices;

public class CoreumBridge : MonoBehaviour 
{
    [DllImport("__Internal")]
    private static extern void ConnectWallet();
    
    [DllImport("__Internal")]
    private static extern string GetWalletAddress();
    
    [DllImport("__Internal")]
    private static extern void UnlockNFTKart(string tokenId);
    
    public void OnConnectWallet()
    {
        #if UNITY_WEBGL && !UNITY_EDITOR
        ConnectWallet();
        #endif
    }
}
```

### JavaScript Bridge (WebGL)
```javascript
// cosmic-racers-bridge.js
mergeInto(LibraryManager.library, {
  ConnectWallet: function() {
    // Connect to Keplr/Cosmostation
    window.parent.postMessage({
      type: 'CONNECT_WALLET',
      game: 'cosmic-racers'
    }, '*');
  },
  
  GetWalletAddress: function() {
    return window.coreumAddress || "";
  },
  
  UnlockNFTKart: function(tokenId) {
    window.parent.postMessage({
      type: 'VERIFY_NFT',
      tokenId: UTF8ToString(tokenId)
    }, '*');
  }
});
```

## 🎯 Performance Targets

- **WebGL**: 60 FPS @ 1080p
- **Mobile**: 30 FPS @ 720p  
- **Desktop**: 120 FPS @ 1440p
- **Load Time**: < 10 seconds
- **Memory**: < 1GB RAM

## 📊 Analytics Integration

```csharp
public class Analytics : MonoBehaviour
{
    void TrackEvent(string eventName, Dictionary<string, object> parameters)
    {
        // Unity Analytics
        UnityEngine.Analytics.Analytics.CustomEvent(eventName, parameters);
        
        // Custom backend
        StartCoroutine(SendToBackend(eventName, parameters));
    }
    
    // Track race completion, power-up usage, etc.
}
```

## 🚢 CI/CD Pipeline

```yaml
# .github/workflows/unity-build.yml
name: Build Cosmic Racers

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: game-ci/unity-builder@v2
        with:
          targetPlatform: WebGL
          unityVersion: 2022.3.10f1
      - uses: actions/upload-artifact@v2
        with:
          name: Build
          path: build
```

## ✅ Launch Checklist

- [ ] All kart models imported and configured
- [ ] Track layouts complete with checkpoints
- [ ] Physics tuned for fun gameplay
- [ ] UI/UX implemented (menus, HUD)
- [ ] Sound effects and music added
- [ ] Power-ups working correctly
- [ ] Multiplayer ready (if applicable)
- [ ] Web3 wallet integration tested
- [ ] Performance optimized for target platforms
- [ ] Analytics tracking key metrics
- [ ] Builds tested on all platforms
- [ ] Marketing materials prepared
- [ ] Store pages configured

## 🎮 Ready to Deploy!

The game is now ready for the complete pipeline:
**Blender (Assets) → Unity (Game) → Build → Deploy (Web/Steam/Mobile)**