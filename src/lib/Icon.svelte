<script lang="ts">
  import "@fontsource/material-icons/400.css";
  import "@fontsource/material-icons-outlined/400.css";
  import "@fontsource/material-icons-round/400.css";
  import "@fontsource/material-icons-sharp/400.css";
  import "@fontsource/material-icons-two-tone/400.css";
  import type { IconProps } from "./index";

  let {
    name,
    type = "filled",
    size,
    class: className = "",
    style = "",
    ...rest
  }: IconProps = $props();

  let labelled = $derived(
    rest["aria-label"] !== undefined || rest["aria-labelledby"] !== undefined
  );

  let computedStyle = $derived(
    `${
      size !== undefined ? `font-size: ${typeof size === "number" ? `${size}px` : size};` : ""
    }${style}`
  );
</script>

<i
  translate="no"
  class="select-none material-icons {type} {className}"
  style={computedStyle}
  aria-hidden={labelled ? undefined : "true"}
  {...rest}
>
  {name}
</i>

<style>
  .select-none {
    user-select: none;
  }
  .material-icons {
    font-family: "Material Icons";
    font-weight: normal;
    font-style: normal;
    font-size: 24px; /* Preferred icon size */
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
  .material-icons.filled {
    font-family: "Material Icons";
  }
  .material-icons.outlined {
    font-family: "Material Icons Outlined";
  }
  .material-icons.round {
    font-family: "Material Icons Round";
  }
  .material-icons.sharp {
    font-family: "Material Icons Sharp";
  }
  .material-icons.two-tone {
    font-family: "Material Icons Two Tone";
  }
</style>
