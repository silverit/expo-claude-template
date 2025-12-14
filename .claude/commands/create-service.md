Create API service layer:

1. Check EXPO_PUBLIC_BACKEND_TYPE in .env
2. If supabase: create in services/graphql/[resource].ts
   - Use gql, query, mutate from utils/graphql
   - Follow pattern in docs/PROGRAMMING-PRINCIPLES.md section 9.1
3. If strapi: create in services/rest/[resource].ts
   - Use apiClient from utils/api/client
   - Follow REST pattern

Ask user for: resource name, operations needed (find, create, update, delete)
