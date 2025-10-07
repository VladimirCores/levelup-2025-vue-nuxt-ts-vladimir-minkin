# LevelUp 2025 Vue + Nuxt + TypeScript

A modern Vue 3 project powered by **Bun** runtime for blazing fast development and build performance.

## 🚀 Features

- **Vue 3** - The Progressive JavaScript Framework
- **TypeScript** - Type-safe development
- **Vite** - Lightning fast build tool
- **Vue Router** - Official router for Vue.js
- **Pinia** - Intuitive state management
- **Vitest** - Fast unit testing framework
- **Playwright** - End-to-end testing
- **Storybook** - UI component development and documentation
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Bun** - Ultra-fast JavaScript runtime and package manager

## 🛠 Runtime

This project uses **Bun** as the JavaScript runtime instead of Node.js for improved performance:

- ⚡ Faster package installation
- 🏃‍♂️ Quicker script execution
- 📦 Better memory usage
- 🔧 Built-in bundler, transpiler, and task runner

### Prerequisites

Make sure you have Bun installed:

```bash
# Install Bun (if not already installed)
curl -fsSL https://bun.sh/install | bash

# Verify installation
bun --version
```

## 📋 Project Setup

```bash
# Install dependencies with Bun
bun install
```

## 🏃‍♂️ Development

### Start Development Server

```bash
bun run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
bun run build
```

### Preview Production Build

```bash
bun run preview
```

## 📚 Storybook

### Start Storybook

```bash
bun run storybook
```

Storybook will be available at `http://localhost:6006`

### Build Storybook

```bash
bun run build-storybook
```

### What's in Storybook?

Storybook contains interactive documentation for all UI components:

- **TodoItem** - Todo list item with multiple states
- **ButtonReload** - Reload button component
- And more...

Each component story includes:

- Interactive controls to modify props
- Auto-generated documentation
- Usage examples and code snippets

For more information, see [.storybook/README.md](.storybook/README.md)

## 🧪 Testing

### Run Unit Tests

```bash
bun run test:unit
```

### Run End-to-End Tests

```bash
# Install browsers for the first run
bunx playwright install

# Run E2E tests
bun run test:e2e

# Run tests only on Chromium
bun run test:e2e -- --project=chromium

# Run specific test file
bun run test:e2e -- tests/example.spec.ts

# Run tests in debug mode
bun run test:e2e -- --debug
```

## 🔧 Code Quality

### Linting

```bash
bun run lint
```

### Code Formatting

```bash
bun run format
```

### Type Checking

```bash
bun run type-check
```

## 📝 Available Scripts

| Script                    | Description                       |
| ------------------------- | --------------------------------- |
| `bun run dev`             | Start development server with HMR |
| `bun run build`           | Build for production              |
| `bun run preview`         | Preview production build          |
| `bun run test:unit`       | Run unit tests                    |
| `bun run test:e2e`        | Run end-to-end tests              |
| `bun run type-check`      | Run TypeScript type checking      |
| `bun run lint`            | Lint and fix code                 |
| `bun run format`          | Format code with Prettier         |
| `bun run check-runtime`   | Verify Bun runtime version        |
| `bun run storybook`       | Start Storybook dev server        |
| `bun run build-storybook` | Build static Storybook            |

## 🏗 Project Structure

```
src/
├── assets/          # Static assets
├── mvc/             # MVC architecture
│   ├── model/       # Data models
│   ├── view/        # Vue components and pages
│   │   ├── components/  # Reusable components
│   │   │   └── *.stories.ts  # Storybook stories
│   │   └── pages/       # Page components
│   └── controller/  # Business logic
├── App.vue          # Root component
└── main.ts          # Application entry point

stories/             # Storybook documentation pages
├── Welcome.mdx
└── ComponentTemplate.stories.ts.example
```

## 🔧 Configuration Files

- `bunfig.toml` - Bun configuration
- `vite.config.ts` - Vite build configuration
- `vitest.config.ts` - Vitest testing configuration
- `playwright.config.ts` - Playwright E2E testing
- `eslint.config.ts` - ESLint configuration
- `tsconfig.json` - TypeScript configuration

## 🌟 IDE Setup

### Recommended

[Visual Studio Code](https://code.visualstudio.com/) with the following extensions:

- [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) - Vue 3 support
- [TypeScript Vue Plugin](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin)
- [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)
- [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)

**Important**: Disable Vetur if you have it installed, as it conflicts with Volar.

## 📚 Learn More

- [Vue 3 Documentation](https://vuejs.org/)
- [Vite Documentation](https://vitejs.dev/)
- [Bun Documentation](https://bun.sh/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Pinia Documentation](https://pinia.vuejs.org/)
- [Vue Router Documentation](https://router.vuejs.org/)
- [Vitest Documentation](https://vitest.dev/)
- [Playwright Documentation](https://playwright.dev/)
- [Storybook Documentation](https://storybook.js.org/)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is private and proprietary.
