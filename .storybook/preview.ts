import type { Preview } from '@storybook/vue3';
import { setup } from '@storybook/vue3';
import '../src/assets/main.css';
import '@unocss/reset/tailwind.css';
import 'uno.css';

// Mock Vue Router for components that use RouterLink
setup((app) => {
  app.component('RouterLink', {
    props: ['to'],
    template: '<a :href="to"><slot /></a>',
  });
});

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'light',
      values: [
        {
          name: 'light',
          value: '#ffffff',
        },
        {
          name: 'dark',
          value: '#1a1a1a',
        },
      ],
    },
  },
};

export default preview;
