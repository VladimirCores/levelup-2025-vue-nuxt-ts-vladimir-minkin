import type { Meta, StoryObj } from '@storybook/vue3';
import ButtonReload from './ButtonReload.vue';

const meta: Meta<typeof ButtonReload> = {
  title: 'Components/Buttons/ButtonReload',
  component: ButtonReload,
  tags: ['autodocs'],
  argTypes: {
    text: {
      control: 'text',
      description: 'Text to display in the button',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the button is disabled',
    },
    onReload: { action: 'reload' },
  },
};

export default meta;
type Story = StoryObj<typeof ButtonReload>;

export const Default: Story = {
  args: {
    text: 'Data',
    disabled: false,
  },
};

export const Disabled: Story = {
  args: {
    text: 'Data',
    disabled: true,
  },
};

export const TodosList: Story = {
  args: {
    text: 'Todos List',
    disabled: false,
  },
};

export const CustomText: Story = {
  args: {
    text: 'Custom Content',
    disabled: false,
  },
};
