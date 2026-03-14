<script setup lang="ts">
const { getAll } = useMockProducts()
const products = getAll()
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12 xl:px-8">
    <header class="mb-8 md:mb-10">
      <h1 class="text-2xl font-semibold tracking-tight text-stone-900 md:text-3xl">
        Products
      </h1>
      <p class="mt-2 text-stone-600">
        Browse our collection of home decor pieces.
      </p>
    </header>

    <ProductGrid :products="products" />
  </div>
</template>
