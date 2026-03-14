<script setup lang="ts">
// Catch-all route: show 404 for any path that doesn't match another page.
definePageMeta({
  layout: 'default',
})
</script>

<template>
  <section
    class="mx-auto flex max-w-7xl flex-col items-center justify-center px-4 py-16 text-center md:px-6 md:py-24 xl:px-8"
    aria-labelledby="not-found-heading"
  >
    <h1
      id="not-found-heading"
      class="text-4xl font-semibold tracking-tight text-stone-900 md:text-5xl"
    >
      Page not found
    </h1>
    <p class="mt-4 max-w-md text-stone-600">
      The page you're looking for doesn't exist or has been moved.
    </p>
    <NuxtLink
      to="/"
      class="mt-8 inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-xl bg-stone-900 px-6 py-3 text-base font-medium text-white transition-colors hover:bg-stone-700 focus:outline-none focus:ring-2 focus:ring-stone-500 focus:ring-offset-2"
    >
      Back to home
    </NuxtLink>
  </section>
</template>
