<template>
  <footer class="mx-auto w-full max-w-7xl px-4 py-8 md:px-6 md:py-10 xl:px-8">
    <div class="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
      <p class="text-sm text-stone-500">
        &copy; {{ new Date().getFullYear() }} Lakásdekor. University project.
      </p>
      <ul class="flex flex-wrap gap-4" aria-label="Footer links">
        <li>
          <NuxtLink
            to="/"
            class="text-sm text-stone-500 transition-colors hover:text-stone-700 focus:outline-none focus:ring-2 focus:ring-stone-400 focus:ring-offset-2"
          >
            Home
          </NuxtLink>
        </li>
        <li>
          <NuxtLink
            to="/products"
            class="text-sm text-stone-500 transition-colors hover:text-stone-700 focus:outline-none focus:ring-2 focus:ring-stone-400 focus:ring-offset-2"
          >
            Products
          </NuxtLink>
        </li>
      </ul>
    </div>
  </footer>
</template>

<script setup lang="ts">
// AppFooter: copyright and quick links. Semantic footer, responsive.
</script>
