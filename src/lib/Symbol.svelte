<script lang="ts">
  import "@material-symbols/font-400/index.css";
  import type { SymbolProps } from "./index";

  let {
    name,
    variant = "outlined",
    fill = false,
    size,
    class: className = "",
    style = "",
    ...rest
  }: SymbolProps = $props();

  let labelled = $derived(
    rest["aria-label"] !== undefined || rest["aria-labelledby"] !== undefined
  );

  let computedStyle = $derived(
    `${fill ? "font-variation-settings: 'FILL' 1;" : ""}${
      size !== undefined ? `font-size: ${typeof size === "number" ? `${size}px` : size};` : ""
    }${style}`
  );
</script>

<span
  translate="no"
  class="select-none material-symbols-{variant} {className}"
  style={computedStyle}
  aria-hidden={labelled ? undefined : "true"}
  {...rest}
>
  {name}
</span>

<style>
  .select-none {
    user-select: none;
  }
  .material-symbols-outlined,
  .material-symbols-rounded,
  .material-symbols-sharp {
    font-weight: normal;
    font-style: normal;
    font-size: 24px;
    display: inline-block;
    line-height: 1;
    text-transform: none;
    letter-spacing: normal;
    word-wrap: normal;
    white-space: nowrap;
    direction: ltr;
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
    -moz-osx-font-smoothing: grayscale;
    font-feature-settings: "liga";
  }
  .material-symbols-outlined {
    font-family: "Material Symbols Outlined";
  }
  .material-symbols-rounded {
    font-family: "Material Symbols Rounded";
  }
  .material-symbols-sharp {
    font-family: "Material Symbols Sharp";
  }
</style>
