# SVG Icons

Place your custom SVG icon files in this directory.

## Usage

The gstyles system includes an Icon component that automatically transforms SVG files into React Native components.

### Adding Icons

1. Add your `.svg` files to this directory
2. Import and use them via the Icons component:

```typescript
import { Icons } from "gstyles";

<Icons name="your-icon-name" width={24} height={24} color="#000" />
```

### Icon Naming

- Use kebab-case for file names: `arrow-right.svg`, `user-profile.svg`
- The icon name will be the filename without extension

### SVG Requirements

- Remove width/height attributes from SVG root element
- Use `currentColor` for fill/stroke to allow color customization
- Optimize SVGs before adding (use SVGO or similar tools)

### Example SVG

```svg
<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor" />
</svg>
```

## Alternative: Use Icon Libraries

Instead of custom SVGs, you can use popular icon libraries:

- **lucide-react-native** - Already included in template
- **react-native-vector-icons** - Popular icon sets
- **@expo/vector-icons** - Expo's icon library

Example with Lucide:
```typescript
import { Home, Settings, User } from "lucide-react-native";

<Home size={24} color="#000" />
```
