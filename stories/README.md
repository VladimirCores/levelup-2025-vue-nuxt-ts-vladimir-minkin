# Stories Folder

This folder contains documentation and example stories for Storybook.

## Location

This folder is at the **root level** of the project (not inside `src/`). This keeps documentation and examples separate from the application source code.

## Contents

- `Welcome.mdx` - Introduction page that appears in Storybook UI
- `ComponentTemplate.stories.ts.example` - Template file for creating new stories

## Purpose

The `stories/` folder is for:

- **Documentation pages** (`.mdx` files) that provide guides and examples
- **Example stories** that demonstrate patterns and best practices
- **Templates** for developers to copy when creating new stories

## Component Stories

Component-specific stories should be **co-located** with their components in `src/`:

```
src/mvc/view/components/
├── TodoItem.vue
├── TodoItem.stories.ts       ← Story file next to component
└── buttons/
    ├── ButtonReload.vue
    └── ButtonReload.stories.ts ← Story file next to component
```

## Creating New Documentation

To add new documentation pages:

1. Create a `.mdx` file in this folder
2. Add frontmatter with title:
   ```mdx
   import { Meta } from '@storybook/blocks'

   <Meta title="Category/PageName" />

   # Your Content Here
   ```
3. The page will automatically appear in Storybook sidebar

## Creating Component Stories

Don't create component stories in this folder. Instead:

1. Navigate to your component's directory
2. Create `ComponentName.stories.ts` next to your component
3. Use the template in `ComponentTemplate.stories.ts.example`

## Configuration

The Storybook configuration in `.storybook/main.ts` includes:

```typescript
stories: [
  '../src/**/*.mdx',              // MDX files in src
  '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)',  // Component stories
  '../stories/**/*.mdx',          // Documentation in this folder
]
```

## Resources

- [Storybook MDX Documentation](https://storybook.js.org/docs/vue/writing-docs/mdx)
- [Component Story Format](https://storybook.js.org/docs/vue/api/csf)
- Project documentation: `.storybook/README.md`
