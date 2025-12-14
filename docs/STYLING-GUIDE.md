# Styling Guide - gstyles Design System

> Complete reference for the gstyles utility-first styling system

---

## Table of Contents

1. [Introduction](#introduction)
2. [Getting Started](#getting-started)
3. [Layout Utilities](#layout-utilities)
4. [Typography](#typography)
5. [Colors](#colors)
6. [Spacing](#spacing)
7. [Borders & Radius](#borders--radius)
8. [Shadows](#shadows)
9. [Sizing](#sizing)
10. [Advanced Patterns](#advanced-patterns)
11. [Customization](#customization)
12. [Best Practices](#best-practices)

---

## Introduction

### What is gstyles?

gstyles is a **utility-first** styling system for React Native, providing 350+ pre-compiled style utilities. Instead of writing custom StyleSheet.create declarations, you compose pre-built utilities to create your designs.

### Why gstyles?

**Traditional Approach:**
```typescript
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007AFF',
  }
});

<View style={styles.container}>
  <Text style={styles.title}>Hello</Text>
</View>
```

**gstyles Approach:**
```typescript
import gs from "gstyles";

<View style={[gs.row.center, gs.gaps.md, gs.paddings.md, gs.bgColors.white, gs.rounds.md]}>
  <Text style={[gs.texts.lg_b, gs.colors.primary]}>Hello</Text>
</View>
```

**Benefits:**
- ✅ No StyleSheet.create boilerplate
- ✅ Consistent design tokens across app
- ✅ Faster development
- ✅ Smaller bundle size (shared styles)
- ✅ Responsive by default
- ✅ Easy to maintain and refactor

---

## Getting Started

### Import

```typescript
import gs from "gstyles";
```

### Basic Usage

Compose utilities using array syntax:

```typescript
<View style={[
  gs.row.center,      // Flexbox row, centered
  gs.gaps.md,         // 16px gap between children
  gs.bgColors.white,  // White background
]}>
  <Text style={[gs.texts.base, gs.colors.primary]}>
    Text
  </Text>
</View>
```

### Style Composition Priority

Later styles override earlier ones:

```typescript
<View style={[
  gs.bgColors.white,      // Default background
  gs.bgColors.primary,    // This wins (overrides white)
]}>
```

### Combining with Custom Styles

You can mix gstyles with custom styles:

```typescript
<View style={[
  gs.col.center,
  gs.paddings.md,
  { height: 200 },  // Custom style
]}>
```

---

## Layout Utilities

### Flexbox Rows

```typescript
gs.row              // flexDirection: 'row'
gs.row.start        // row + justifyContent: 'flex-start'
gs.row.center       // row + justifyContent: 'center' + alignItems: 'center'
gs.row.end          // row + justifyContent: 'flex-end'
gs.row.between      // row + justifyContent: 'space-between'
gs.row.around       // row + justifyContent: 'space-around'
gs.row.evenly       // row + justifyContent: 'space-evenly'
```

**Example:**
```typescript
// Navigation bar
<View style={[gs.row.between, gs.paddings.md, gs.bgColors.white]}>
  <TouchableOpacity>
    <Icon name="menu" />
  </TouchableOpacity>
  <Text style={gs.texts.lg_b}>Title</Text>
  <TouchableOpacity>
    <Icon name="search" />
  </TouchableOpacity>
</View>

// Centered button row
<View style={[gs.row.center, gs.gaps.sm]}>
  <Button>Cancel</Button>
  <Button>Confirm</Button>
</View>
```

### Flexbox Columns

```typescript
gs.col.start        // column + alignItems: 'flex-start'
gs.col.center       // column + justifyContent: 'center' + alignItems: 'center'
gs.col.end          // column + alignItems: 'flex-end'
gs.col.between      // column + justifyContent: 'space-between'
gs.col.around       // column + justifyContent: 'space-around'
gs.col.evenly       // column + justifyContent: 'space-evenly'
```

**Example:**
```typescript
// Card layout
<View style={[gs.col.start, gs.gaps.md, gs.paddings.lg, gs.bgColors.white, gs.rounds.lg]}>
  <Text style={gs.texts.xl_b}>Card Title</Text>
  <Text style={gs.texts.base}>Card description goes here</Text>
  <View style={[gs.row.end, gs.gaps.sm]}>
    <Button variant="secondary">Cancel</Button>
    <Button>Confirm</Button>
  </View>
</View>

// Centered screen content
<View style={[gs.col.center, { flex: 1 }]}>
  <Image source={logo} />
  <Text style={gs.texts.xl_b}>Welcome</Text>
</View>
```

### Flex Properties

```typescript
gs.flex1            // flex: 1 (fill available space)
gs.flexGrow1        // flexGrow: 1
gs.flexShrink1      // flexShrink: 1
gs.flexWrap         // flexWrap: 'wrap'
gs.flexNowrap       // flexWrap: 'nowrap'
```

**Example:**
```typescript
// Sidebar + content layout
<View style={[gs.row, { height: '100%' }]}>
  <View style={[{ width: 250 }, gs.bgColors.gray01]}>
    {/* Sidebar - fixed width */}
  </View>
  <View style={gs.flex1}>
    {/* Content - fills remaining space */}
  </View>
</View>
```

---

## Typography

### Text Sizes

All text utilities include the font family.

```typescript
// Format: gs.texts.[size]_[weight]
// Sizes: xs, sm, base, lg, xl, 2xl, 3xl, 4xl
// Weights: r (regular), m (medium), sb (semibold), b (bold)

gs.texts.xs         // 12px, regular
gs.texts.xs_b       // 12px, bold
gs.texts.sm         // 14px, regular
gs.texts.sm_m       // 14px, medium
gs.texts.base       // 16px, regular (default)
gs.texts.base_b     // 16px, bold
gs.texts.lg         // 18px, regular
gs.texts.lg_sb      // 18px, semibold
gs.texts.xl         // 20px, regular
gs.texts.xl_b       // 20px, bold
gs.texts.2xl        // 24px, regular
gs.texts.2xl_b      // 24px, bold
gs.texts.3xl        // 30px, regular
gs.texts.3xl_b      // 30px, bold
gs.texts.4xl        // 36px, regular
gs.texts.4xl_b      // 36px, bold
```

**Example:**
```typescript
// Typography hierarchy
<View style={gs.col}>
  <Text style={[gs.texts.3xl_b, gs.colors.black]}>
    Main Heading
  </Text>
  <Text style={[gs.texts.xl_sb, gs.colors.gray07]}>
    Subheading
  </Text>
  <Text style={[gs.texts.base, gs.colors.gray06]}>
    Body text with regular weight
  </Text>
  <Text style={[gs.texts.sm, gs.colors.gray05]}>
    Small caption text
  </Text>
</View>
```

### Font Weights

Use standalone font weight utilities:

```typescript
gs.fonts.regular    // fontWeight: '400'
gs.fonts.medium     // fontWeight: '500'
gs.fonts.semibold   // fontWeight: '600'
gs.fonts.bold       // fontWeight: '700'
```

**Example:**
```typescript
<Text style={[gs.texts.base, gs.fonts.bold]}>
  Bold text at base size
</Text>
```

### Text Alignment

```typescript
gs.textLeft         // textAlign: 'left'
gs.textCenter       // textAlign: 'center'
gs.textRight        // textAlign: 'right'
```

---

## Colors

### Text Colors

```typescript
// Brand colors
gs.colors.primary       // Primary brand color
gs.colors.secondary     // Secondary brand color

// Grayscale
gs.colors.black         // #000000
gs.colors.white         // #ffffff
gs.colors.gray01        // Lightest gray
gs.colors.gray02
gs.colors.gray03
gs.colors.gray04
gs.colors.gray05
gs.colors.gray06
gs.colors.gray07        // Darkest gray

// Status colors
gs.colors.done          // Success/green
gs.colors.error         // Error/red
gs.colors.processing    // Warning/orange
gs.colors.cancel        // Cancelled/gray
```

**Example:**
```typescript
// Status messages
<Text style={[gs.texts.base, gs.colors.done]}>
  Success message
</Text>
<Text style={[gs.texts.base, gs.colors.error]}>
  Error message
</Text>
<Text style={[gs.texts.base, gs.colors.processing]}>
  Warning message
</Text>
```

### Background Colors

Same color palette as text colors, prefixed with `bg`:

```typescript
gs.bgColors.primary
gs.bgColors.secondary
gs.bgColors.white
gs.bgColors.black
gs.bgColors.gray01      // through gray07
gs.bgColors.done
gs.bgColors.error
gs.bgColors.processing
gs.bgColors.cancel
```

**Example:**
```typescript
// Status badges
<View style={[gs.bgColors.done, gs.paddings.sm, gs.rounds.md]}>
  <Text style={[gs.texts.sm_b, gs.colors.white]}>Active</Text>
</View>

<View style={[gs.bgColors.error, gs.paddings.sm, gs.rounds.md]}>
  <Text style={[gs.texts.sm_b, gs.colors.white]}>Inactive</Text>
</View>
```

### Border Colors

```typescript
gs.borderColors.primary
gs.borderColors.secondary
gs.borderColors.white
gs.borderColors.black
gs.borderColors.gray01   // through gray07
gs.borderColors.done
gs.borderColors.error
```

**Example:**
```typescript
<View style={[
  gs.borders.thin,
  gs.borderColors.gray03,
  gs.rounds.md,
  gs.paddings.md
]}>
  <Text>Bordered container</Text>
</View>
```

---

## Spacing

### Padding

```typescript
// All sides
gs.paddings.xs          // 4px
gs.paddings.sm          // 8px
gs.paddings.md          // 16px (default)
gs.paddings.lg          // 24px
gs.paddings.xl          // 32px
gs.paddings.2xl         // 48px

// Directional padding
gs.paddingX.md          // paddingHorizontal: 16
gs.paddingY.md          // paddingVertical: 16
gs.paddingTop.md        // paddingTop: 16
gs.paddingBottom.md     // paddingBottom: 16
gs.paddingLeft.md       // paddingLeft: 16
gs.paddingRight.md      // paddingRight: 16
```

**Example:**
```typescript
// Card with consistent padding
<View style={[gs.paddings.lg, gs.bgColors.white, gs.rounds.lg]}>
  <Text>Card content</Text>
</View>

// Different padding per side
<View style={[
  gs.paddingX.lg,        // 24px horizontal
  gs.paddingY.md,        // 16px vertical
]}>
  <Text>Content</Text>
</View>
```

### Margin

Same sizes and directions as padding:

```typescript
// All sides
gs.margins.xs
gs.margins.sm
gs.margins.md
gs.margins.lg
gs.margins.xl
gs.margins.2xl

// Directional margins
gs.marginX.md
gs.marginY.md
gs.marginTop.md
gs.marginBottom.md
gs.marginLeft.md
gs.marginRight.md
```

**Example:**
```typescript
// Spaced list items
{map(items, (item) => (
  <View key={item.id} style={gs.marginBottom.md}>
    <ItemCard item={item} />
  </View>
))}
```

### Gap (Flexbox)

Gap between flex children (requires flexbox parent):

```typescript
gs.gaps.xs              // 4px
gs.gaps.sm              // 8px
gs.gaps.md              // 16px
gs.gaps.lg              // 24px
gs.gaps.xl              // 32px
gs.gaps.2xl             // 48px
```

**Example:**
```typescript
// Button group with spacing
<View style={[gs.row, gs.gaps.sm]}>
  <Button>Cancel</Button>
  <Button>Save</Button>
  <Button>Submit</Button>
</View>

// Icon + text
<View style={[gs.row.center, gs.gaps.xs]}>
  <Icon name="check" size={16} />
  <Text style={gs.texts.sm}>Completed</Text>
</View>
```

---

## Borders & Radius

### Border Widths

```typescript
gs.borders.hairline     // borderWidth: StyleSheet.hairlineWidth (1px)
gs.borders.thin         // borderWidth: 1
gs.borders.medium       // borderWidth: 2
gs.borders.thick        // borderWidth: 4
```

**Example:**
```typescript
// Input field
<TextInput
  style={[
    gs.borders.thin,
    gs.borderColors.gray03,
    gs.rounds.md,
    gs.paddings.md,
  ]}
  placeholder="Enter text"
/>

// Divider
<View style={[gs.borders.hairline, gs.borderColors.gray02]} />
```

### Border Radius

```typescript
gs.rounds.none          // borderRadius: 0
gs.rounds.sm            // borderRadius: 4
gs.rounds.md            // borderRadius: 8
gs.rounds.lg            // borderRadius: 12
gs.rounds.xl            // borderRadius: 16
gs.rounds.2xl           // borderRadius: 24
gs.rounds.rounded       // borderRadius: 999 (pill shape)
gs.rounds.full          // borderRadius: 9999 (circle)
```

**Example:**
```typescript
// Card
<View style={[gs.rounds.lg, gs.bgColors.white, gs.paddings.lg]}>
  <Text>Rounded card</Text>
</View>

// Avatar
<Image
  source={{ uri: user.avatar }}
  style={[{ width: 48, height: 48 }, gs.rounds.full]}
/>

// Pill button
<TouchableOpacity style={[
  gs.bgColors.primary,
  gs.paddingX.lg,
  gs.paddingY.sm,
  gs.rounds.rounded,
]}>
  <Text style={[gs.texts.base_b, gs.colors.white]}>Click me</Text>
</TouchableOpacity>
```

---

## Shadows

Pre-configured shadow elevations (iOS-style):

```typescript
gs.shadows.xs           // Subtle shadow
gs.shadows.sm           // Small shadow
gs.shadows.md           // Medium shadow
gs.shadows.lg           // Large shadow
gs.shadows.xl           // Extra large shadow
```

**Example:**
```typescript
// Floating card
<View style={[
  gs.bgColors.white,
  gs.paddings.lg,
  gs.rounds.lg,
  gs.shadows.md,        // Card elevation
]}>
  <Text>Floating card with shadow</Text>
</View>

// Floating action button
<TouchableOpacity style={[
  { width: 56, height: 56 },
  gs.col.center,
  gs.bgColors.primary,
  gs.rounds.full,
  gs.shadows.lg,
]}>
  <Icon name="plus" color="white" size={24} />
</TouchableOpacity>
```

---

## Sizing

### Width

```typescript
gs.sizes.fullWidth      // width: '100%'
gs.sizes.halfWidth      // width: '50%'
gs.sizes.screen         // width: Dimensions.get('window').width
```

### Height

```typescript
gs.sizes.fullHeight     // height: '100%'
gs.sizes.screenHeight   // height: Dimensions.get('window').height
```

**Example:**
```typescript
// Full-width button
<TouchableOpacity style={[
  gs.sizes.fullWidth,
  gs.bgColors.primary,
  gs.paddings.md,
  gs.rounds.md,
]}>
  <Text style={[gs.textCenter, gs.colors.white]}>Submit</Text>
</TouchableOpacity>

// Full-screen modal
<View style={[
  gs.sizes.fullWidth,
  gs.sizes.fullHeight,
  gs.bgColors.white,
]}>
  <Text>Modal content</Text>
</View>
```

---

## Advanced Patterns

### Conditional Styling with match()

Use the `match()` utility for declarative conditional styles:

```typescript
import { match } from "utils/renderPropsComposer";

<View style={[
  gs.bgColors.white,
  match({
    isTrue: isActive,
    value: gs.bgColors.primary
  }),
  match({
    isTrue: isDisabled,
    value: { opacity: 0.5 }
  }),
]}>
```

**Multiple conditions:**
```typescript
<TouchableOpacity style={[
  gs.bgColors.primary,
  gs.paddings.md,
  gs.rounds.md,
  match({ isTrue: disabled, value: gs.bgColors.gray05 }),
  match({ isTrue: loading, value: { opacity: 0.7 } }),
  match({ isTrue: variant === 'secondary', value: gs.bgColors.secondary }),
]}>
  <Text style={[
    gs.texts.base_b,
    gs.colors.white,
    match({ isTrue: disabled, value: gs.colors.gray06 }),
  ]}>
    {label}
  </Text>
</TouchableOpacity>
```

### Component Props Override

Allow parent components to override styles:

```typescript
interface CardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

const Card = ({ children, style }: CardProps) => {
  return (
    <View style={[
      gs.bgColors.white,
      gs.paddings.lg,
      gs.rounds.lg,
      gs.shadows.md,
      style,              // Props override comes last
    ]}>
      {children}
    </View>
  );
};

// Usage - override background color
<Card style={gs.bgColors.gray01}>
  <Text>Custom styled card</Text>
</Card>
```

### Responsive Design

Use dimensions to create responsive layouts:

```typescript
import { Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const isSmallScreen = width < 375;

<View style={[
  gs.paddings.md,
  match({ isTrue: isSmallScreen, value: gs.paddings.sm }),
]}>
  <Text style={[
    gs.texts.lg_b,
    match({ isTrue: isSmallScreen, value: gs.texts.base_b }),
  ]}>
    Responsive text
  </Text>
</View>
```

### Reusable Style Compositions

Create reusable style combinations:

```typescript
// utils/commonStyles.ts
import gs from "gstyles";

export const cardStyle = [
  gs.bgColors.white,
  gs.paddings.lg,
  gs.rounds.lg,
  gs.shadows.md,
];

export const inputStyle = [
  gs.borders.thin,
  gs.borderColors.gray03,
  gs.rounds.md,
  gs.paddings.md,
];

export const primaryButton = [
  gs.bgColors.primary,
  gs.paddings.md,
  gs.rounds.md,
  gs.col.center,
];

// Usage
import { cardStyle, inputStyle } from 'utils/commonStyles';

<View style={cardStyle}>
  <TextInput style={inputStyle} />
</View>
```

---

## Customization

### Modifying Design Tokens

Edit `gstyles/styleguide/colors.ts` to customize colors:

```typescript
export const colors = {
  // Update these to match your brand
  primary: "#007AFF",      // Change to your primary color
  secondary: "#5856D6",    // Change to your secondary color

  // Status colors
  done: "#34C759",         // Customize success color
  error: "#FF3B30",        // Customize error color
  // ...
};
```

### Adding Custom Utilities

Create new utilities in `gstyles/`:

```typescript
// gstyles/custom.ts
import { StyleSheet } from 'react-native';

export const customStyles = StyleSheet.create({
  cardElevated: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
  },

  gradientOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
});

// Export from gstyles/index.ts
export { customStyles } from './custom';
```

---

## Best Practices

### ✅ DO

1. **Use gstyles for all styling**
   ```typescript
   // ✅ GOOD
   <View style={[gs.row.center, gs.paddings.md]}>
   ```

2. **Compose styles using arrays**
   ```typescript
   // ✅ GOOD
   <View style={[gs.col, gs.gaps.md, containerStyle]}>
   ```

3. **Use design tokens consistently**
   ```typescript
   // ✅ GOOD - Using standardized spacing
   <View style={gs.paddings.md}>

   // ❌ BAD - Custom spacing
   <View style={{ padding: 15 }}>
   ```

4. **Use match() for conditional styles**
   ```typescript
   // ✅ GOOD
   style={[gs.bgColors.white, match({ isTrue: active, value: gs.bgColors.primary })]}

   // ❌ BAD
   style={active ? gs.bgColors.primary : gs.bgColors.white}
   ```

5. **Allow style prop overrides**
   ```typescript
   // ✅ GOOD
   const MyComponent = ({ style }) => (
     <View style={[gs.col, gs.paddings.md, style]}>
   );
   ```

### ❌ DON'T

1. **Don't use StyleSheet.create**
   ```typescript
   // ❌ BAD
   const styles = StyleSheet.create({ container: { padding: 16 } });

   // ✅ GOOD
   <View style={gs.paddings.md}>
   ```

2. **Don't hard-code colors or sizes**
   ```typescript
   // ❌ BAD
   <View style={{ backgroundColor: '#007AFF' }}>

   // ✅ GOOD
   <View style={gs.bgColors.primary}>
   ```

3. **Don't use object spread for styles**
   ```typescript
   // ❌ BAD
   <View style={{ ...gs.col.center, ...gs.paddings.md }}>

   // ✅ GOOD
   <View style={[gs.col.center, gs.paddings.md]}>
   ```

4. **Don't mix naming conventions**
   ```typescript
   // ❌ BAD - Inconsistent
   <View style={[gs.paddings.md, { marginBottom: 16 }]}>

   // ✅ GOOD - Consistent
   <View style={[gs.paddings.md, gs.marginBottom.md]}>
   ```

---

## Quick Reference

### Most Common Utilities

```typescript
// Layout
gs.row.center           // Horizontal center
gs.col.center           // Vertical center
gs.row.between          // Space between items
gs.flex1                // Fill available space

// Spacing
gs.paddings.md          // Standard padding
gs.gaps.md              // Gap between flex children
gs.marginBottom.md      // Bottom margin

// Typography
gs.texts.base           // Default text
gs.texts.lg_b           // Large bold text
gs.texts.sm             // Small text

// Colors
gs.colors.primary       // Primary text color
gs.bgColors.white       // White background
gs.colors.error         // Error text color

// Borders
gs.rounds.md            // Medium border radius
gs.borders.thin         // 1px border

// Shadows
gs.shadows.md           // Medium shadow
```

### Common Patterns

**Card:**
```typescript
<View style={[gs.bgColors.white, gs.paddings.lg, gs.rounds.lg, gs.shadows.md]}>
```

**Button:**
```typescript
<TouchableOpacity style={[gs.bgColors.primary, gs.paddings.md, gs.rounds.md]}>
```

**Input:**
```typescript
<TextInput style={[gs.borders.thin, gs.borderColors.gray03, gs.rounds.md, gs.paddings.md]}>
```

**Horizontal list:**
```typescript
<View style={[gs.row, gs.gaps.md]}>
```

**Vertical stack:**
```typescript
<View style={[gs.col, gs.gaps.md]}>
```

---

**That's it!** You now have a complete understanding of the gstyles design system. Start building beautiful, consistent UIs with minimal code.
