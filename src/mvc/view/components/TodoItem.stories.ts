import type { Meta, StoryObj } from '@storybook/vue3';
import TodoItem from './TodoItem.vue';
import { TodoVO } from '@/mvc/model';

// Create mock TodoVO instances for stories
const createMockTodo = (overrides?: Partial<TodoVO>): TodoVO => {
  const defaultTodo = new TodoVO(
    '1',
    'Sample Todo Item',
    false,
    Date.now(),
    Date.now(),
  );
  return Object.assign(defaultTodo, overrides);
};

const meta: Meta<typeof TodoItem> = {
  title: 'Components/TodoItem',
  component: TodoItem,
  tags: ['autodocs'],
  args: {
    item: createMockTodo({ text: 'Default' }),
    index: 0,
    isEditing: false,
    isReadOnly: false,
  },
  argTypes: {
    index: {
      control: 'number',
      description: 'Index of the todo item in the list',
    },
    isEditing: {
      control: 'boolean',
      description: 'Whether the item is currently being edited',
    },
    isReadOnly: {
      control: 'boolean',
      description: 'Whether the item is in read-only mode',
    },
    onDelete: { action: 'delete' },
    onEdit: { action: 'edit' },
    onCancel: { action: 'cancel' },
    onComplete: { action: 'complete' },
  },
};

export default meta;
type Story = StoryObj<typeof TodoItem>;

export const Default: Story = {
};

export const Completed: Story = {
  args: {
    item: createMockTodo({ isCompleted: true }),
    index: 0,
    isEditing: false,
    isReadOnly: false,
  },
};

export const Editing: Story = {
  args: {
    item: createMockTodo({ isSelected: true }),
    index: 0,
    isEditing: true,
    isReadOnly: false,
  },
};

export const Deleting: Story = {
  args: {
    item: createMockTodo({ isDeleting: true }),
    index: 0,
    isEditing: false,
    isReadOnly: false,
  },
};

export const Updating: Story = {
  args: {
    item: createMockTodo({ isUpdating: true }),
    index: 0,
    isEditing: false,
    isReadOnly: false,
  },
};

export const ReadOnly: Story = {
  args: {
    item: createMockTodo(),
    index: 0,
    isEditing: false,
    isReadOnly: true,
  },
};

export const LongText: Story = {
  args: {
    item: createMockTodo({
      text: 'This is a very long todo item text that demonstrates how the component handles lengthy content and wrapping behavior',
    }),
    index: 0,
    isEditing: false,
    isReadOnly: false,
  },
};

export const CompletedAndReadOnly: Story = {
  args: {
    item: createMockTodo({ isCompleted: true }),
    index: 5,
    isEditing: false,
    isReadOnly: true,
  },
};
