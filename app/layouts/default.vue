<template>
  <div class="flex min-h-screen flex-col bg-stone-50 text-stone-900">
    <header class="sticky top-0 z-10 border-b border-stone-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <AppNavbar />
    </header>

    <main class="flex-1">
      <slot />
    </main>

    <footer class="border-t border-stone-200 bg-white">
      <AppFooter />
    </footer>
  </div>
</template>

<script setup lang="ts">
// Default layout: header (navbar), main content slot, footer
useHead({
  link: [
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap',
    },
  ],
})
</script>
