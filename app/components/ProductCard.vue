<template>
  <article
    class="flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-shadow hover:shadow-md"
  >
    <NuxtLink
      :to="productLink"
      class="block focus:outline-none focus:ring-2 focus:ring-stone-400 focus:ring-offset-2 focus:ring-offset-stone-50"
      :aria-label="`View ${product.name}`"
    >
      <div class="aspect-[4/3] w-full bg-stone-100">
        <img
          :src="product.image_url ?? placeholderImage"
          :alt="product.name"
          class="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
    </NuxtLink>
    <div class="flex flex-1 flex-col p-4 md:p-5">
      <h2 class="text-base font-semibold text-stone-900 md:text-lg">
        <NuxtLink
          :to="productLink"
          class="transition-colors hover:text-stone-600 focus:outline-none focus:ring-2 focus:ring-stone-400 focus:ring-inset"
        >
          {{ product.name }}
        </NuxtLink>
      </h2>
      <p class="mt-1 text-sm text-stone-500">
        {{ formatPrice(product.price) }}
      </p>
      <div class="mt-4 flex-1">
        <NuxtLink
          :to="productLink"
          class="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl bg-stone-900 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-stone-700 focus:outline-none focus:ring-2 focus:ring-stone-500 focus:ring-offset-2"
        >
          View product
        </NuxtLink>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { MockProduct } from '~/types/product'

const props = defineProps<{
  product: MockProduct
}>()

const productLink = computed(() => `/products/${props.product.slug ?? props.product.id}`)

const placeholderImage = 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80'

function formatPrice(price: number) {
  return new Intl.NumberFormat('hu-HU').format(price) + ' Ft'
}
</script>
