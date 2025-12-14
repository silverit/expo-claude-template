# Component Reference

> Quick reference for all reusable components in the template

---

## Table of Contents

1. [Form Components](#form-components)
2. [Layout Components](#layout-components)
3. [UI Components](#ui-components)
4. [Navigation Components](#navigation-components)
5. [Utility Components](#utility-components)
6. [Auth Components](#auth-components)
7. [Card Examples](#card-examples)

---

## Form Components

All form components integrate with `FormProvider` via `useController`.

### Input

Text input with validation and error display.

```typescript
import { Input } from "components/common/Form";

<Input
  name="email"                    // Form field name (required)
  label="Email Address"           // Label text
  placeholder="Enter your email"
  type="email"                    // "text" | "email" | "password" | "number"
  required={true}                 // Show required indicator
  onSubmit={() => {}}            // Called on submit (Enter key)
/>
```

**Props:**
- `name` (string, required) - Form field name
- `label` (string) - Label text
- `placeholder` (string) - Placeholder text
- `type` ("text" | "email" | "password" | "number") - Input type
- `required` (boolean) - Show required asterisk
- `hiddenErrorMsg` (boolean) - Hide error message
- `onSubmit` (function) - Submit handler

### InputAutoSubmit

Auto-submits form after a delay when value changes.

```typescript
import { InputAutoSubmit } from "components/common/Form";

<InputAutoSubmit
  name="search"
  placeholder="Search..."
  delay={500}                     // Debounce delay in ms
/>
```

**Props:**
- Same as `Input`
- `delay` (number) - Debounce delay (default: 500ms)

### Select

Dropdown select with bottom sheet picker.

```typescript
import { Select } from "components/common/Form";

<Select
  name="role"
  label="User Role"
  options={[
    { label: "Admin", value: "admin" },
    { label: "User", value: "user" },
  ]}
  placeholder="Select role"
/>
```

**Props:**
- `name` (string, required) - Form field name
- `label` (string) - Label text
- `options` (Array<{ label: string, value: any }>, required) - Options array
- `placeholder` (string) - Placeholder text
- `required` (boolean) - Show required indicator

### SelectSearch

Searchable select dropdown.

```typescript
import { SelectSearch } from "components/common/Form";

<SelectSearch
  name="country"
  label="Country"
  options={countries}
  searchKey="name"                // Key to search in options
  placeholder="Search country"
/>
```

**Props:**
- Same as `Select`
- `searchKey` (string) - Object key to search (default: "label")

### DatePicker

Date picker with calendar modal.

```typescript
import { DatePicker } from "components/common/Form";

<DatePicker
  name="birthdate"
  label="Date of Birth"
  mode="date"                     // "date" | "time" | "datetime"
  format="DD/MM/YYYY"            // Display format
/>
```

**Props:**
- `name` (string, required) - Form field name
- `label` (string) - Label text
- `mode` ("date" | "time" | "datetime") - Picker mode
- `format` (string) - Date display format
- `minimumDate` (Date) - Minimum selectable date
- `maximumDate` (Date) - Maximum selectable date

### Radio

Radio button group.

```typescript
import { Radio } from "components/common/Form";

<Radio
  name="gender"
  options={[
    { label: "Male", value: "male" },
    { label: "Female", value: "female" },
  ]}
  direction="horizontal"          // "horizontal" | "vertical"
/>
```

**Props:**
- `name` (string, required) - Form field name
- `options` (Array<{ label: string, value: any }>, required) - Options
- `direction` ("horizontal" | "vertical") - Layout direction

### CheckBox

Checkbox input (standalone, not in Form).

```typescript
import { CheckBox } from "components/common/CheckBox";

const [checked, $checked] = useState(false);

<CheckBox
  value={checked}
  onValueChange={$checked}
  label="Accept terms and conditions"
/>
```

**Props:**
- `value` (boolean, required) - Checked state
- `onValueChange` (function, required) - Change handler
- `label` (string) - Label text
- `disabled` (boolean) - Disabled state

---

## Layout Components

### ScrollView

Enhanced ScrollView with keyboard awareness.

```typescript
import { ScrollView } from "components/common/ScrollView";

<ScrollView
  refreshControl={<RefreshControl />}
  contentContainerStyle={gs.paddings.md}
>
  {/* Content */}
</ScrollView>
```

### KeyboardAvoidingView

Wrapper that adjusts for keyboard.

```typescript
import { KeyboardAvoidingView } from "components/common/KeyboardAvoidingView";

<KeyboardAvoidingView>
  <Input name="email" />
  <Input name="password" />
  <Button>Submit</Button>
</KeyboardAvoidingView>
```

### KeyboardAwareScrollView

ScrollView with keyboard avoidance.

```typescript
import { KeyboardAwareScrollView } from "components/common/KeyboardAwareScrollView";

<KeyboardAwareScrollView>
  <View style={gs.paddings.md}>
    {/* Form content */}
  </View>
</KeyboardAwareScrollView>
```

### View

Enhanced View component with gstyles support.

```typescript
import { View } from "components/common/View";

<View style={[gs.col, gs.gaps.md]}>
  {/* Content */}
</View>
```

---

## UI Components

### Button

Customizable button with variants.

```typescript
import { Button } from "components/common/Button";

<Button
  onPress={handlePress}
  variant="primary"               // "primary" | "secondary" | "outline" | "danger"
  size="medium"                   // "small" | "medium" | "large"
  disabled={false}
  loading={isLoading}
>
  Submit
</Button>
```

**Props:**
- `onPress` (function, required) - Press handler
- `variant` (string) - Button style variant
- `size` (string) - Button size
- `disabled` (boolean) - Disabled state
- `loading` (boolean) - Show loading indicator
- `children` (ReactNode) - Button content

### Badge

Status badge component.

```typescript
import { Badge } from "components/common/Badge";

<Badge
  label="New"
  variant="success"               // "success" | "error" | "warning" | "info"
  size="small"                    // "small" | "medium" | "large"
/>
```

### Avatar

User avatar with fallback.

```typescript
import { Avatar } from "components/common/Avatar";

<Avatar
  source={{ uri: user.avatar }}
  size={48}
  name={user.name}                // For fallback initials
  rounded={true}
/>
```

**Props:**
- `source` (ImageSourcePropType) - Image source
- `size` (number) - Avatar size in pixels
- `name` (string) - Name for fallback initials
- `rounded` (boolean) - Circular avatar

### Icon

Icon component (uses @expo/vector-icons).

```typescript
import { Icon } from "components/common/Icon";

<Icon
  name="check-circle"
  size={24}
  color={colors.primary}
/>
```

### Image

Enhanced image with loading state.

```typescript
import { Image } from "components/common/Image";

<Image
  source={{ uri: imageUrl }}
  style={{ width: 200, height: 200 }}
  resizeMode="cover"
/>
```

### Text

Enhanced text component with gstyles.

```typescript
import { Text } from "components/common/Text";

<Text style={[gs.texts.lg_b, gs.colors.primary]}>
  Hello World
</Text>
```

---

## Navigation Components

### Header

Screen header with back button and title.

```typescript
import { Header } from "components/common/Header";

<Header
  title="Profile"
  showBack={true}
  onBack={() => router.back()}
  rightComponent={<Icon name="settings" />}
/>
```

**Props:**
- `title` (string) - Header title
- `showBack` (boolean) - Show back button
- `onBack` (function) - Back button handler
- `leftComponent` (ReactNode) - Custom left component
- `rightComponent` (ReactNode) - Custom right component

### Menus

Bottom tab bar menu.

```typescript
import { Menus } from "components/common/Menus";

<Menus
  items={[
    { icon: "home", label: "Home", route: "/" },
    { icon: "user", label: "Profile", route: "/profile" },
  ]}
  activeRoute={currentRoute}
/>
```

---

## Utility Components

### Show

Declarative conditional rendering.

```typescript
import Show from "components/common/Show";

<Show>
  <Show.When isTrue={isLoading}>
    <ActivityIndicator />
  </Show.When>

  <Show.When isTrue={hasError}>
    <ErrorMessage />
  </Show.When>

  <Show.Else>
    <Content />
  </Show.Else>
</Show>
```

### Modal

Custom modal component.

```typescript
import { Modal } from "components/common/Modal";

<Modal
  visible={showModal}
  onClose={() => $showModal(false)}
  title="Confirm Action"
>
  <Text>Are you sure?</Text>
  <Button onPress={handleConfirm}>Confirm</Button>
</Modal>
```

**Props:**
- `visible` (boolean, required) - Modal visibility
- `onClose` (function, required) - Close handler
- `title` (string) - Modal title
- `children` (ReactNode) - Modal content

### Toast

Toast notification (singleton).

```typescript
import { showToast } from "components/common/Toast";

showToast({
  type: "success",                // "success" | "error" | "info"
  text1: "Success!",
  text2: "Operation completed",
  position: "top",                // "top" | "bottom"
  visibilityTime: 3000,
});
```

### NotificationPopup

Push notification popup.

```typescript
import { NotificationPopup } from "components/common/NotificationPopup";

<NotificationPopup
  visible={showNotif}
  title="New Message"
  message="You have a new message"
  onPress={handleNotificationPress}
  onDismiss={() => $showNotif(false)}
/>
```

### Dropdown

Dropdown menu.

```typescript
import { Dropdown } from "components/common/Dropdown";

<Dropdown
  trigger={<Button>Options</Button>}
  options={[
    { label: "Edit", onPress: handleEdit },
    { label: "Delete", onPress: handleDelete },
  ]}
/>
```

### Pagination

Pagination controls.

```typescript
import { Pagination } from "components/common/Pagination";

<Pagination
  currentPage={page}
  totalPages={totalPages}
  onPageChange={handlePageChange}
/>
```

### List

Optimized list component.

```typescript
import { List } from "components/common/List";

<List
  data={items}
  renderItem={({ item }) => <ItemCard item={item} />}
  keyExtractor={(item) => item.id}
  onEndReached={loadMore}
/>
```

---

## Auth Components

### ButtonGoogleLogin

Google Sign-In button (uses Google SDK).

```typescript
import { ButtonGoogleLogin } from "components/common/ButtonGoogleLogin";

<ButtonGoogleLogin
  onSuccess={(user) => console.log("Logged in:", user)}
  onError={(error) => console.error(error)}
/>
```

### ButtonAppleLogin

Apple Sign-In button.

```typescript
import { ButtonAppleLogin } from "components/common/ButtonAppleLogin";

<ButtonAppleLogin
  onSuccess={(user) => console.log("Logged in:", user)}
  onError={(error) => console.error(error)}
/>
```

### ButtonGoogleAuthSession

Google Auth with Expo AuthSession.

```typescript
import { ButtonGoogleAuthSession } from "components/common/ButtonGoogleAuthSession";

<ButtonGoogleAuthSession
  onSuccess={(response) => console.log(response)}
  onError={(error) => console.error(error)}
/>
```

---

## Card Examples

Example card components (customize for your domain).

### Generic Card Pattern

```typescript
// components/common/Card/User.tsx
export const UserCard = ({ user }: { user: User }) => {
  return (
    <View style={[gs.row, gs.gaps.md, gs.paddings.md, gs.bgColors.white, gs.rounds.lg]}>
      <Avatar source={{ uri: user.avatar }} size={48} />
      <View style={gs.flex1}>
        <Text style={gs.texts.base_b}>{user.name}</Text>
        <Text style={gs.texts.sm}>{user.email}</Text>
      </View>
      <Badge label={user.role} variant="info" />
    </View>
  );
};
```

**Existing Examples (from original project):**
- `Card/Order.tsx` - Order card example
- `Card/Customer.tsx` - Customer card example
- `Card/Ledger.tsx` - Ledger card example

**Usage Pattern:**
```typescript
import { OrderCard } from "components/common/Card/Order";

<OrderCard
  order={order}
  onPress={() => router.push(`/orders/${order.id}`)}
/>
```

---

## Other Components

### SearchInput

Search input with debounce.

```typescript
import { SearchInput } from "components/common/SearchInput";

<SearchInput
  value={searchTerm}
  onChangeText={handleSearch}
  placeholder="Search..."
  delay={500}
/>
```

### DoubleTouch

Prevent double-tap with TouchableOpacity wrapper.

```typescript
import { DoubleTouch } from "components/common/DoubleTouch";

<DoubleTouch onPress={handlePress}>
  <View style={styles.button}>
    <Text>Click Me</Text>
  </View>
</DoubleTouch>
```

### AppRedirect

Redirect to app URL schemes.

```typescript
import { AppRedirect } from "components/common/AppRedirect";

<AppRedirect url="myapp://screen/detail" />
```

---

## Component Patterns

### Creating New Components

**Example: ProductCard**

```typescript
// components/product/ProductCard.tsx
import { View, Text } from "components/common";
import { Image } from "components/common/Image";
import { Badge } from "components/common/Badge";
import gs from "gstyles";

interface ProductCardProps {
  product: Product;
  onPress?: () => void;
}

export const ProductCard = ({ product, onPress }: ProductCardProps) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={[gs.col, gs.gaps.sm, gs.bgColors.white, gs.rounds.lg, gs.paddings.md]}>
        <Image
          source={{ uri: product.image }}
          style={{ width: "100%", height: 200, borderRadius: 8 }}
        />
        <View style={[gs.row.between, gs.items.center]}>
          <Text style={gs.texts.lg_b}>{product.name}</Text>
          <Badge label={product.stock > 0 ? "In Stock" : "Out of Stock"} />
        </View>
        <Text style={gs.texts.base}>${product.price}</Text>
      </View>
    </TouchableOpacity>
  );
};
```

### Component Composition

```typescript
// Compose multiple components
<KeyboardAwareScrollView>
  <Header title="Edit Profile" showBack={true} />

  <View style={gs.paddings.md}>
    <Show>
      <Show.When isTrue={loading}>
        <ActivityIndicator />
      </Show.When>

      <Show.Else>
        <Input name="name" label="Name" />
        <Input name="email" label="Email" type="email" />
        <DatePicker name="birthdate" label="Birthday" />

        <Button onPress={handleSubmit} loading={submitting}>
          Save Changes
        </Button>
      </Show.Else>
    </Show>
  </View>
</KeyboardAwareScrollView>
```

---

## Summary

**Most Used Components:**
- Form: `Input`, `Select`, `DatePicker`
- Layout: `ScrollView`, `KeyboardAwareScrollView`, `View`
- UI: `Button`, `Badge`, `Avatar`, `Icon`, `Text`
- Utility: `Show`, `Modal`, `Toast`
- Navigation: `Header`, `Menus`

**Best Practices:**
- ✅ Use form components with `FormProvider`
- ✅ Apply gstyles for consistent styling
- ✅ Use `Show` for conditional rendering
- ✅ Leverage `KeyboardAwareScrollView` for forms
- ✅ Use `Toast` for user feedback
- ✅ Create domain-specific components in separate folders

---

**Note:** All components support standard React Native props unless otherwise specified. Refer to component source files for complete prop definitions.
