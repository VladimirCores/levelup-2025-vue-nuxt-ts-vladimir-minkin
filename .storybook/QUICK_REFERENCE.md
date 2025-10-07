# Storybook Quick Reference Guide

This guide provides quick copy-paste examples for common Storybook patterns in this Vue 3 project.

## Basic Story Structure

```typescript
import type { Meta, StoryObj } from '@storybook/vue3';
import MyComponent from './MyComponent.vue';

const meta: Meta<typeof MyComponent> = {
  title: 'Components/MyComponent',
  component: MyComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof MyComponent>;

export const Default: Story = {
  args: {
    prop1: 'value',
  },
};
```

## Common Control Types

```typescript
argTypes: {
  // Text input
  text: {
    control: 'text',
    description: 'Description here',
  },

  // Boolean checkbox
  disabled: {
    control: 'boolean',
  },

  // Select dropdown
  size: {
    control: 'select',
    options: ['small', 'medium', 'large'],
  },

  // Radio buttons
  variant: {
    control: 'radio',
    options: ['primary', 'secondary'],
  },

  // Number input
  count: {
    control: { type: 'number', min: 0, max: 100, step: 1 },
  },

  // Color picker
  color: {
    control: 'color',
  },

  // Date picker
  date: {
    control: 'date',
  },

  // Range slider
  opacity: {
    control: { type: 'range', min: 0, max: 1, step: 0.1 },
  },

  // Object editor
  config: {
    control: 'object',
  },

  // Array editor
  items: {
    control: 'object',
  },
}
```

## Handling Events (Actions)

```typescript
const meta: Meta<typeof MyComponent> = {
  argTypes: {
    onClick: { action: 'clicked' },
    onSubmit: { action: 'submitted' },
    onChange: { action: 'changed' },
  },
};
```

## Multiple Story Variants

```typescript
export const Default: Story = {
  args: {
    text: 'Default',
  },
};

export const Disabled: Story = {
  args: {
    ...Default.args,
    disabled: true,
  },
};

export const WithIcon: Story = {
  args: {
    ...Default.args,
    icon: 'check',
  },
};
```

## Custom Templates

```typescript
export const CustomLayout: Story = {
  render: (args) => ({
    components: { MyComponent },
    setup() {
      return { args };
    },
    template: `
      <div style="padding: 2rem; background: #f0f0f0;">
        <MyComponent v-bind="args" />
      </div>
    `,
  }),
  args: {
    text: 'Custom',
  },
};
```

## Multiple Instances in One Story

```typescript
export const Variants: Story = {
  render: (args) => ({
    components: { MyComponent },
    setup() {
      return { args };
    },
    template: `
      <div style="display: flex; gap: 1rem;">
        <MyComponent v-bind="args" variant="primary" />
        <MyComponent v-bind="args" variant="secondary" />
        <MyComponent v-bind="args" variant="danger" />
      </div>
    `,
  }),
  args: {
    text: 'Button',
  },
};
```

## With State Management

```typescript
import { ref } from 'vue';

export const Interactive: Story = {
  render: (args) => ({
    components: { MyComponent },
    setup() {
      const count = ref(0);
      const increment = () => count.value++;
      return { args, count, increment };
    },
    template: `
      <div>
        <p>Count: {{ count }}</p>
        <MyComponent v-bind="args" @click="increment" />
      </div>
    `,
  }),
  args: {
    text: 'Click me',
  },
};
```

## Working with Models/Data Objects

```typescript
import { TodoVO } from '@/mvc/model';

const createMockTodo = (overrides?: Partial<TodoVO>): TodoVO => {
  const defaultTodo = new TodoVO('1', 'Task', false, Date.now(), Date.now());
  return Object.assign(defaultTodo, overrides);
};

export const Default: Story = {
  args: {
    item: createMockTodo(),
  },
};

export const Completed: Story = {
  args: {
    item: createMockTodo({ isCompleted: true }),
  },
};
```

## Decorators for Layout

```typescript
const meta: Meta<typeof MyComponent> = {
  decorators: [
    (story) => ({
      components: { story },
      template: '<div style="margin: 3em; max-width: 600px;"><story /></div>',
    }),
  ],
};
```

## Decorators for Dark Mode

```typescript
const meta: Meta<typeof MyComponent> = {
  decorators: [
    (story) => ({
      components: { story },
      template: '<div class="dark-theme"><story /></div>',
    }),
  ],
};
```

## Parameters

```typescript
const meta: Meta<typeof MyComponent> = {
  parameters: {
    layout: 'centered', // 'centered' | 'fullscreen' | 'padded'
    backgrounds: {
      default: 'dark',
      values: [
        { name: 'dark', value: '#333' },
        { name: 'light', value: '#fff' },
      ],
    },
    docs: {
      description: {
        component: 'Detailed description of the component',
      },
    },
  },
};

// Per-story parameters
export const FullWidth: Story = {
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    // ...
  },
};
```

## Interaction Testing

```typescript
import { within, userEvent, expect } from '@storybook/test';

export const ClickTest: Story = {
  args: {
    text: 'Click me',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // Find element
    const button = canvas.getByRole('button');

    // Interact
    await userEvent.click(button);

    // Assert
    expect(button).toHaveTextContent('Click me');
  },
};
```

## Conditional Rendering

```typescript
export const ConditionalContent: Story = {
  render: (args) => ({
    components: { MyComponent },
    setup() {
      return { args };
    },
    template: `
      <div>
        <MyComponent v-bind="args" v-if="args.show" />
        <p v-else>Component is hidden</p>
      </div>
    `,
  }),
  args: {
    show: true,
  },
};
```

## With Slots

```typescript
export const WithSlot: Story = {
  render: (args) => ({
    components: { MyComponent },
    setup() {
      return { args };
    },
    template: `
      <MyComponent v-bind="args">
        <template #header>
          <h2>Custom Header</h2>
        </template>
        <p>Default slot content</p>
        <template #footer>
          <button>Action</button>
        </template>
      </MyComponent>
    `,
  }),
};
```

## Mocking Router for Components Using RouterLink

This project already has a global RouterLink mock in `.storybook/preview.ts`, but you can override it per story:

```typescript
export const WithCustomRouter: Story = {
  decorators: [
    (story) => ({
      components: { story },
      setup() {
        const handleClick = (to: string) => {
          console.log('Navigate to:', to);
        };
        return { handleClick };
      },
      template: '<story />',
    }),
  ],
};
```

## Component Categories

Organize stories by category in the title:

```typescript
// Components category
title: 'Components/MyComponent'

// Buttons subcategory
title: 'Components/Buttons/MyButton'

// Forms subcategory
title: 'Components/Forms/MyInput'

// Pages
title: 'Pages/HomePage'

// Examples
title: 'Examples/Patterns/MyPattern'
```

## Tips

1. **Always use `tags: ['autodocs']`** to enable automatic documentation
2. **Provide descriptions** for all argTypes to improve documentation
3. **Create multiple variants** to show different states
4. **Use actions** to track emitted events
5. **Keep stories simple** - one concept per story
6. **Name stories descriptively** - `export const LoadingState` not `export const Story2`
7. **Reuse args** with spread operator to reduce duplication
8. **Test edge cases** - empty states, long text, disabled states, etc.

## Common Patterns in This Project

### TodoItem Pattern

```typescript
const createMockTodo = (overrides?: Partial<TodoVO>): TodoVO => {
  return Object.assign(
    new TodoVO('1', 'Sample', false, Date.now(), Date.now()),
    overrides
  );
};

export const Loading: Story = {
  args: {
    item: createMockTodo({ isUpdating: true }),
    index: 0,
  },
};
```

### Button Pattern

```typescript
const meta: Meta<typeof ButtonComponent> = {
  argTypes: {
    disabled: { control: 'boolean' },
    onClick: { action: 'clicked' },
  },
};

export const Default: Story = {
  args: { text: 'Click me', disabled: false },
};

export const Disabled: Story = {
  args: { ...Default.args, disabled: true },
};
```

## Resources

- [Storybook Docs](https://storybook.js.org/docs/vue)
- [Vue 3 Guide](https://storybook.js.org/docs/vue/get-started/introduction)
- [Args Documentation](https://storybook.js.org/docs/vue/writing-stories/args)
- [Controls Documentation](https://storybook.js.org/docs/vue/essentials/controls)
