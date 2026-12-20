Svelte Material Icon Component
==============================

This component allows you to easily display Material Icons and Material Symbols in your Svelte app.

> Requires Svelte 5.

Installation
------------

You can install this component using npm:

```bash
npm install meticon
```

Usage
-----

Import the components and use them in your Svelte template:

```svelte
<script lang="ts">
  import { Icon, Symbol } from "meticon";
</script>

<Icon name="person" type="filled" class="text-blue-500" style="font-size: 32px;" />

<Symbol name="home" variant="rounded" fill size={32} />
```

### `Icon` props

- `name` (required): The name of the Material Icon to display.
- `type` (optional): The style of the Material Icon. Can be one of `"filled"`, `"outlined"`, `"round"`, `"sharp"`, or `"two-tone"`. Defaults to `"filled"`.
- `size` (optional): Icon size as a number (pixels) or any CSS length. Defaults to `24px`.
- `class` (optional): A string of additional CSS classes to apply to the icon element.
- `style` (optional): A string of inline CSS styles to apply to the icon element.

### `Symbol` props

- `name` (required): The name of the Material Symbol to display.
- `variant` (optional): The style of the Material Symbol. Can be one of `"outlined"`, `"rounded"`, or `"sharp"`. Defaults to `"outlined"`.
- `fill` (optional): Whether to use the filled variant of the symbol. Defaults to `false`.
- `size` (optional): Icon size as a number (pixels) or any CSS length. Defaults to `24px`.
- `class` (optional): A string of additional CSS classes to apply to the icon element.
- `style` (optional): A string of inline CSS styles to apply to the icon element.

Both components forward any extra HTML attributes (such as `id`, `data-*` and ARIA attributes) to the rendered element. Icons are hidden from screen readers by default (`aria-hidden="true"`); pass `aria-label` or `aria-labelledby` to expose them as meaningful icons.

The `IconType`, `IconProps`, `SymbolVariant` and `SymbolProps` TypeScript types are also exported from the package.

### Fonts

The icon fonts are bundled from the `@fontsource/material-icons*` and `@material-symbols/font-400` packages, so no CDN request is made at runtime. Only `woff2` files are referenced (supported by all modern browsers), so builds emit eight font files instead of sixteen. `Icon` loads all five Material Icons styles; `Symbol` loads Material Symbols at weight 400 with the variable `FILL` axis. If you need other Material Symbols axes (weight, grade, optical size), load the variable font yourself and override `font-variation-settings`.

Styling
-------

You can customize the styling of the icons with Tailwind CSS utility classes, custom CSS classes, or inline styles through the `class` and `style` props.

Development
-----------

```bash
pnpm install
pnpm dev      # demo page
pnpm check    # svelte-check
pnpm test     # unit tests
pnpm lint     # prettier + eslint
pnpm build    # demo site + package (dist/)
```

Releases are staged for npm from the `Publish` GitHub Actions workflow when a GitHub release is published. Add an `NPM_TOKEN` repository secret before publishing. After the workflow finishes, approve the staged version with 2FA on npmjs.com or by running `npm stage approve <stage-id>`.
