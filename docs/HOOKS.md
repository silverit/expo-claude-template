# Custom Hooks Reference

> Quick reference for all custom hooks in the template

---

## Table of Contents

1. [Navigation Hooks](#navigation-hooks)
2. [Data Fetching Hooks](#data-fetching-hooks)
3. [Storage Hooks](#storage-hooks)
4. [Lifecycle Hooks](#lifecycle-hooks)
5. [Auth Hooks](#auth-hooks)
6. [Utility Hooks](#utility-hooks)

---

## Navigation Hooks

### useExpoRoute

Access Expo Router navigation and route params.

```typescript
import { useExpoRoute } from "hooks/useExpoRoute";

const MyScreen = () => {
  const { router, params } = useExpoRoute();

  const handleNavigate = () => {
    router.push("/profile");
    // or
    router.back();
    // or
    router.replace("/home");
  };

  const userId = params.id; // From route like /user/[id]

  return <View>...</View>;
};
```

**Returns:**
```typescript
{
  router: {
    push: (route: string) => void,
    replace: (route: string) => void,
    back: () => void,
    canGoBack: () => boolean,
  },
  params: Record<string, any>,  // Route parameters
  pathname: string,              // Current route path
}
```

**Usage:**
```typescript
// Navigate to route
router.push("/products/123");

// Navigate with params
router.push("/products/123?tab=reviews");

// Replace current route
router.replace("/login");

// Go back
if (router.canGoBack()) {
  router.back();
}

// Access route params
const { id, tab } = params;
```

---

## Data Fetching Hooks

### usePagination

Handle paginated data with loading, refreshing, and infinite scroll.

```typescript
import { usePagination } from "hooks/usePagination";

const UserListScreen = () => {
  const pagination = usePagination({
    initialParams: {
      page: 1,
      limit: 20,
    },
    loader: async (params) => {
      // Fetch data from API
      const response = await UserService.find({
        page: params.page,
        limit: params.limit,
      });

      return {
        data: response.data,      // Array of items
        total: response.total,    // Total count
      };
    },
  });

  return (
    <FlatList
      data={pagination.items}
      renderItem={({ item }) => <UserCard user={item} />}
      onEndReached={pagination.onLoadMore}
      refreshControl={
        <RefreshControl
          refreshing={pagination.refreshing}
          onRefresh={pagination.onRefresh}
        />
      }
      ListFooterComponent={
        pagination.loading && <ActivityIndicator />
      }
    />
  );
};
```

**Config:**
```typescript
{
  initialParams: {
    page: number,
    limit: number,
    [key: string]: any,  // Additional params
  },
  loader: (params) => Promise<{
    data: any[],
    total: number,
  }>,
}
```

**Returns:**
```typescript
{
  items: any[],                    // All loaded items
  loading: boolean,                // Initial load
  refreshing: boolean,             // Pull-to-refresh
  hasMore: boolean,                // More pages available
  total: number,                   // Total item count
  currentPage: number,             // Current page number

  onRefresh: () => void,           // Refresh from page 1
  onLoadMore: () => void,          // Load next page
  onLoadPage: (page: number) => void,  // Load specific page
  onReload: () => void,            // Reload current page
  updateParams: (params) => void,  // Update and reload
}
```

**Common Patterns:**

**With search:**
```typescript
const [searchTerm, $searchTerm] = useState("");

const pagination = usePagination({
  initialParams: { page: 1, limit: 20, search: "" },
  loader: async (params) => {
    const res = await UserService.find(params);
    return { data: res.data, total: res.total };
  },
});

// Update search
const handleSearch = (text: string) => {
  $searchTerm(text);
  pagination.updateParams({ search: text });
};
```

**With filters:**
```typescript
const pagination = usePagination({
  initialParams: {
    page: 1,
    limit: 20,
    role: "all",
    status: "active",
  },
  loader: async (params) => {
    const res = await UserService.find(params);
    return { data: res.data, total: res.total };
  },
});

// Change filter
const handleFilterChange = (role: string) => {
  pagination.updateParams({ role });
};
```

### usePromise

Execute async functions with loading state.

```typescript
import { usePromise } from "hooks/usePromise";

const MyComponent = () => {
  const [run, loading] = usePromise();

  const handleSubmit = () => {
    run(async () => {
      await UserService.create(formData);
      showToast({ type: "success", text1: "User created" });
    });
  };

  return (
    <Button onPress={handleSubmit} loading={loading}>
      Submit
    </Button>
  );
};
```

**Returns:**
```typescript
[
  run: (fn: () => Promise<any>) => Promise<any>,  // Execute async function
  loading: boolean,                                // Loading state
]
```

**Usage:**
```typescript
const [run, loading] = usePromise();

const handleDelete = () => {
  run(async () => {
    await UserService.delete(userId);
    router.back();
  });
};

const handleMultiple = async () => {
  await run(async () => {
    await Promise.all([
      UserService.update(userId, data),
      LogService.create(log),
    ]);
  });
};
```

---

## Storage Hooks

### useLocalStorage

Persistent state with AsyncStorage.

```typescript
import { useLocalStorage } from "hooks/useLocalStorage";

const MyComponent = () => {
  const [theme, setTheme, loading] = useLocalStorage<Theme>(
    "app_theme",      // Storage key
    "light",          // Default value
    false             // Skip initial load (optional)
  );

  if (loading) return <Loading />;

  return (
    <View>
      <Text>Current theme: {theme}</Text>
      <Button onPress={() => setTheme("dark")}>
        Switch to Dark
      </Button>
    </View>
  );
};
```

**Signature:**
```typescript
useLocalStorage<T>(
  key: string,
  defaultValue: T,
  skipInitialLoad?: boolean
): [T, (value: T) => void, boolean]
```

**Returns:**
```typescript
[
  value: T,                         // Current value
  setValue: (value: T) => void,     // Update value
  loading: boolean,                 // Loading state
]
```

**Examples:**

**User preferences:**
```typescript
const [language, setLanguage] = useLocalStorage("app_language", "en");

const handleLanguageChange = (lang: string) => {
  setLanguage(lang);
  i18n.changeLanguage(lang);
};
```

**Complex objects:**
```typescript
interface Settings {
  notifications: boolean;
  darkMode: boolean;
  fontSize: number;
}

const [settings, setSettings] = useLocalStorage<Settings>("settings", {
  notifications: true,
  darkMode: false,
  fontSize: 16,
});

// Update partial
setSettings({ ...settings, darkMode: true });
```

---

## Lifecycle Hooks

### useFocusEffect

Run effect when screen is focused (similar to useEffect but screen-aware).

```typescript
import { useFocusEffect } from "hooks/useFocusEffect";

const MyScreen = () => {
  const [data, $data] = useState(null);

  useFocusEffect(() => {
    // Runs when screen is focused
    loadData();
  }, []);

  // Or with dependencies
  useFocusEffect(() => {
    loadData(userId);
  }, [userId]);

  return <View>...</View>;
};
```

**Signature:**
```typescript
useFocusEffect(
  callback: () => void | (() => void),
  deps?: any[]
): void
```

**Usage:**

**Load data on focus:**
```typescript
useFocusEffect(() => {
  const loadUser = async () => {
    const user = await UserService.findById(userId);
    $user(user);
  };
  loadUser();
}, [userId]);
```

**Clean up on blur:**
```typescript
useFocusEffect(() => {
  const subscription = someService.subscribe();

  // Cleanup when screen loses focus
  return () => {
    subscription.unsubscribe();
  };
}, []);
```

### useWillMount

Run code before component mounts (like constructor).

```typescript
import { useWillMount } from "hooks/useWillMount";

const MyComponent = () => {
  useWillMount(() => {
    console.log("This runs before first render");
    initializeApp();
  });

  return <View>...</View>;
};
```

**Signature:**
```typescript
useWillMount(callback: () => void): void
```

**Note:** Use sparingly. Prefer useEffect for most cases.

---

## Auth Hooks

### useGoogleAuth

Google Sign-In integration.

```typescript
import { useGoogleAuth } from "hooks/useGoogleAuth";

const LoginScreen = () => {
  const { signIn, loading, error } = useGoogleAuth();

  const handleGoogleLogin = async () => {
    const user = await signIn();
    if (user) {
      console.log("Logged in:", user);
      router.replace("/home");
    }
  };

  return (
    <View>
      <Button onPress={handleGoogleLogin} loading={loading}>
        Sign in with Google
      </Button>
      {error && <Text>{error.message}</Text>}
    </View>
  );
};
```

**Returns:**
```typescript
{
  signIn: () => Promise<User | null>,
  signOut: () => Promise<void>,
  loading: boolean,
  error: Error | null,
}
```

**Configuration:**

Requires Google Sign-In setup in `app.config.js`:
```javascript
{
  ios: {
    googleServicesFile: "./GoogleService-Info.plist",
  },
  android: {
    googleServicesFile: "./google-services.json",
  },
}
```

---

## Utility Hooks

### useForceUpdate

Force component re-render.

```typescript
import { useForceUpdate } from "hooks/useForceUpdate";

const MyComponent = () => {
  const forceUpdate = useForceUpdate();

  const handleRefresh = () => {
    // Update some external state
    globalState.refresh();

    // Force re-render
    forceUpdate();
  };

  return (
    <Button onPress={handleRefresh}>Refresh</Button>
  );
};
```

**Signature:**
```typescript
useForceUpdate(): () => void
```

**Note:** Use sparingly. Usually indicates need for better state management.

---

## Hook Composition Patterns

### Combining Multiple Hooks

```typescript
const UserListScreen = () => {
  const { router } = useExpoRoute();
  const [searchTerm, setSearchTerm] = useLocalStorage("user_search", "");
  const [run, submitting] = usePromise();

  const pagination = usePagination({
    initialParams: { page: 1, limit: 20, search: searchTerm },
    loader: async (params) => {
      const res = await UserService.find(params);
      return { data: res.data, total: res.total };
    },
  });

  useFocusEffect(() => {
    pagination.onRefresh();
  }, []);

  const handleSearch = (text: string) => {
    setSearchTerm(text);
    pagination.updateParams({ search: text });
  };

  const handleDelete = (userId: string) => {
    run(async () => {
      await UserService.delete(userId);
      pagination.onRefresh();
    });
  };

  return (
    <View>
      <SearchInput value={searchTerm} onChangeText={handleSearch} />
      <FlatList
        data={pagination.items}
        renderItem={({ item }) => (
          <UserCard
            user={item}
            onPress={() => router.push(`/users/${item.id}`)}
            onDelete={() => handleDelete(item.id)}
          />
        )}
        onEndReached={pagination.onLoadMore}
        refreshControl={
          <RefreshControl
            refreshing={pagination.refreshing}
            onRefresh={pagination.onRefresh}
          />
        }
      />
    </View>
  );
};
```

### Creating Custom Hooks

**Example: useUser hook**

```typescript
// hooks/useUser.ts
import { useState } from "react";
import { useFocusEffect } from "hooks/useFocusEffect";
import { usePromise } from "hooks/usePromise";
import UserService from "services/user";

export const useUser = (userId: string) => {
  const [user, $user] = useState(null);
  const [run, loading] = usePromise();

  useFocusEffect(() => {
    loadUser();
  }, [userId]);

  const loadUser = () => {
    run(async () => {
      const data = await UserService.findById(userId);
      $user(data);
    });
  };

  const updateUser = async (updates: any) => {
    await run(async () => {
      await UserService.update(userId, updates);
      await loadUser();
    });
  };

  return {
    user,
    loading,
    updateUser,
    reload: loadUser,
  };
};

// Usage
const UserProfileScreen = () => {
  const { params } = useExpoRoute();
  const { user, loading, updateUser } = useUser(params.id);

  if (loading) return <Loading />;

  return <UserForm user={user} onSubmit={updateUser} />;
};
```

---

## Best Practices

### ✅ DO

1. **Use hooks at top level**
   ```typescript
   // ✅ GOOD
   const MyComponent = () => {
     const [value, setValue] = useState();
     const { router } = useExpoRoute();
   };
   ```

2. **Combine hooks for complex logic**
   ```typescript
   const pagination = usePagination({...});
   const [run, loading] = usePromise();
   useFocusEffect(() => pagination.onRefresh(), []);
   ```

3. **Extract reusable logic**
   ```typescript
   // Create custom hook for common patterns
   const useUserData = (id) => {
     // Combine multiple hooks
   };
   ```

### ❌ DON'T

1. **Don't call hooks conditionally**
   ```typescript
   // ❌ BAD
   if (condition) {
     const [value, setValue] = useState();
   }

   // ✅ GOOD
   const [value, setValue] = useState();
   if (condition) {
     // Use value
   }
   ```

2. **Don't call hooks in loops**
   ```typescript
   // ❌ BAD
   items.map(item => {
     const [state, setState] = useState();
   });
   ```

3. **Don't forget cleanup**
   ```typescript
   // ✅ GOOD
   useFocusEffect(() => {
     const sub = service.subscribe();
     return () => sub.unsubscribe(); // Cleanup
   }, []);
   ```

---

## Summary

**Most Used Hooks:**
- `useExpoRoute` - Navigation and route params
- `usePagination` - List data with pagination
- `useLocalStorage` - Persistent state
- `useFocusEffect` - Screen focus lifecycle
- `usePromise` - Async operations with loading state

**Hook Categories:**
- **Navigation:** `useExpoRoute`
- **Data:** `usePagination`, `usePromise`
- **Storage:** `useLocalStorage`
- **Lifecycle:** `useFocusEffect`, `useWillMount`
- **Auth:** `useGoogleAuth`
- **Utility:** `useForceUpdate`

---

**Note:** All hooks follow React Hooks rules. Refer to [React Hooks documentation](https://react.dev/reference/react) for fundamentals.
