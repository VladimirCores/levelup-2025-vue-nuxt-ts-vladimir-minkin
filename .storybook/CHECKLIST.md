# Storybook Developer Checklist

Use this checklist when creating new stories for components.

## Before Creating a Story

- [ ] Component is stable and ready for documentation
- [ ] Component has clear props and events defined
- [ ] Component follows project conventions
- [ ] You understand the component's use cases

## Creating the Story File

- [ ] Create `.stories.ts` file next to the component
- [ ] Name it `ComponentName.stories.ts` (matches component filename)
- [ ] Import required types: `Meta` and `StoryObj` from `@storybook/vue3`
- [ ] Import the component
- [ ] Import any required models (e.g., `TodoVO`)

## Story Configuration

- [ ] Define the `meta` object with proper typing
- [ ] Set meaningful `title` (e.g., `'Components/Category/ComponentName'`)
- [ ] Add component reference
- [ ] Include `tags: ['autodocs']` for auto-documentation
- [ ] Export `meta` as default

## ArgTypes

- [ ] Define all props in `argTypes`
- [ ] Add control types for each prop (text, boolean, select, etc.)
- [ ] Provide clear descriptions for each prop
- [ ] Add actions for all emitted events
- [ ] Set appropriate control options (min, max, options, etc.)

## Story Variants

Create stories for at least these scenarios:

- [ ] **Default** - Component in its default state
- [ ] **With Data** - Component with realistic data
- [ ] **Empty** - Component with empty/no data
- [ ] **Loading** - Component in loading state (if applicable)
- [ ] **Error** - Component in error state (if applicable)
- [ ] **Disabled** - Component in disabled state (if applicable)
- [ ] **Edge Cases** - Long text, special characters, boundary values

## Story Implementation

- [ ] Use proper TypeScript typing: `type Story = StoryObj<typeof Component>`
- [ ] Define clear story names (e.g., `Default`, `Disabled`, not `Story1`)
- [ ] Provide realistic `args` values
- [ ] Reuse args with spread operator to avoid duplication
- [ ] Add comments for complex stories

## Documentation

- [ ] Add story descriptions using JSDoc comments if needed
- [ ] Ensure prop descriptions are clear and helpful
- [ ] Include usage examples for complex patterns
- [ ] Document any special setup or requirements

## Testing

- [ ] Run Storybook: `bun run storybook`
- [ ] Verify all stories render correctly
- [ ] Test all controls work as expected
- [ ] Check actions log events properly
- [ ] Test responsive behavior (if applicable)
- [ ] Verify documentation is generated correctly

## Code Quality

- [ ] No linting errors: `bun run lint`
- [ ] No TypeScript errors: `bun run type-check`
- [ ] Code follows project formatting standards
- [ ] Remove console.logs and debug code
- [ ] Clean up unused imports

## Special Cases

### Components with Router

- [ ] Verify RouterLink mock works correctly
- [ ] Test navigation actions (should be logged, not actually navigate)
- [ ] Add custom router mock if needed

### Components with Models

- [ ] Create factory function for mock data (e.g., `createMockTodo`)
- [ ] Use proper model constructors
- [ ] Test with different model states

### Components with Slots

- [ ] Create stories showing slot usage
- [ ] Document named slots
- [ ] Provide examples of slot content

### Interactive Components

- [ ] Add interaction tests using `play` function if needed
- [ ] Test user interactions (click, input, etc.)
- [ ] Verify state changes

## Final Review

- [ ] All stories display correctly in Storybook UI
- [ ] Documentation is clear and helpful
- [ ] Controls are intuitive and work properly
- [ ] Actions log appropriate events
- [ ] Component can be understood without reading code
- [ ] Stories cover main use cases
- [ ] No broken references or missing imports

## Example Checklist Usage

```typescript
// ✅ Good: Clear, documented story
export const Default: Story = {
  args: {
    text: 'Sample Text',
    disabled: false,
    variant: 'primary',
  },
}

// ❌ Bad: Unclear, undocumented
export const Story1: Story = {
  args: { t: 'txt' },
}
```

## Quick Reference

- **Story template**: `stories/ComponentTemplate.stories.ts.example`
- **Examples**: `TodoItem.stories.ts`, `ButtonReload.stories.ts`
- **Full guide**: `.storybook/README.md`
- **Quick examples**: `.storybook/QUICK_REFERENCE.md`

## Common Mistakes to Avoid

- ❌ Not adding `tags: ['autodocs']`
- ❌ Using generic story names like `Story1`, `Test`
- ❌ Missing descriptions for props
- ❌ Not testing all controls
- ❌ Hardcoding values instead of using args
- ❌ Not documenting complex patterns
- ❌ Leaving TODO comments in production stories
- ❌ Not handling edge cases (empty, error, loading)
- ❌ Copying stories without updating titles
- ❌ Not testing in actual Storybook UI

## Resources

- Run Storybook: `bun run storybook`
- Build Storybook: `bun run build-storybook`
- Documentation: `.storybook/README.md`
- Quick Reference: `.storybook/QUICK_REFERENCE.md`

---

✨ **Tip**: Review existing stories in the project before creating new ones!
