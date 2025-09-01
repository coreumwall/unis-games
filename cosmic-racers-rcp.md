# 3D Pixel Kart Racer - Race Control Protocol (RCP)
## Development Pipeline: Blender 4.2.2 LTS → Unity

---

## Phase 1: Pre-Production & Setup

### 1.1 Project Structure
```
ProjectRoot/
├── Blender/
│   ├── Models/
│   │   ├── Karts/
│   │   ├── Characters/
│   │   └── Track/
│   ├── Textures/
│   └── References/
├── Unity/
│   ├── Assets/
│   │   ├── Models/
│   │   ├── Materials/
│   │   ├── Scripts/
│   │   ├── Prefabs/
│   │   └── Scenes/
└── Documentation/
```

### 1.2 Technical Specifications
- **Target Resolution**: 320x240 upscaled (MK64 reference)
- **Polygon Budget**: 
  - Karts: 200-400 tris
  - Characters: 150-300 tris
  - Track sections: 50-100 tris per tile
- **Texture Resolution**: 64x64 or 128x128 pixel textures
- **Frame Rate Target**: 60 FPS

---

## Phase 2: Blender Asset Creation

### 2.1 Modeling Guidelines

#### Kart Modeling Checklist
- [ ] Base chassis (40-60 tris)
- [ ] 4 wheels (10 tris each)
- [ ] Steering wheel (8 tris)
- [ ] Seat geometry (20 tris)
- [ ] Engine block suggestion (15 tris)
- [ ] Apply scale (Ctrl+A → Scale)
- [ ] Origin point at base center

#### Character Modeling Checklist
- [ ] Head (40-60 tris)
- [ ] Body (30-50 tris)
- [ ] Arms (20 tris each)
- [ ] Hands (simplified mittens, 10 tris each)
- [ ] T-pose for rigging
- [ ] Height: 1.5-2 Blender units

#### Track Modeling Strategy
1. Create modular tile system (5x5 unit tiles)
2. Tile types needed:
   - Straight road
   - 45° turn
   - 90° turn
   - Ramp up/down
   - Fork/split
   - Start/finish line
3. Keep pivot points consistent at tile corner

### 2.2 Texturing for Pixel Art Style

#### Blender Shader Setup
```
Shader Editor Configuration:
1. Image Texture → Set to "Closest" (no interpolation)
2. Color Management → View Transform: Standard
3. Material Properties → Backface Culling: ON
```

#### UV Mapping Best Practices
- Grid snap UVs to pixel boundaries
- Use 1:1 pixel ratio
- No overlapping UVs (unique texture space)
- Test with checker pattern first

### 2.3 Export Settings
```
FBX Export Settings:
- Scale: FBX All
- Apply Scalings: FBX All
- Forward: -Z Forward
- Up: Y Up
- Apply Unit: Scale 1.0
- Geometry:
  ✓ Triangulate Faces
  ✓ Apply Modifiers
  ✗ Smoothing (None)
- Materials: Copy
- Textures: Copy (subfolder)
```

---

## Phase 3: Unity Implementation

### 3.1 Project Settings

#### Render Pipeline Configuration
```
Project Settings:
- Rendering: URP or Built-in (for retro look)
- Color Space: Gamma (for authentic retro colors)
- Quality:
  - Texture Quality: Full Res
  - Anisotropic Textures: Disabled
  - Anti Aliasing: Disabled
  - Soft Particles: Disabled
```

#### Import Settings for Models
```
Model Import:
- Scale Factor: 1
- Mesh Compression: Off
- Read/Write: Enabled
- Optimize Mesh: Off
- Normals: Import
- Tangents: None
```

#### Texture Import Settings
```
Texture Import:
- Texture Type: Sprite (2D and UI)
- Sprite Mode: Single
- Filter Mode: Point (no filter)
- Compression: None
- Max Size: 128
- Generate Mip Maps: Off
```

### 3.2 Core Systems Architecture

#### GameObject Hierarchy
```
Scene/
├── Managers/
│   ├── GameManager
│   ├── RaceManager
│   └── InputManager
├── Track/
│   ├── TrackMesh
│   ├── Checkpoints/
│   └── ItemBoxes/
├── Racers/
│   ├── Player
│   └── AI_Racers (3)
└── UI/
    ├── RaceUI
    └── MenuUI
```

### 3.3 Kart Physics Configuration

#### Rigidbody Settings
```csharp
// Kart Rigidbody Configuration
Mass: 1
Drag: 0.3
Angular Drag: 5
Collision Detection: Continuous
Constraints: Freeze Rotation X,Z

// Wheel Colliders (4 total)
Mass: 0.2
Suspension Distance: 0.2
Suspension Spring: 35000
Suspension Damper: 4500
Forward Friction: 1.5
Sideways Friction: 2.0
```

### 3.4 Core Scripts Structure

#### KartController.cs Components
```csharp
public class KartController : MonoBehaviour
{
    [Header("Movement")]
    public float maxSpeed = 50f;
    public float acceleration = 30f;
    public float turnStrength = 180f;
    public float gravity = 10f;
    public float drift = 0.95f;
    
    [Header("Input")]
    private float horizontalInput;
    private float verticalInput;
    private bool isDrifting;
    
    [Header("Components")]
    private Rigidbody rb;
    private Transform kartModel;
}
```

#### RaceManager.cs Structure
```csharp
public class RaceManager : MonoBehaviour
{
    [Header("Race Settings")]
    public int totalLaps = 3;
    public Transform[] checkpoints;
    public Transform[] startPositions;
    
    [Header("Racers")]
    public GameObject[] racers = new GameObject[4];
    private int[] racerPositions;
    private float[] racerTimes;
    
    [Header("Race State")]
    public enum RaceState { Countdown, Racing, Finished }
    public RaceState currentState;
}
```

---

## Phase 4: Gameplay Implementation

### 4.1 Movement System

#### Basic Movement Logic
1. **Acceleration**: Gradual speed increase with input
2. **Turning**: Rotation based on current speed
3. **Drifting**: Enhanced turning with speed penalty
4. **Air Control**: Limited rotation while airborne

#### Drift Mechanics
```
Drift Initiation:
- Hold brake + turn
- Kart slides at angle
- Smoke particles activate

Drift Boost Levels:
- Level 1: 1 second (blue sparks)
- Level 2: 2 seconds (orange sparks)
- Level 3: 3 seconds (purple sparks)
```

### 4.2 AI Racer System

#### AI Behavior Components
1. **Waypoint System**
   - Place waypoints along optimal racing line
   - AI follows with slight randomization

2. **Rubber Band AI**
   - Speed modifier based on position
   - Catch-up mechanics for trailing AI
   - Slowdown for leading AI

3. **Item Usage**
   - Strategic item deployment
   - Target selection logic

### 4.3 Item System

#### Core Items (MK64 Style)
1. **Banana**: Stationary hazard
2. **Green Shell**: Straight projectile
3. **Red Shell**: Homing projectile
4. **Mushroom**: Speed boost
5. **Lightning**: Shrink all opponents
6. **Star**: Invincibility + speed

#### Item Box Distribution
```
Position-based probability:
1st Place: Banana (70%), Green Shell (30%)
2nd Place: Banana (40%), Shells (40%), Mushroom (20%)
3rd Place: All items, balanced probability
4th Place: Powerful items favored (60%)
```

---

## Phase 5: Track Design

### 5.1 Track Layout Principles

#### Design Guidelines
- **Track Width**: 8-10 kart widths
- **Total Length**: 45-60 seconds per lap
- **Elevation Changes**: 2-3 major hills/ramps
- **Shortcuts**: 1 risky, 1 item-required
- **Item Box Placement**: Every 5-7 seconds of travel

### 5.2 Checkpoint System

#### Implementation Steps
1. Place invisible trigger colliders
2. Number checkpoints sequentially
3. Final checkpoint = lap counter
4. Anti-cheat: Must hit 75% of checkpoints

### 5.3 Visual Layers

#### Background Elements
- Skybox: Simple gradient or solid color
- Distant geometry: Low-poly mountains/structures
- Track borders: Clear visual barriers
- Decoration: Minimal, non-distracting

---

## Phase 6: Polish & Optimization

### 6.1 Performance Optimization

#### LOD Strategy
```
Distance from Camera:
0-20 units: Full detail
20-50 units: 50% polygon reduction
50+ units: Billboard sprites or remove
```

#### Batching Optimization
- Combine static track meshes
- Use texture atlases for similar materials
- Instance particle systems

### 6.2 Visual Effects

#### Particle Systems
1. **Exhaust**: 5-10 particles, billboard sprites
2. **Drift smoke**: 10-15 particles, ground-locked
3. **Boost flames**: 3-5 particles, bright colors
4. **Impact stars**: 8-12 particles, radial burst

#### Post-Processing Stack
```
Minimal Processing:
- Pixelate: Optional (320x240 render texture)
- Color Grading: Slight saturation boost
- Vignette: Subtle, 0.2 intensity
```

### 6.3 Audio Implementation

#### Sound Categories
1. **Engine**: Looping, pitch by speed
2. **Tires**: Screech on drift/turn
3. **Items**: Unique sound per item
4. **UI**: Countdown beeps, position change
5. **Music**: Single energetic loop track

---

## Phase 7: Testing Checklist

### 7.1 Functionality Tests
- [ ] All 4 karts spawn correctly
- [ ] Input responds immediately
- [ ] Collision detection works
- [ ] Lap counting accurate
- [ ] Position tracking correct
- [ ] Items spawn and function
- [ ] AI completes laps
- [ ] Win condition triggers

### 7.2 Performance Metrics
- [ ] Maintains 60 FPS with 4 racers
- [ ] No memory leaks over 10-minute session
- [ ] Load time under 5 seconds
- [ ] Stable physics at high speeds

### 7.3 Polish Verification
- [ ] Pixel art renders correctly
- [ ] No z-fighting on track
- [ ] Particles display properly
- [ ] UI scales correctly
- [ ] Audio syncs with actions

---

## Phase 8: Build & Deployment

### 8.1 Build Settings
```
Unity Build Configuration:
- Target Platform: PC/Mac/Linux
- Architecture: x86_64
- Compression: LZ4
- Resolution: 1280x720 (windowed)
- Quality: Custom pixel-perfect
```

### 8.2 Final Deliverables
1. **Executable build**
2. **README with controls**
3. **Source files (optional)**
4. **Screenshots/trailer**

---

## Quick Reference: Controls

### Default Input Mapping
```
Keyboard:
- W/↑: Accelerate
- S/↓: Brake/Reverse
- A/←: Turn Left
- D/→: Turn Right
- Space: Use Item
- Shift: Drift

Gamepad:
- RT/R2: Accelerate
- LT/L2: Brake
- Left Stick: Steering
- A/X: Use Item
- RB/R1: Drift
```

---

## Milestone Timeline

### Week 1-2: Asset Creation
- Complete kart models
- Complete character models
- Basic track layout

### Week 3-4: Unity Setup
- Import pipeline established
- Basic driving physics
- Camera follow system

### Week 5-6: Core Gameplay
- Lap system
- Position tracking
- Basic AI

### Week 7-8: Items & Polish
- Item system implementation
- Particle effects
- Audio integration

### Week 9-10: Testing & Release
- Bug fixes
- Performance optimization
- Final build

---

## Common Pitfalls & Solutions

### Issue: Pixelated textures look blurry
**Solution**: Ensure Filter Mode is set to "Point" on all textures

### Issue: Karts flip too easily
**Solution**: Lower center of mass in Rigidbody component

### Issue: AI gets stuck
**Solution**: Add recovery timer that respawns after 3 seconds

### Issue: Drift feels unresponsive
**Solution**: Increase angular drag during drift state

### Issue: Items don't sync with track
**Solution**: Parent item boxes to track segments

---

## Resources & References

### Useful Unity Packages
- Cinemachine (camera system)
- Input System (new input handling)
- ProBuilder (track prototyping)

### Shader References
- Unlit/Texture (pixel perfect)
- Custom toon shaders for style

### Community Assets
- OpenGameArt (pixel textures)
- Freesound (retro SFX)

---

## Reference Images Preserved

### Character References (Unicorn NFTs)
- Golden Dream: `C:\Users\maiso\OneDrive\Pictures\Screenshots\Screenshot 2025-08-31 204005.png`
- Horn Rider: `C:\Users\maiso\OneDrive\Pictures\Screenshots\Screenshot 2025-08-31 204016.png`
- Crown Bearer: `C:\Users\maiso\OneDrive\Pictures\Screenshots\Screenshot 2025-08-31 204026.png`
- Rainbow Blaze: `C:\Users\maiso\OneDrive\Pictures\Screenshots\Screenshot 2025-08-31 204039.png`

### Track & Environment References
- Mario Kart 64 Track Style: `C:\Users\maiso\OneDrive\Pictures\Screenshots\Screenshot 2025-08-31 210432.png`
- Pixel Art Background Scenery: `C:\Users\maiso\OneDrive\Pictures\Screenshots\Screenshot 2025-08-31 143606.png`

### UI Reference
- Character Selection Screen: `C:\Users\maiso\OneDrive\Pictures\Screenshots\Screenshot 2025-08-31 210623.png`

---

*This RCP is a living document. Update sections as development progresses and new challenges arise.*