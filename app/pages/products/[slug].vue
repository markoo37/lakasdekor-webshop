<script setup lang="ts">
const route = useRoute()
const slug = computed(() => route.params.slug as string)
const { getAll } = useMockProducts()

const product = computed(() => getAll().find(p => p.slug === slug.value))

function formatPrice(price: number) {
  return new Intl.NumberFormat('hu-HU').format(price) + ' Ft'
}
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12 xl:px-8">
    <template v-if="product">
      <NuxtLink
        to="/products"
        class="mb-6 inline-block text-sm font-medium text-stone-600 transition-colors hover:text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-400 focus:ring-offset-2"
      >
        ← Back to products
      </NuxtLink>
      <article class="grid gap-8 md:grid-cols-2 md:gap-12">
        <div class="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-stone-100">
          <img
            :src="product.image_url ?? 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80'"
            :alt="product.name"
            class="h-full w-full object-cover"
          />
        </div>
        <div>
          <h1 class="text-2xl font-semibold tracking-tight text-stone-900 md:text-3xl">
            {{ product.name }}
          </h1>
          <p class="mt-4 text-xl text-stone-700">
            {{ formatPrice(product.price) }}
          </p>
          <p v-if="product.description" class="mt-6 text-stone-600">
            {{ product.description }}
          </p>
          <div class="mt-8">
            <button
              type="button"
              class="inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-xl bg-stone-900 px-6 py-3 text-base font-medium text-white transition-colors hover:bg-stone-700 focus:outline-none focus:ring-2 focus:ring-stone-500 focus:ring-offset-2"
            >
              Add to cart
            </button>
          </div>
        </div>
      </article>
    </template>
    <div v-else class="py-12 text-center">
      <p class="text-stone-600">Product not found.</p>
      <NuxtLink to="/products" class="mt-4 inline-block text-stone-900 underline">
        View all products
      </NuxtLink>
    </div>
  </div>
</template>
