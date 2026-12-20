<script lang="ts">
  import { Icon, Symbol as MaterialSymbol, type IconType, type SymbolVariant } from "#lib";

  const ogImage =
    "https://opengraph.githubassets.com/a974346ea8702243b4e5892f20f0017ccf0072fac3962c6ba39ed85bbdd9da5e/ugurkorkmaz/meticon";

  const iconNames = [
    "home",
    "search",
    "settings",
    "favorite",
    "star",
    "person",
    "account_circle",
    "notifications",
    "mail",
    "delete",
    "edit",
    "add",
    "close",
    "check",
    "menu",
    "arrow_back",
    "arrow_forward",
    "expand_more",
    "expand_less",
    "shopping_cart",
    "lock",
    "visibility",
    "file_download",
    "file_upload",
    "share",
    "refresh",
    "date_range",
    "schedule",
    "folder",
    "description",
    "image",
    "play_arrow",
    "pause",
    "volume_up",
    "wifi",
    "bluetooth",
    "battery_full",
    "location_on",
    "map",
    "phone",
    "email",
    "chat",
    "send",
    "thumb_up",
    "bookmark",
    "flag",
    "info",
    "warning",
    "error",
    "help",
    "language",
    "code",
    "build",
    "tune",
    "palette",
    "school",
    "work",
    "pets",
    "flight",
    "restaurant",
    "directions_car",
    "local_shipping",
    "credit_card",
    "trending_up",
    "list",
    "print",
    "save",
    "favorite_border",
    "delete_forever",
    "security",
    "account_balance",
    "shopping_bag",
    "light_mode",
    "dark_mode",
    "terminal",
    "bug_report",
    "calendar_month",
    "payments",
    "bar_chart",
    "pie_chart",
    "rocket_launch",
    "auto_awesome",
    "grid_view",
    "content_copy",
    "more_vert",
    "filter_list",
    "sort",
    "logout",
    "login",
    "cloud",
    "download",
    "upload",
    "attach_file",
    "link",
    "mic",
    "camera_alt",
    "video_call",
    "headphones",
    "computer",
    "watch",
    "tablet",
    "smartphone",
    "tv",
    "gamepad",
    "key",
    "verified",
    "shield",
    "bolt",
    "eco",
    "local_fire_department",
    "water_drop",
    "sunny",
    "nightlight",
    "umbrella",
    "beach_access"
  ];

  const iconTypes: { value: IconType; label: string }[] = [
    { value: "filled", label: "Filled" },
    { value: "outlined", label: "Outlined" },
    { value: "round", label: "Round" },
    { value: "sharp", label: "Sharp" },
    { value: "two-tone", label: "Two Tone" }
  ];

  const symbolVariants: { value: SymbolVariant; label: string }[] = [
    { value: "outlined", label: "Outlined" },
    { value: "rounded", label: "Rounded" },
    { value: "sharp", label: "Sharp" }
  ];

  let query = $state("");
  let iconType = $state<IconType>("filled");
  let variant = $state<SymbolVariant>("outlined");
  let fill = $state(false);
  let symbolSize = $state(32);
  let copied = $state("");

  let filtered = $derived.by(() => {
    const q = query.trim().toLowerCase().replaceAll(" ", "_");
    return q ? iconNames.filter((name) => name.includes(q)) : iconNames;
  });

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      copied = text;
      setTimeout(() => {
        if (copied === text) copied = "";
      }, 1500);
    } catch {
      // Clipboard may be unavailable in insecure contexts.
    }
  }

  const iconSnippet = (name: string) => `<Icon name="${name}" type="${iconType}" />`;
  const symbolSnippet = (name: string) =>
    `<Symbol name="${name}" variant="${variant}"${fill ? " fill" : ""} size={${symbolSize}} />`;
</script>

<svelte:head>
  <title>Meticon</title>
  <meta name="twitter:image:src" content={ogImage} />
  <meta name="twitter:site" content="@ugurkorkmaz" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta
    name="twitter:title"
    content="ugurkorkmaz/meticon: A Google Material icon library for Svelte"
  />
  <meta
    name="twitter:description"
    content="A Google Material icon library for Svelte. Contribute to ugurkorkmaz/meticon development by creating an account on GitHub."
  />
  <meta property="og:image" content={ogImage} />
  <meta
    property="og:image:alt"
    content="A Google Material icon library for Svelte. Contribute to ugurkorkmaz/meticon development by creating an account on GitHub."
  />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="600" />
  <meta property="og:site_name" content="Meticon" />
  <meta property="og:type" content="object" />
  <meta
    property="og:title"
    content="ugurkorkmaz/meticon: A Google Material icon library for Svelte"
  />
  <meta property="og:url" content="https://meticon.ugurkorkmaz.net" />
  <meta
    property="og:description"
    content="A Google Material icon library for Svelte. Contribute to ugurkorkmaz/meticon development by creating an account on GitHub."
  />
</svelte:head>

<main>
  <header>
    <h1>Meticon</h1>
    <p>A Google Material icon library for Svelte 5</p>
    <a
      href="https://github.com/ugurkorkmaz/meticon"
      class="github"
      aria-label="Star ugurkorkmaz/meticon on GitHub"
    >
      <Icon name="star" class="star" />
      Star on GitHub
    </a>
  </header>

  <div class="toolbar">
    <input type="search" placeholder="Search icons…" bind:value={query} aria-label="Search icons" />
  </div>

  <section>
    <div class="section-head">
      <h2>Material Icons</h2>
      <div class="segmented" role="group" aria-label="Icon style">
        {#each iconTypes as item (item.value)}
          <button
            class={{ active: iconType === item.value }}
            onclick={() => (iconType = item.value)}
          >
            {item.label}
          </button>
        {/each}
      </div>
    </div>
    <p class="hint">Click an icon to copy its snippet.</p>
    <div class="grid">
      {#each filtered as name (name)}
        <button class="card" title={iconSnippet(name)} onclick={() => copy(iconSnippet(name))}>
          <Icon {name} type={iconType} size={32} />
          <span>{copied === iconSnippet(name) ? "Copied!" : name}</span>
        </button>
      {/each}
    </div>
  </section>

  <section>
    <div class="section-head">
      <h2>Material Symbols</h2>
      <div class="symbol-controls">
        <div class="segmented" role="group" aria-label="Symbol style">
          {#each symbolVariants as item (item.value)}
            <button
              class={{ active: variant === item.value }}
              onclick={() => (variant = item.value)}
            >
              {item.label}
            </button>
          {/each}
        </div>
        <label><input type="checkbox" bind:checked={fill} /> Fill</label>
        <label>
          Size
          <input type="range" min="20" max="48" bind:value={symbolSize} />
        </label>
      </div>
    </div>
    <p class="hint">Weight 400 with variable fill. Click an icon to copy its snippet.</p>
    <div class="grid">
      {#each filtered as name (name)}
        <button class="card" title={symbolSnippet(name)} onclick={() => copy(symbolSnippet(name))}>
          <MaterialSymbol {name} {variant} {fill} size={symbolSize} />
          <span>{copied === symbolSnippet(name) ? "Copied!" : name}</span>
        </button>
      {/each}
    </div>
  </section>

  {#if filtered.length === 0}
    <p class="empty">No icons found for “{query}”.</p>
  {/if}
</main>

<style>
  :global(*) {
    box-sizing: border-box;
  }
  :global(body) {
    margin: 0;
    font-family:
      system-ui,
      -apple-system,
      "Segoe UI",
      Roboto,
      sans-serif;
    background: #f8fafc;
    color: #0f172a;
  }
  main {
    max-width: 1080px;
    margin: 0 auto;
    padding: 3rem 1.25rem 4rem;
  }
  header {
    text-align: center;
    margin-bottom: 2rem;
  }
  h1 {
    font-size: clamp(2.25rem, 6vw, 3.25rem);
    margin: 0;
    letter-spacing: -0.03em;
  }
  header p {
    color: #64748b;
    margin: 0.5rem 0 1.25rem;
  }
  .github {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.6rem 1rem;
    border-radius: 0.5rem;
    background: #0f172a;
    color: #fff;
    text-decoration: none;
    font-weight: 500;
  }
  .github:hover {
    background: #334155;
  }
  .github :global(.star) {
    color: #fde047;
  }
  .toolbar {
    display: flex;
    justify-content: center;
    margin-bottom: 1rem;
  }
  .toolbar input {
    width: min(100%, 420px);
    padding: 0.7rem 1rem;
    border: 1px solid #cbd5e1;
    border-radius: 0.6rem;
    font: inherit;
    background: #fff;
  }
  section {
    margin-top: 2.5rem;
  }
  .section-head {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
  }
  h2 {
    margin: 0;
    font-size: 1.4rem;
  }
  .segmented {
    display: inline-flex;
    flex-wrap: wrap;
    gap: 0.25rem;
    padding: 0.25rem;
    background: #e2e8f0;
    border-radius: 0.6rem;
  }
  .segmented button {
    border: 0;
    background: transparent;
    padding: 0.4rem 0.7rem;
    border-radius: 0.4rem;
    font: inherit;
    font-size: 0.875rem;
    color: #475569;
    cursor: pointer;
  }
  .segmented button.active {
    background: #fff;
    color: #0f172a;
    box-shadow: 0 1px 2px rgb(15 23 42 / 0.12);
  }
  .symbol-controls {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.75rem;
    font-size: 0.875rem;
    color: #475569;
  }
  .symbol-controls label {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
  }
  .symbol-controls input[type="range"] {
    width: 90px;
    accent-color: #0f172a;
  }
  .symbol-controls input[type="checkbox"] {
    accent-color: #0f172a;
  }
  .hint {
    color: #64748b;
    font-size: 0.875rem;
    margin: 0.5rem 0 1rem;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
    gap: 0.6rem;
  }
  .card {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    min-height: 92px;
    padding: 0.85rem 0.5rem;
    border: 1px solid #e2e8f0;
    border-radius: 0.7rem;
    background: #fff;
    color: #334155;
    font: inherit;
    cursor: pointer;
    transition:
      border-color 0.15s,
      box-shadow 0.15s,
      transform 0.15s;
  }
  .card:hover {
    border-color: #94a3b8;
    box-shadow: 0 4px 12px rgb(15 23 42 / 0.08);
    transform: translateY(-1px);
  }
  .card span {
    font-size: 0.72rem;
    color: #64748b;
    overflow-wrap: anywhere;
    text-align: center;
    line-height: 1.2;
  }
  .empty {
    text-align: center;
    color: #64748b;
    margin-top: 2rem;
  }
</style>
