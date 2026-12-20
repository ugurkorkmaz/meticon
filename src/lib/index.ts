import type { HTMLAttributes } from "svelte/elements";

export { default as Icon } from "./Icon.svelte";
export { default as Symbol } from "./Symbol.svelte";

export type IconType = "filled" | "outlined" | "round" | "sharp" | "two-tone";

export type SymbolVariant = "outlined" | "rounded" | "sharp";

export interface IconProps extends Omit<HTMLAttributes<HTMLElement>, "class" | "style"> {
  /** The name of the Material Icon to display. */
  name: string;
  /** The style of the Material Icon. Defaults to `"filled"`. */
  type?: IconType;
  /** Additional CSS classes to apply to the icon element. */
  class?: string;
  /** Inline CSS styles to apply to the icon element. */
  style?: string;
  /** Icon size as a number (pixels) or any CSS length. Defaults to `24px`. */
  size?: number | string;
}

export interface SymbolProps extends Omit<HTMLAttributes<HTMLElement>, "class" | "style"> {
  /** The name of the Material Symbol to display. */
  name: string;
  /** The style of the Material Symbol. Defaults to `"outlined"`. */
  variant?: SymbolVariant;
  /** Whether to use the filled variant of the symbol. Defaults to `false`. */
  fill?: boolean;
  /** Additional CSS classes to apply to the icon element. */
  class?: string;
  /** Inline CSS styles to apply to the icon element. */
  style?: string;
  /** Icon size as a number (pixels) or any CSS length. Defaults to `24px`. */
  size?: number | string;
}
