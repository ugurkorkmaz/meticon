import { render } from "svelte/server";
import { describe, expect, it } from "vitest";
import { Icon, Symbol as MaterialSymbol } from "../src/lib/index";

describe("Icon", () => {
  it("renders a decorative filled icon by default", () => {
    const { body } = render(Icon, { props: { name: "person" } });
    expect(body).toContain("material-icons filled");
    expect(body).toContain(">person</i>");
    expect(body).toContain('aria-hidden="true"');
  });

  it("forwards props, size, style and accessibility attributes", () => {
    const { body } = render(Icon, {
      props: {
        name: "home",
        type: "outlined",
        size: 32,
        class: "accent",
        style: "color: red;",
        "aria-label": "Home",
        "data-testid": "home-icon"
      }
    });
    expect(body).toContain("material-icons outlined accent");
    expect(body).toContain("font-size: 32px;color: red;");
    expect(body).toContain('aria-label="Home"');
    expect(body).toContain('data-testid="home-icon"');
    expect(body).not.toContain('aria-hidden="true"');
  });
});

describe("Symbol", () => {
  it("renders a decorative outlined symbol by default", () => {
    const { body } = render(MaterialSymbol, { props: { name: "search" } });
    expect(body).toContain("material-symbols-outlined");
    expect(body).toContain(">search</span>");
    expect(body).toContain('aria-hidden="true"');
  });

  it("supports variant, fill, size and forwarded props", () => {
    const { body } = render(MaterialSymbol, {
      props: {
        name: "home",
        variant: "rounded",
        fill: true,
        size: "2rem",
        "aria-label": "Home"
      }
    });
    expect(body).toContain("material-symbols-rounded");
    expect(body).toContain("font-variation-settings: 'FILL' 1;font-size: 2rem;");
    expect(body).toContain('aria-label="Home"');
    expect(body).not.toContain('aria-hidden="true"');
  });
});
