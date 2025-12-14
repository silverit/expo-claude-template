# CLAUDE.md

## Quick Reference

### Commands

- npm start / npm run ios / npm run android

### Core Patterns (one-line each)

- Styling: Use gs utilities (gs.row.center, gs.paddings.md)
- State: [value, $value] = useState()
- Conditional: Use <Show><Show.When isTrue={...}></Show>
- Forms: Wrap with FormProvider, use <Input name="..." />
- Handlers: Organize in handler = { loadData: async () => {}, ... }

### Documentation

- Full patterns: docs/PROGRAMMING-PRINCIPLES.md
- Components: docs/COMPONENTS.md
- Hooks: docs/HOOKS.md
- Styling: docs/STYLING-GUIDE.md
- Animation: docs/ANIMATION-GUIDE.md

**When you need details, ask to read specific doc section.**
