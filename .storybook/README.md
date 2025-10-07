# Storybook for Vue 3 Project

This project uses Storybook for developing and documenting Vue 3 components in isolation.

## Getting Started

### Running Storybook

To start Storybook in development mode:

```bash
bun run storybook
```

This will start Storybook on `http://localhost:6006`

### Building Storybook

To build a static version of Storybook for deployment:

```bash
bun run build-storybook
```

The output will be in the `storybook-static` directory.

## Project Structure

```
.storybook/
├── main.ts          # Main Storybook configuration
├── preview.ts       # Preview configuration and global decorators
└── README.md        # This file

stories/
└── **/*.mdx         # Documentation stories

src/
└── **/*.stories.ts  # Story files (co-located with components)
```

## Writing Stories

Stories are written using the Component Story Format (CSF 3.0). Here's a basic example:

```typescript
import type { Meta, StoryObj } from '@storybook/vue3'
import MyComponent from './MyComponent.vue'

const meta: Meta<typeof MyComponent> = {
  title: 'Components/MyComponent',
  component: MyComponent,
  tags: ['autodocs'],
  argTypes: {
    // Define your controls here
    propName: {
      control: 'text',
      description: 'Description of the prop',
    },
  },
}

export default meta
type Story = StoryObj<typeof MyComponent>

export const Default: Story = {
  args: {
    propName: 'default value',
  },
}

export const AnotherVariant: Story = {
  args: {
    propName: 'another value',
  },
}
```

## Features Configured

### Addons

- **@storybook/addon-essentials**: Includes controls, actions, viewport, backgrounds, toolbars, and more
- **@storybook/addon-interactions**: For testing user interactions
- **@storybook/addon-links**: For linking between stories

### Framework

- **@storybook/vue3-vite**: Vue 3 with Vite builder for fast HMR

### Global Configuration

#### Styles

All global styles from `src/assets/main.css` are automatically imported in Storybook.

#### Router Mock

Components using `RouterLink` will work in Storybook thanks to a mock implementation in `preview.ts`.

#### Backgrounds

Two default backgrounds are configured:

- Light: `#ffffff`
- Dark: `#1a1a1a`

## Best Practices

1. **Co-locate stories**: Keep story files next to their components (e.g., `Button.vue` and `Button.stories.ts`)

2. **Use autodocs**: Add `tags: ['autodocs']` to generate automatic documentation

3. **Define argTypes**: Provide clear descriptions and appropriate controls for all props

4. **Create multiple variants**: Show different states and use cases of your component

5. **Use actions**: Leverage Storybook actions to test and document component events

## Examples

Check out these example stories in the project:

- `src/mvc/view/components/TodoItem.stories.ts` - Complex component with multiple states
- `src/mvc/view/components/buttons/ButtonReload.stories.ts` - Simple button component
- `stories/Welcome.mdx` - Introduction/documentation page
- `stories/ComponentTemplate.stories.ts.example` - Story template

## Troubleshooting

### Router-related errors

If you see errors about `RouterLink` or `useRouter`, make sure the mock in `preview.ts` is properly configured.

### Missing styles

If components don't look right, verify that all necessary CSS files are imported in `preview.ts`.

### Type errors

Make sure `@storybook/vue3` types are properly imported in your story files.

## Resources

- [Storybook Documentation](https://storybook.js.org/docs/vue/get-started/introduction)
- [Vue 3 Integration Guide](https://storybook.js.org/docs/vue/get-started/install)
- [Component Story Format](https://storybook.js.org/docs/vue/api/csf)
- [Writing Stories](https://storybook.js.org/docs/vue/writing-stories/introduction)
