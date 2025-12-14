# Programming Principles

> This document describes the core principles, patterns, and best practices used in this React Native + Expo template.

---

## Table of Contents

1. [Architecture Overview](#1-architecture-overview)
2. [TypeScript & Type Safety](#2-typescript--type-safety)
3. [Component Architecture](#3-component-architecture)
4. [Styling System - gstyles](#4-styling-system---gstyles)
5. [State Management](#5-state-management)
6. [Form Handling](#6-form-handling)
7. [Conditional Rendering](#7-conditional-rendering)
8. [Utility Functions](#8-utility-functions)
9. [API Communication](#9-api-communication)
10. [Animation System](#10-animation-system)
11. [Backend Flexibility](#11-backend-flexibility)
12. [Code Organization](#12-code-organization)
13. [Performance Optimization](#13-performance-optimization)

---

## 1. Architecture Overview

### 1.1. Domain-Driven Organization

**Principle:** Organize code by domain/business logic rather than by technical layer.

**Folder structure:**
```
components/
  ├── common/          # Shared components
  ├── user/            # User domain
  ├── product/         # Product domain
  ├── payment/         # Payment domain
  └── profile/         # Profile domain

containers/            # Screen-level components
providers/             # Context providers
utils/                 # Utility functions
hooks/                 # Custom hooks
types/                 # TypeScript type definitions
```

**Benefits:**
- Easy to find and maintain code by feature
- Domains are isolated and independent
- Scales well when adding new features
- Team members can work on different domains without conflicts

---

## 2. TypeScript & Type Safety

### 2.1. Strict Typing

**Principle:** Always define types for all props, state, and function parameters.

**Example:**
```typescript
// ✅ CORRECT - Clear type definition
interface InputProps {
  name: string;
  label?: string;
  placeholder?: string;
  type?: "text" | "email" | "password" | "number";
  required?: boolean;
  onSubmit?: () => void;
}

const Input = forwardRef<TextInput, InputProps>(
  ({ name, label, type = "text", ...props }, ref) => {
    // Implementation
  }
);

// ❌ WRONG - No types
const Input = ({ name, label, ...props }) => {
  // Implementation
};
```

### 2.2. Type Definitions Organization

**Principle:** Centralize type definitions in the `types/` folder

**Example:**
```typescript
// types/User.ts
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: UserRole;
  createdAt: string;
}

export type UserRole = "admin" | "user" | "guest";

export interface UserListParams {
  page: number;
  limit: number;
  search?: string;
  role?: UserRole;
}
```

---

## 3. Component Architecture

### 3.1. Functional Components with Hooks

**Principle:** Use functional components and hooks instead of class components.

**Example:**
```typescript
// ✅ CORRECT - Functional component with hooks
const UserProfileScreen = () => {
  const [user, $user] = React.useState<User | null>(null);
  const { currentUser } = useAuthContext();
  const { handleSubmit, reset } = useFormContext();

  React.useEffect(() => {
    handler.loadUser();
  }, []);

  return (
    <View>
      {/* JSX */}
    </View>
  );
};

// ❌ WRONG - Class component (not used in this template)
class UserProfileScreen extends React.Component {
  componentDidMount() {
    this.loadUser();
  }

  render() {
    return <View />;
  }
}
```

### 3.2. Container/Presentational Pattern

**Principle:** Separate business logic (containers) from presentation (components).

**Example:**
```typescript
// containers/ProductListScreen.tsx - Contains business logic
const ProductListScreen = () => {
  const handler = {
    loadProducts: async () => { /* API call */ },
    deleteProduct: async (id: string) => { /* Business logic */ },
  };

  return <ProductTable data={data} onDelete={handler.deleteProduct} />;
};

// components/product/ProductTable.tsx - Pure presentation
const ProductTable = ({ data, onDelete }: Props) => {
  return (
    <View>
      {/* Pure presentation */}
    </View>
  );
};
```

### 3.3. ForwardRef Pattern

**Principle:** Use `forwardRef` when a component needs to expose a ref to its parent component.

**Example:**
```typescript
const Input = forwardRef<TextInput, InputProps>(
  ({ name, label, ...props }, ref) => {
    return (
      <TextInputView
        ref={ref}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";
```

### 3.4. Wrapper Component with Form Validation

**Principle:** Wrap screen components with FormProvider to centralize form state and validation.

**Example:**
```typescript
// Screen component
const UserProfileScreen = () => {
  const { handleSubmit } = useFormContext();

  const onSubmit = handleSubmit(async (data) => {
    // Handle form submission
  });

  return (
    <View>
      <Input name="name" label="Full Name" />
      <Input name="email" label="Email" type="email" />
      <Button onPress={onSubmit} />
    </View>
  );
};

// Wrapper with validation
const Wrapper = () => {
  return (
    <FormProvider
      defaultValues={{ name: "", email: "" }}
      validationSchema={yup.object().shape({
        name: yup.string().required("Name is required"),
        email: yup.string().email("Invalid email").required("Email is required"),
      })}
    >
      <UserProfileScreen />
    </FormProvider>
  );
};

export default Wrapper;
```

---

## 4. Styling System - gstyles

### 4.1. Utility-First Approach

**Principle:** Use utility classes from `gstyles` instead of StyleSheet.create or inline styles.

**Example:**
```typescript
// ✅ CORRECT - Using gstyles utilities
import gs from "gstyles";

<View style={[
  gs.row.center,
  gs.gaps.md,
  gs.paddings.md,
  gs.bgColors.white,
  gs.rounds.md,
]}>
  <Text style={[gs.texts.lg_b, gs.colors.primary]}>
    Title
  </Text>
</View>

// ❌ WRONG - Creating separate StyleSheet
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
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
```

### 4.2. Style Composition

**Principle:** Compose styles using array spread, don't override directly.

**Example:**
```typescript
// ✅ CORRECT - Array composition
<View style={[
  gs.col.center,
  gs.bgColors.white,
  containerStyle,  // Props override
]}>

// ❌ WRONG - Object spread (not consistent with pattern)
<View style={{
  ...gs.col.center,
  ...gs.bgColors.white,
  ...containerStyle,
}}>
```

### 4.3. Conditional Styling with Match Utility

**Principle:** Use `match()` utility to apply conditional styles declaratively.

**Example:**
```typescript
import { match } from "utils/renderPropsComposer";

<View style={[
  gs.bgColors.primary,
  match({
    isTrue: disabled,
    value: gs.bgColors.gray05
  }),
  match({
    isTrue: isLoading,
    value: { opacity: 0.7 }
  }),
]}>
```

### 4.4. gstyles Categories

**Design tokens available:**
```typescript
gs.row.*           // Flexbox row layouts (start, center, end, between, around)
gs.col.*           // Flexbox column layouts
gs.colors.*        // Text colors
gs.bgColors.*      // Background colors
gs.borderColors.*  // Border colors
gs.texts.*         // Text styles (xs, sm, base, lg, xl, etc.)
gs.fonts.*         // Font weights (regular, medium, semibold, bold)
gs.paddings.*      // Padding utilities (xs, sm, md, lg, xl)
gs.margins.*       // Margin utilities
gs.gaps.*          // Gap utilities (flexbox gap)
gs.rounds.*        // Border radius (sm, md, lg, rounded, full)
gs.borders.*       // Border widths (hairline, thin, medium)
gs.shadows.*       // Shadow effects
gs.sizes.*         // Width/Height utilities
gs.positions.*     // Position utilities (absolute, relative, etc.)
```

---

## 5. State Management

### 5.1. Provider Pattern

**Principle:** Use React Context and custom providers for global state.

**Provider hierarchy:**
```typescript
// providers/WrapperProvider.tsx
<BackendProvider>      {/* Supabase or Strapi */}
  <RouteProvider>
    <AuthProvider>
      <AnalyticProvider>
        <AppProvider>
          <NotificationProvider>
            {children}
          </NotificationProvider>
        </AppProvider>
      </AnalyticProvider>
    </AuthProvider>
  </RouteProvider>
</BackendProvider>
```

**Usage example:**
```typescript
const UserProfileScreen = () => {
  const { currentUser } = useAuthContext();
  const { router } = useRouteContext();

  // Use context values
};
```

### 5.2. Local State with useState

**Principle:** Use naming convention `[value, $value]` for state setter.

**Example:**
```typescript
// ✅ CORRECT - $ prefix for setter function
const [user, $user] = React.useState<User | null>(null);
const [totalItems, $totalItems] = React.useState(0);
const [isSubmitting, $isSubmitting] = React.useState(false);

// Update state
$user(newUser);
$totalItems(10);
$isSubmitting(true);

// ❌ WRONG - Inconsistent naming
const [user, setUser] = React.useState(null);
const [totalItems, updateTotalItems] = React.useState(0);
```

### 5.3. Ref Pattern for Non-Reactive State

**Principle:** Use `useRef` with object pattern for state that doesn't need to trigger re-render.

**Example:**
```typescript
const ref = React.useRef({
  firstLoad: true,
  scrollPosition: 0,
  selectedIds: [] as string[],
});

// Update ref values
ref.current.firstLoad = false;
assign(ref.current, { scrollPosition: 100 });

// Access ref values
if (ref.current.firstLoad) {
  // Do something
}
```

### 5.4. Custom Hooks for Reusable Logic

**Principle:** Extract reusable logic into custom hooks.

**Example:**
```typescript
// hooks/useTheme.tsx
const useTheme = () => {
  const [theme, setTheme, loading] = useLocalStorage<Theme>(
    'app_theme',
    'light',
    false
  );

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return {
    theme,
    setTheme,
    toggleTheme,
    loading,
  };
};

// Usage in component
const MyComponent = () => {
  const { theme, toggleTheme } = useTheme();

  // Use theme
};
```

---

## 6. Form Handling

### 6.1. React Hook Form Pattern

**Principle:** Use `FormProvider` to wrap forms and `useFormContext` to access form state.

**Example:**
```typescript
// Wrapper component with FormProvider
const Wrapper = () => {
  return (
    <FormProvider
      defaultValues={{ name: "", email: "" }}
      validationSchema={yup.object().shape({
        name: yup.string().required("Name is required"),
        email: yup.string().email().required("Email is required"),
      })}
    >
      <MyForm />
    </FormProvider>
  );
};

// Form component
const MyForm = () => {
  const { handleSubmit, reset } = useFormContext();

  const onSubmit = handleSubmit(async (data) => {
    console.log(data);
  });

  return (
    <View>
      <Input name="name" label="Full Name" required />
      <Input name="email" label="Email Address" required />
      <Button onPress={onSubmit}>Submit</Button>
    </View>
  );
};
```

### 6.2. Controlled Input Component

**Principle:** Input components automatically integrate with FormProvider through `useController`.

**Example:**
```typescript
const Input = forwardRef(({ name, label, ...props }: InputProps, ref) => {
  const { control } = useFormContext();
  const {
    field,
    fieldState: { error },
  } = useController({ control, name });

  const handleChangeText = (text: string) => {
    const parsedValue = parseValue(text);
    field.onChange(parsedValue); // Update form state
  };

  return (
    <View>
      {label && <Text>{label}</Text>}
      <TextInputView
        ref={ref}
        value={field.value}
        onChangeText={handleChangeText}
        {...props}
      />
      {error && <Text style={gs.colors.error}>{error.message}</Text>}
    </View>
  );
});
```

### 6.3. Yup Validation Schema

**Principle:** Define validation schema with Yup for consistent validation.

**Example:**
```typescript
import { yup } from "providers/FormProvider";

const validationSchema = yup.object().shape({
  name: yup
    .string()
    .min(2, "Name must be at least 2 characters")
    .required("Name is required"),

  email: yup
    .string()
    .email("Invalid email address")
    .required("Email is required"),

  age: yup
    .number()
    .transform((value, originalValue) => {
      return originalValue === "" ? undefined : value;
    })
    .min(18, "Must be at least 18 years old")
    .max(100, "Must be less than 100 years old")
    .optional(),

  password: yup
    .string()
    .min(8, "Password must be at least 8 characters")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      "Password must contain uppercase, lowercase, and number"
    )
    .required("Password is required"),
});
```

---

## 7. Conditional Rendering

### 7.1. Show/Show.When Pattern

**Principle:** Use `Show` component pattern for declarative conditional rendering.

**Example:**
```typescript
import Show from "components/common/Show";

<Show>
  <Show.When isTrue={isLoading}>
    <ActivityIndicator />
  </Show.When>

  <Show.When isTrue={hasError}>
    <ErrorMessage error={error} />
  </Show.When>

  <Show.Else>
    <UserList users={users} />
  </Show.Else>
</Show>

// Instead of:
{isLoading ? (
  <ActivityIndicator />
) : hasError ? (
  <ErrorMessage error={error} />
) : (
  <UserList users={users} />
)}
```

### 7.2. Ternary for Simple Conditions

**Principle:** Use ternary operator for simple conditional rendering.

**Example:**
```typescript
// ✅ CORRECT - Ternary for simple condition
{label && <Text>{label}</Text>}

{required && <Text style={gs.colors.error}>*</Text>}

{error && !hiddenErrorMsg && (
  <Text style={gs.texts.textError}>{error.message}</Text>
)}

// ❌ WRONG - Don't use Show component for simple cases
<Show>
  <Show.When isTrue={!!label}>
    <Text>{label}</Text>
  </Show.When>
</Show>
```

---

## 8. Utility Functions

### 8.1. Lodash Utilities

**Principle:** Centralize lodash imports in `utils/lodash.ts` for better tree-shaking.

**Example:**
```typescript
// utils/lodash.ts
export { default as get } from "lodash/get";
export { default as map } from "lodash/map";
export { default as isFunction } from "lodash/isFunction";
export { default as isEmpty } from "lodash/isEmpty";
export { default as omitBy } from "lodash/omitBy";
// ... more exports

// Usage
import { get, map, isFunction } from "utils/lodash";

const value = get(object, "nested.path", defaultValue);
const items = map(array, (item) => item.id);
```

### 8.2. Helper Functions

**Principle:** Organize utility functions in `utils/helper.ts` using object pattern.

**Example:**
```typescript
// utils/helper.ts
const helper = {
  normalizeParams: (object: any) =>
    omitBy(object, (val: any) => {
      return (
        val === "" ||
        val === undefined ||
        isNull(val) ||
        (!isNumber(val) && !isBoolean(val) && isEmpty(val))
      );
    }),

  sleep: (ms: number) =>
    new Promise((resolve) => setTimeout(resolve, ms)),

  callAll: async (...promises: (() => Promise<any>)[]) => {
    const results = [];
    for (const promise of promises) {
      try {
        const result = await promise();
        results.push(result);
      } catch (error) {
        console.error("Promise failed:", error);
        results.push(null);
      }
    }
    return results;
  },

  calculateDistance: (lat1, lon1, lat2, lon2) => {
    // Haversine formula implementation
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  },
};

export default helper;

// Usage
import helper from "utils/helper";

const cleanParams = helper.normalizeParams(params);
await helper.sleep(500);
const distance = helper.calculateDistance(lat1, lon1, lat2, lon2);
```

### 8.3. Domain-Specific Formatters

**Principle:** Create formatter functions for domain data.

**Example:**
```typescript
// utils/currencyFormatter.ts
export const formatPrice = (price: number, currency = "USD"): string => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(price);
};

export const parsePriceString = (priceString: string): number => {
  return parseFloat(priceString.replace(/[^0-9.-]+/g, ""));
};

// utils/dateFormatter.ts
export const formatDate = (date: string, format = "MM/DD/YYYY"): string => {
  return dayjs(date).format(format);
};

export const formatRelativeTime = (date: string): string => {
  return dayjs(date).fromNow();
};
```

---

## 9. API Communication

### 9.1. Service Layer Pattern

**Principle:** Create a service layer for each resource with CRUD operations. This template supports both GraphQL and REST.

#### GraphQL Service Example (Supabase)

```typescript
// services/graphql/user.ts
import { gql, query, mutate } from "utils/graphql";

const UserService = {
  find: async (params: any) => {
    const QUERY = gql`
      query FindUsers($filter: UserFilter, $first: Int, $offset: Int) {
        usersCollection(filter: $filter, first: $first, offset: $offset) {
          edges {
            node {
              id
              email
              name
              avatar_url
              role
              created_at
            }
          }
          pageInfo {
            hasNextPage
            hasPreviousPage
          }
        }
      }
    `;

    return await query({
      query: QUERY,
      variables: params,
    });
  },

  findById: async (id: string) => {
    const QUERY = gql`
      query GetUser($id: UUID!) {
        usersCollection(filter: { id: { eq: $id } }) {
          edges {
            node {
              id
              email
              name
              avatar_url
              role
            }
          }
        }
      }
    `;

    return await query({
      query: QUERY,
      variables: { id },
    });
  },

  create: async (data: any) => {
    const MUTATION = gql`
      mutation CreateUser($objects: [UserInsertInput!]!) {
        insertIntousersCollection(objects: $objects) {
          records {
            id
            email
            name
          }
        }
      }
    `;

    return await mutate({
      mutation: MUTATION,
      variables: { objects: [data] },
    });
  },

  update: async (id: string, data: any) => {
    const MUTATION = gql`
      mutation UpdateUser($id: UUID!, $set: UserUpdateInput!) {
        updateusersCollection(filter: { id: { eq: $id } }, set: $set) {
          records {
            id
            email
            name
          }
        }
      }
    `;

    return await mutate({
      mutation: MUTATION,
      variables: { id, set: data },
    });
  },

  delete: async (id: string) => {
    const MUTATION = gql`
      mutation DeleteUser($id: UUID!) {
        deleteFromusersCollection(filter: { id: { eq: $id } }) {
          records {
            id
          }
        }
      }
    `;

    return await mutate({
      mutation: MUTATION,
      variables: { id },
    });
  },
};

export default UserService;
```

#### REST Service Example (Strapi)

```typescript
// services/rest/user.ts
import apiClient from "utils/api/client";

interface User {
  id: number;
  email: string;
  name: string;
  avatar?: string;
  role: string;
}

const UserService = {
  find: async (params?: { page?: number; pageSize?: number; search?: string }) => {
    const response = await apiClient.get<{ data: User[]; meta: any }>(
      '/users',
      { params }
    );
    return response;
  },

  findById: async (id: number | string, populate?: string[]) => {
    const response = await apiClient.get<{ data: User }>(`/users/${id}`, {
      params: { populate },
    });
    return response.data;
  },

  create: async (data: Partial<User>) => {
    const response = await apiClient.post<{ data: User }>('/users', { data });
    return response.data;
  },

  update: async (id: number | string, data: Partial<User>) => {
    const response = await apiClient.put<{ data: User }>(`/users/${id}`, { data });
    return response.data;
  },

  delete: async (id: number | string) => {
    const response = await apiClient.delete(`/users/${id}`);
    return response;
  },

  me: async () => {
    const response = await apiClient.get<User>('/users/me');
    return response;
  },
};

export default UserService;
```

### 9.2. Response Handling Pattern

**Principle:** Use `handleResponse` utility (GraphQL) or try/catch (REST) to handle API responses consistently.

#### GraphQL Response Handling

```typescript
import { handleResponse } from "utils/graphql";
import { showToast } from "components/common/Toast";

const handler = {
  updateUser: async (userId: string, values: any) => {
    const res = await UserService.update(userId, values);

    handleResponse({
      res,
      onSuccess: async () => {
        showToast({
          type: "success",
          text1: "User updated successfully",
        });
        // Additional success logic
      },
      onFail: () => {
        showToast({
          type: "error",
          text1: "Failed to update user",
        });
      },
    });
  },
};
```

#### REST Response Handling

```typescript
import { showToast } from "components/common/Toast";

const handler = {
  updateUser: async (userId: number, values: any) => {
    try {
      const updatedUser = await UserService.update(userId, values);

      showToast({
        type: "success",
        text1: "User updated successfully",
      });

      // Additional success logic
      return updatedUser;
    } catch (error) {
      showToast({
        type: "error",
        text1: "Failed to update user",
        text2: error.message,
      });
      throw error;
    }
  },
};
```

### 9.3. Custom Hooks for Data Fetching

**Principle:** Use custom hooks like `usePagination` for complex data fetching logic.

**Example:**
```typescript
const pagination = usePagination({
  initialParams: {
    page: 1,
    limit: 10,
  },
  loader: async (params: any) => {
    const res = await UserService.find({
      first: params.limit,
      offset: (params.page - 1) * params.limit,
      filter: {
        role: { eq: 'user' },
      },
    });

    return {
      data: get(res, "data", []),
      total: get(res, "params.totalCount", 0),
    };
  },
});

// Usage
const users = pagination.items;
const isLoading = pagination.loading;

pagination.onRefresh();
pagination.onLoadPage(2);
```

---

## 10. Animation System

### 10.1. Animation Presets

**Principle:** Use pre-configured animation presets from `utils/animations/presets.ts` for common animations.

**Example:**
```typescript
import { Animated } from 'react-native';
import { presets } from 'utils/animations';

const MyComponent = () => {
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0)).current;

  const animateIn = () => {
    Animated.parallel([
      presets.fadeIn(opacity, 300),
      presets.scaleIn(scale, 300),
    ]).start();
  };

  return (
    <Animated.View style={{ opacity, transform: [{ scale }] }}>
      {/* Content */}
    </Animated.View>
  );
};
```

### 10.2. Animation Hooks

**Principle:** Use custom animation hooks for common animation patterns.

**Example:**
```typescript
import { useFadeAnimation, useScaleAnimation } from 'utils/animations/hooks';

const MyComponent = ({ visible }: { visible: boolean }) => {
  const opacity = useFadeAnimation(visible, 300);
  const scale = useScaleAnimation(visible, 300);

  return (
    <Animated.View style={{ opacity, transform: [{ scale }] }}>
      <Text>Animated content</Text>
    </Animated.View>
  );
};
```

**Available hooks:**
```typescript
useFadeAnimation(visible: boolean, duration?: number)
useScaleAnimation(trigger: boolean, duration?: number)
useSlideAnimation(visible: boolean, duration?: number, direction?: 'up' | 'down' | 'left' | 'right')
useBounceAnimation(trigger: boolean)
usePulseAnimation(active: boolean)
useShakeAnimation(trigger: boolean)
useRotateAnimation(rotating: boolean)
useSpringAnimation(trigger: boolean, tension?: number, friction?: number)
```

### 10.3. Animated Components

**Principle:** Use pre-built animated components for quick implementation.

**Example:**
```typescript
import { FadeView, ScaleView, SlideView, FadeScaleView } from 'utils/animations/components';

const MyScreen = () => {
  const [visible, $visible] = useState(false);

  return (
    <View>
      <FadeView visible={visible} duration={300}>
        <Text>Fades in/out</Text>
      </FadeView>

      <ScaleView visible={visible} duration={300}>
        <Text>Scales in/out</Text>
      </ScaleView>

      <SlideView visible={visible} duration={300} direction="up">
        <Text>Slides in from bottom</Text>
      </SlideView>

      <FadeScaleView visible={visible} duration={300}>
        <Text>Fades and scales together</Text>
      </FadeScaleView>

      <Button onPress={() => $visible(!visible)}>Toggle</Button>
    </View>
  );
};
```

### 10.4. Animation Best Practices

**Guidelines:**
- Always use `useNativeDriver: true` for better performance
- Animate opacity and transform properties (they're GPU-accelerated)
- Avoid animating layout properties (width, height, padding, margin)
- Use `Animated.parallel()` for simultaneous animations
- Use `Animated.sequence()` for sequential animations
- Clean up animations in useEffect cleanup function

**Example:**
```typescript
useEffect(() => {
  const animation = presets.fadeIn(opacity, 300);
  animation.start();

  // Cleanup
  return () => {
    animation.stop();
  };
}, []);
```

---

## 11. Backend Flexibility

### 11.1. Dynamic Backend Selection

**Principle:** The template supports both Supabase and Strapi backends, selected via environment variable.

**Configuration:**
```bash
# .env
EXPO_PUBLIC_BACKEND_TYPE=supabase  # or "strapi"
```

**How it works:**
```typescript
// providers/WrapperProvider.tsx
const backendType = process.env.EXPO_PUBLIC_BACKEND_TYPE || "supabase";

const BackendProvider =
  backendType === "strapi" ? StrapiProvider : SupabaseProvider;

// Backend provider is automatically included
const providers = [BackendProvider, ...coreProviders];
```

### 11.2. Using Backend Providers

#### Supabase Provider

```typescript
import { useSupabase } from 'providers/api/SupabaseProvider';

const MyComponent = () => {
  const { user, session, signIn, signOut, loading } = useSupabase();

  const handleSignIn = async () => {
    try {
      await signIn('user@example.com', 'password');
    } catch (error) {
      console.error('Sign in failed:', error);
    }
  };

  if (loading) return <Loading />;

  return (
    <View>
      {user ? (
        <>
          <Text>Welcome {user.email}</Text>
          <Button onPress={signOut}>Sign Out</Button>
        </>
      ) : (
        <Button onPress={handleSignIn}>Sign In</Button>
      )}
    </View>
  );
};
```

#### Strapi Provider

```typescript
import { useStrapi } from 'providers/api/StrapiProvider';

const MyComponent = () => {
  const { user, isAuthenticated, signIn, signOut, loading } = useStrapi();

  const handleSignIn = async () => {
    try {
      await signIn('user@example.com', 'password');
    } catch (error) {
      console.error('Sign in failed:', error);
    }
  };

  if (loading) return <Loading />;

  return (
    <View>
      {isAuthenticated ? (
        <>
          <Text>Welcome {user?.username}</Text>
          <Button onPress={signOut}>Sign Out</Button>
        </>
      ) : (
        <Button onPress={handleSignIn}>Sign In</Button>
      )}
    </View>
  );
};
```

### 11.3. API Type Flexibility

**Principle:** Use the same service interface for both GraphQL and REST backends.

**Implementation:**
```typescript
// Determine which service to use based on backend
import UserServiceGraphQL from 'services/graphql/user';
import UserServiceREST from 'services/rest/user';

const backendType = process.env.EXPO_PUBLIC_BACKEND_TYPE;
const UserService = backendType === 'strapi' ? UserServiceREST : UserServiceGraphQL;

// Now use UserService regardless of backend
const handler = {
  loadUsers: async () => {
    const users = await UserService.find({ page: 1, limit: 10 });
    // Handle response
  },
};
```

---

## 12. Code Organization

### 12.1. Handler Object Pattern

**Principle:** Organize event handlers and business logic in a `handler` object.

**Example:**
```typescript
const UserProfileScreen = () => {
  const handler = {
    loadUser: async () => {
      const res = await UserService.findById(userId);
      const data = get(res, "data");
      if (data) $user(data);
      return data;
    },

    updateProfile: async (values: any) => {
      const res = await UserService.update(userId, values);

      handleResponse({
        res,
        onSuccess: () => {
          showToast({ type: "success", text1: "Profile updated" });
          router.back();
        },
      });
    },

    deleteAccount: async () => {
      Alert.alert(
        "Delete Account",
        "Are you sure? This action cannot be undone.",
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Delete",
            style: "destructive",
            onPress: async () => {
              await UserService.delete(userId);
              showToast({ type: "success", text1: "Account deleted" });
              router.replace("/");
            },
          },
        ]
      );
    },
  };

  // Use handlers
  useFocusEffect(() => {
    handler.loadUser();
  }, []);

  return (
    <View>
      <Button onPress={handleSubmit(handler.updateProfile)}>
        Update Profile
      </Button>
      <Button onPress={handler.deleteAccount} variant="danger">
        Delete Account
      </Button>
    </View>
  );
};
```

### 12.2. File Naming Conventions

**Principle:**
- Components: PascalCase (e.g., `ProductTable.tsx`)
- Utilities: camelCase (e.g., `helper.ts`, `currencyFormatter.ts`)
- Hooks: camelCase with `use` prefix (e.g., `usePagination.tsx`)
- Types: PascalCase (e.g., `User.ts`)
- Services: camelCase (e.g., `user.ts`)

### 12.3. Export Pattern

**Principle:**
- Default export for main component/function
- Named exports for utilities and types
- Index files to re-export from subfolders

**Example:**
```typescript
// components/common/Form/index.ts
export { default as Input } from "./Input";
export { default as InputAutoSubmit } from "./InputAutoSubmit";
export { default as Select } from "./Select";
export { default as DatePicker } from "./DatePicker";

// Usage
import { Input, Select, DatePicker } from "components/common/Form";
```

---

## 13. Performance Optimization

### 13.1. Memoization

**Principle:** Use `React.useMemo` and `React.useCallback` for expensive computations and stable function references.

**Example:**
```typescript
const expensiveValue = React.useMemo(() => {
  return heavyComputation(data);
}, [data]);

const handleCallback = React.useCallback(() => {
  doSomething(value);
}, [value]);

// Memoized component
const MemoizedUserCard = React.memo(UserCard, (prevProps, nextProps) => {
  return prevProps.user.id === nextProps.user.id;
});
```

### 13.2. List Rendering

**Principle:** Always use `key` prop when rendering lists. Consider using FlashList for large lists.

**Example:**
```typescript
import { FlashList } from "@shopify/flash-list";

// Small lists
{map(users, (user) => (
  <UserCard key={user.id} user={user} />
))}

// Large lists - use FlashList
<FlashList
  data={users}
  renderItem={({ item }) => <UserCard user={item} />}
  estimatedItemSize={80}
  keyExtractor={(item) => item.id}
/>
```

### 13.3. Conditional Data Loading

**Principle:** Load data only when necessary, use flags to prevent duplicate loads.

**Example:**
```typescript
const ref = React.useRef({ firstLoad: true });

React.useEffect(() => {
  if (isFocused && ref.current.firstLoad) {
    pagination.onReload();
    ref.current.firstLoad = false;
  }
}, [isFocused]);
```

### 13.4. Animation Performance

**Principle:** Use native driver for animations and avoid animating layout properties.

**Example:**
```typescript
// ✅ CORRECT - Uses native driver, animates transform
Animated.timing(animatedValue, {
  toValue: 1,
  duration: 300,
  useNativeDriver: true, // GPU-accelerated
}).start();

// ❌ WRONG - Animates layout property
Animated.timing(animatedValue, {
  toValue: 100,
  duration: 300,
  useNativeDriver: false, // Required for layout animations (slow)
}).start();
```

---

## Best Practices Summary

### DO ✅

1. **Type Safety**
   - Always define TypeScript types/interfaces
   - Use strict mode
   - Leverage type inference where appropriate

2. **Styling**
   - Use gstyles utilities
   - Apply styles via array composition
   - Use `match()` for conditional styles
   - Keep design tokens consistent

3. **State Management**
   - Use naming convention `[value, $value]` for useState
   - Extract reusable logic into custom hooks
   - Use Context for global state
   - Use refs for non-reactive state

4. **Forms**
   - Wrap forms with FormProvider
   - Validation with Yup schemas
   - Clear, user-friendly error messages
   - Auto-submit with InputAutoSubmit where appropriate

5. **API Calls**
   - Organize into Service layer
   - Use `handleResponse` utility (GraphQL) or try/catch (REST)
   - Show toast notifications for user feedback
   - Handle loading and error states

6. **Animations**
   - Use `useNativeDriver: true` whenever possible
   - Animate only transform and opacity
   - Use animation hooks for reusable patterns
   - Clean up animations in useEffect

7. **Code Organization**
   - Domain-driven folder structure
   - Handler object pattern for event handlers
   - Consistent file naming conventions
   - Clear component hierarchy

### DON'T ❌

1. **Styling**
   - ❌ Don't create separate StyleSheet.create
   - ❌ Don't hard-code colors/spacings
   - ❌ Don't use inline styles directly

2. **State**
   - ❌ Don't mix naming conventions (setX, updateX, $X)
   - ❌ Don't use global variables
   - ❌ Don't bypass FormProvider for form inputs

3. **Components**
   - ❌ Don't create class components
   - ❌ Don't mix business logic into presentational components
   - ❌ Don't forget displayName for forwardRef components

4. **API**
   - ❌ Don't call APIs directly in components
   - ❌ Don't skip error handling
   - ❌ Don't forget loading states

5. **Animations**
   - ❌ Don't animate width/height/padding/margin
   - ❌ Don't forget to set useNativeDriver
   - ❌ Don't forget to clean up animations

6. **Performance**
   - ❌ Don't render large lists with map()
   - ❌ Don't create new functions in render
   - ❌ Don't skip key prop in lists

---

## Reference Documentation

- [React Hooks Documentation](https://react.dev/reference/react)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Hook Form](https://react-hook-form.com/)
- [Yup Validation](https://github.com/jquense/yup)
- [Expo Documentation](https://docs.expo.dev/)
- [React Native Animated](https://reactnative.dev/docs/animated)
- [Supabase Documentation](https://supabase.com/docs)
- [Strapi Documentation](https://docs.strapi.io/)

---

**Note:** This document is continuously updated. When new patterns are applied in the project, update this documentation to maintain consistency.
