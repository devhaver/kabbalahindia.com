// @vitest-environment nuxt

import { mountSuspended } from "@nuxt/test-utils/runtime";
import { describe, expect, it } from "vitest";

import SiteHeader from "../../app/components/SiteHeader.vue";

const links = [
  { label: "Course", href: "/#program" },
  { label: "Teachers", href: "/#teachers" },
  { label: "Watch", href: "/#watch" },
  { label: "FAQ", href: "/#faq" },
  { label: "Lessons", href: "/lessons" },
];

// Attached so window-level listeners (Escape) see events from the button.
const mountHeader = () =>
  mountSuspended(SiteHeader, { attachTo: document.body });

const findToggle = (component: Awaited<ReturnType<typeof mountHeader>>) =>
  component.get("button[aria-controls]");

const findPanel = (component: Awaited<ReturnType<typeof mountHeader>>) =>
  component.get("#mobile-menu");

describe("components/SiteHeader.vue mobile menu", () => {
  it("starts closed with a labelled menu button and a hidden panel", async () => {
    const component = await mountHeader();
    const toggle = findToggle(component);

    expect(toggle.attributes("type")).toBe("button");
    expect(toggle.attributes("aria-expanded")).toBe("false");
    expect(toggle.attributes("aria-controls")).toBe("mobile-menu");
    expect(toggle.attributes("aria-label")).toBe("Open menu");
    expect(findPanel(component).isVisible()).toBe(false);
  });

  it("opens on click, listing every link and flipping the label", async () => {
    const component = await mountHeader();
    const toggle = findToggle(component);

    await toggle.trigger("click");

    const panel = findPanel(component);
    expect(toggle.attributes("aria-expanded")).toBe("true");
    expect(toggle.attributes("aria-label")).toBe("Close menu");
    expect(panel.isVisible()).toBe(true);
    expect(panel.findAll("a").map((a) => a.attributes("href"))).toEqual(
      links.map((l) => l.href),
    );
    expect(panel.findAll("a").map((a) => a.text())).toEqual(
      links.map((l) => l.label),
    );
  });

  it("closes when the button is clicked again", async () => {
    const component = await mountHeader();
    const toggle = findToggle(component);

    await toggle.trigger("click");
    await toggle.trigger("click");

    expect(toggle.attributes("aria-expanded")).toBe("false");
    expect(toggle.attributes("aria-label")).toBe("Open menu");
    expect(findPanel(component).isVisible()).toBe(false);
  });

  it("closes on Escape", async () => {
    const component = await mountHeader();
    const toggle = findToggle(component);

    await toggle.trigger("click");
    await toggle.trigger("keydown", { key: "Escape" });

    expect(toggle.attributes("aria-expanded")).toBe("false");
    expect(findPanel(component).isVisible()).toBe(false);
  });

  it("closes when a panel link is clicked", async () => {
    const component = await mountHeader();
    const toggle = findToggle(component);

    await toggle.trigger("click");
    await findPanel(component).findAll("a")[1]!.trigger("click");

    expect(toggle.attributes("aria-expanded")).toBe("false");
    expect(findPanel(component).isVisible()).toBe(false);
  });
});
