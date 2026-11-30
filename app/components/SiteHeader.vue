<script setup lang="ts">
const links = [
  { label: "Course", href: "/#program" },
  { label: "Teachers", href: "/#teachers" },
  { label: "Watch", href: "/#watch" },
  { label: "FAQ", href: "/#faq" },
  { label: "Lessons", href: "/lessons" },
];

// Transparent over the hero sky on the home page; a translucent mist bar once
// the page moves. Other pages have no hero, so the bar is always solid there.
const route = useRoute();
const { y } = useWindowScroll();
const menuOpen = ref(false);
// The open panel sits under the bar, so the bar must be solid even over the hero.
const solid = computed(
  () => route.path !== "/" || y.value > 8 || menuOpen.value,
);

const header = ref<HTMLElement | null>(null);
const menuButton = ref<HTMLButtonElement | null>(null);
const isDesktop = useMediaQuery("(min-width: 48rem)");

const closeMenu = () => {
  menuOpen.value = false;
};
const closeMenuOnEscape = () => {
  if (!menuOpen.value) return;
  closeMenu();
  menuButton.value?.focus();
};

onKeyStroke("Escape", closeMenuOnEscape);
watch(() => route.fullPath, closeMenu);
watch(isDesktop, (desktop) => {
  if (desktop) closeMenu();
});
onClickOutside(header, closeMenu);
</script>

<template>
  <header
    ref="header"
    class="fixed inset-x-0 top-0 z-40 w-full border-b transition-colors"
    :class="
      solid
        ? 'bg-mist-50/85 border-mist-200 backdrop-blur-md'
        : 'border-transparent'
    "
  >
    <div
      class="mx-auto flex h-14 max-w-[71.875rem] items-center justify-between gap-2 px-5 md:gap-4 md:px-6"
    >
      <NuxtLink
        to="/#top"
        class="font-display-en text-indigo-500 inline-flex min-h-11 items-center gap-1.5 rounded-sm text-base min-[390px]:gap-2 min-[390px]:text-[1.1875rem] leading-none whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500 md:text-[1.375rem]"
      >
        <KaiMark class="size-7 min-[390px]:size-[1.875rem] md:size-9" />
        <span
          class="leading-[1.1] max-[22.5rem]:sr-only min-[30rem]:leading-none"
        >
          Kabbalah Academy
          <span class="block min-[30rem]:inline">India</span>
        </span>
      </NuxtLink>
      <nav
        aria-label="Primary"
        class="ml-auto flex items-center gap-[1.875rem]"
      >
        <NuxtLink
          v-for="l in links"
          :key="l.href"
          :to="l.href"
          class="font-body-en text-indigo-500 hidden rounded-sm text-[0.9375rem] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500 md:inline"
        >
          {{ l.label }}
        </NuxtLink>
        <NuxtLink
          to="/#signup"
          class="bg-saffron-500 hover:bg-saffron-600 text-charcoal-800 font-body-en inline-flex min-h-11 items-center rounded-full px-3.5 text-sm md:px-[1.125rem] font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
        >
          Join free
        </NuxtLink>
      </nav>
      <button
        ref="menuButton"
        type="button"
        class="text-indigo-500 -mr-2 inline-flex size-11 items-center justify-center shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 md:hidden"
        :aria-expanded="menuOpen"
        aria-controls="mobile-menu"
        :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
        @click="menuOpen = !menuOpen"
      >
        <UIcon
          :name="menuOpen ? 'i-lucide-x' : 'i-lucide-menu'"
          class="size-5"
        />
      </button>
    </div>
    <nav
      v-show="menuOpen"
      id="mobile-menu"
      aria-label="Mobile"
      class="bg-mist-50/95 border-mist-200 flex flex-col border-b px-5 pb-3 backdrop-blur-md md:hidden"
    >
      <NuxtLink
        v-for="l in links"
        :key="l.href"
        :to="l.href"
        class="font-body-en text-indigo-500 flex min-h-12 items-center rounded-sm text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
        @click="closeMenu"
      >
        {{ l.label }}
      </NuxtLink>
    </nav>
  </header>
</template>
