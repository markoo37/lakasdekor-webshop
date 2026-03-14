<template>
  <ul
    class="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 xl:grid-cols-4 xl:gap-8"
    role="list"
  >
    <li v-for="product in products" :key="product.id">
      <ProductCard :product="product" />
    </li>
  </ul>
</template>

<script setup lang="ts">
import type { MockProduct } from '~/types/product'

defineProps<{
  products: MockProduct[]
}>()
</script>
