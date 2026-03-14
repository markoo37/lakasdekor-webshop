<script setup lang="ts">
// Placeholder for Cart. Replace with cart logic later.
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16 xl:px-8">
    <h1 class="text-2xl font-semibold tracking-tight text-stone-900 md:text-3xl">
      Cart
    </h1>
    <p class="mt-4 text-stone-600">
      Your cart is empty. Add products from the Products page.
    </p>
    <NuxtLink
      to="/products"
      class="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-stone-900 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-stone-700 focus:outline-none focus:ring-2 focus:ring-stone-500 focus:ring-offset-2"
    >
      Browse products
    </NuxtLink>
  </div>
</template>
