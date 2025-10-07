# Storybook Installation Summary

This document summarizes the Storybook installation for this Vue 3 project.

## Installation Date

Storybook has been successfully installed and configured for Vue 3 component development.

## Installed Packages

The following Storybook packages were installed as dev dependencies:

- `storybook@^8.6.14` - Core Storybook package
- `@storybook/vue3@^8.6.14` - Vue 3 framework integration
- `@storybook/vue3-vite@^8.6.14` - Vite builder for fast HMR
- `@storybook/addon-essentials@^8.6.14` - Essential addons bundle
- `@storybook/addon-interactions@^8.6.14` - Interaction testing
- `@storybook/addon-links@^8.6.14` - Link between stories
- `@storybook/blocks@^8.6.14` - Doc blocks for documentation
- `@storybook/test@^8.6.14` - Testing utilities

## Files Created

### Configuration Files

```
.storybook/
├── main.ts              # Main Storybook configuration
├── preview.ts           # Preview configuration with RouterLink mock
├── README.md            # Comprehensive usage guide
├── QUICK_REFERENCE.md   # Quick reference with examples
├── INSTALLATION.md      # This file
└── CHECKLIST.md         # Developer checklist
```

### Story Files

**Note**: The `stories/` folder is located at the **root of the project** (not in `src/`), keeping documentation separate from application code.

```
stories/                                   # Root-level folder for documentation
├── Welcome.mdx                            # Introduction page
├── ComponentTemplate.stories.ts.example   # Story template
└── README.md                              # Stories folder documentation

src/mvc/view/components/                   # Component stories (co-located)
├── TodoItem.stories.ts                    # TodoItem component stories
└── buttons/
    └── ButtonReload.stories.ts            # ButtonReload component stories
```

### Updated Files

- `package.json` - Added Storybook scripts and dependencies
- `README.md` - Added Storybook documentation section

## Scripts Added

Two new scripts were added to `package.json`:

```json
{
  "scripts": {
    "storybook": "storybook dev -p 6006",
    "build-storybook": "storybook build"
  }
}
```

## Configuration Details

### Main Configuration (`.storybook/main.ts`)

- Story file patterns: `src/**/*.{mdx,stories.ts,stories.tsx,stories.js,stories.jsx}`
- Framework: `@storybook/vue3-vite`
- Addons: essentials, links, interactions
- Autodocs enabled
- Telemetry disabled

### Preview Configuration (`.storybook/preview.ts`)

- Global CSS import: `src/assets/main.css`
- RouterLink mock for components using Vue Router
- Background options: light (#ffffff) and dark (#1a1a1a)
- Controls matchers for colors and dates

## Example Stories

Two example stories were created to demonstrate usage:

1. **TodoItem Stories** - Shows 8 different states:
   - Default
   - Completed
   - Editing
   - Deleting
   - Updating
   - ReadOnly
   - LongText
   - CompletedAndReadOnly

2. **ButtonReload Stories** - Shows 4 variants:
   - Default
   - Disabled
   - TodosList
   - CustomText

## Running Storybook

### Development Mode

```bash
bun run storybook
```

Storybook will start on `http://localhost:6006`

### Build Static Version

```bash
bun run build-storybook
```

Output will be in `storybook-static/` directory (already ignored in `.gitignore`)

## Documentation

Comprehensive documentation has been created:

1. **`.storybook/README.md`** - Complete guide including:
   - Getting started
   - Project structure
   - Writing stories
   - Features configured
   - Best practices
   - Troubleshooting
   - Resources

2. **`.storybook/QUICK_REFERENCE.md`** - Quick reference with copy-paste examples:
   - Basic story structure
   - Common control types
   - Event handling
   - Multiple story variants
   - Custom templates
   - State management
   - Working with models
   - Decorators
   - Parameters
   - Interaction testing
   - Common patterns

3. **`stories/Welcome.mdx`** - Introduction page in Storybook UI

4. **`stories/ComponentTemplate.stories.ts.example`** - Complete template file

## Key Features

### ✅ Vue 3 Support

Full TypeScript support with Vue 3 Component Story Format (CSF 3.0)

### ✅ Vite Integration

Fast HMR and build times using Vite builder

### ✅ Auto Documentation

Automatic documentation generation with `tags: ['autodocs']`

### ✅ Interactive Controls

Controls panel for modifying component props in real-time

### ✅ Actions Logging

Event logging for component interactions

### ✅ Router Mock

Global RouterLink mock for components using Vue Router

### ✅ Multiple Addons

- Controls - Interact with component inputs
- Actions - View component events
- Viewport - Test responsive designs
- Backgrounds - Change background colors
- Toolbars - Access toolbar shortcuts
- Docs - Auto-generated documentation
- Interactions - Test user interactions

## Next Steps

1. Create stories for more components in `src/mvc/view/components/`
2. Add stories for page components in `src/mvc/view/pages/`
3. Document complex interaction patterns
4. Add accessibility testing addon if needed
5. Consider adding visual regression testing

## Troubleshooting

### RouterLink Errors

The global RouterLink mock in `.storybook/preview.ts` should handle most cases. If you need more complex router functionality, see the documentation in `QUICK_REFERENCE.md`.

### Missing Styles

All global styles from `src/assets/main.css` are automatically imported. Component-specific styles should work automatically.

### Type Errors

Ensure imports are correct:

```typescript
import type { Meta, StoryObj } from '@storybook/vue3'
```

## Maintenance

### Updating Storybook

To update Storybook to the latest version:

```bash
bun add -d storybook@latest @storybook/vue3@latest @storybook/vue3-vite@latest @storybook/addon-essentials@latest @storybook/addon-interactions@latest @storybook/addon-links@latest @storybook/blocks@latest @storybook/test@latest
```

Or use the Storybook upgrade command:

```bash
bunx storybook@latest upgrade
```

### Version Compatibility

Current installation uses Storybook 8.6.14 which is compatible with:

- Vue 3.5.x ✓
- Vite 7.x ✓
- TypeScript 5.8.x ✓

## Resources

- [Storybook Documentation](https://storybook.js.org/docs/vue)
- [Vue 3 Integration](https://storybook.js.org/docs/vue/get-started/install)
- [Component Story Format](https://storybook.js.org/docs/vue/api/csf)
- [Writing Stories](https://storybook.js.org/docs/vue/writing-stories/introduction)
- [Storybook Addons](https://storybook.js.org/docs/vue/essentials/introduction)

## Support

For issues or questions:

1. Check `.storybook/README.md` for detailed documentation
2. Check `.storybook/QUICK_REFERENCE.md` for code examples
3. Review example stories in the project
4. Consult official Storybook documentation

---

✨ Storybook installation complete and ready to use!
