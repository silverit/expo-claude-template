Create a new screen component following these patterns:

1. Read docs/PROGRAMMING-PRINCIPLES.md section "Component Architecture"
2. Create container in containers/[ScreenName].tsx with:
   - State using [value, $value] pattern
   - handler object for all functions
   - FormProvider wrapper if has form
   - useFocusEffect for data loading
3. Use gstyles (gs.\*) for all styling
4. Use Show/Show.When for conditionals
5. Import components from components/common

Ask user for: screen name, purpose, has form?, needs API?
