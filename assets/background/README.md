# Background Assets

## Main Background Image
- **File**: pixel-landscape.png
- **Source**: Screenshot 2025-08-31 143606.png
- **Location**: C:\Users\maiso\OneDrive\Pictures\Screenshots\
- **Description**: Vibrant pixel art landscape with purple sky, green hills, and mountains

## Setup Instructions

1. Copy the screenshot to this directory:
```bash
copy "C:\Users\maiso\OneDrive\Pictures\Screenshots\Screenshot 2025-08-31 143606.png" "pixel-landscape.png"
```

2. The image is used in:
- `/components/BackgroundWrapper.tsx` - React component
- `/styles/background.css` - CSS styling

## Image Specifications
- **Style**: Pixel art
- **Dominant Colors**: Purple sky (#D490E8), Green hills (#7ED321), Pink clouds (#FFB3E6)
- **Rendering**: Use `image-rendering: pixelated` to preserve pixel art style

## Usage Example
```jsx
import { BackgroundWrapper } from './components/BackgroundWrapper';

<BackgroundWrapper enableParallax timeOfDay="day">
  {/* Your content */}
</BackgroundWrapper>
```