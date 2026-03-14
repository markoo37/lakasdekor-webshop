<script setup lang="ts">
const { getFeatured } = useMockProducts()
const featured = getFeatured(4)
</script>

<template>
  <div>
    <!-- Hero -->
    <section
      class="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16 xl:px-8 xl:py-24"
      aria-labelledby="hero-heading"
    >
      <div class="max-w-2xl">
        <h1
          id="hero-heading"
          class="text-3xl font-semibold tracking-tight text-stone-900 md:text-4xl xl:text-5xl"
        >
          Modern home decor, made simple
        </h1>
        <p class="mt-4 text-base text-stone-600 md:text-lg">
          Curated pieces for a calm, elegant home. Quality materials and timeless design.
        </p>
        <div class="mt-8">
          <NuxtLink
            to="/products"
            class="inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-xl bg-stone-900 px-6 py-3 text-base font-medium text-white transition-colors hover:bg-stone-700 focus:outline-none focus:ring-2 focus:ring-stone-500 focus:ring-offset-2"
          >
            Shop products
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Featured products -->
    <section
      class="border-t border-stone-200 bg-white"
      aria-labelledby="featured-heading"
    >
      <div class="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16 xl:px-8 xl:py-20">
        <h2
          id="featured-heading"
          class="text-2xl font-semibold tracking-tight text-stone-900 md:text-3xl"
        >
          Featured products
        </h2>
        <p class="mt-2 text-stone-600">
          Handpicked favourites for your space.
        </p>
        <div class="mt-8 md:mt-10">
          <ProductGrid :products="featured" />
        </div>
        <div class="mt-10 text-center md:mt-12">
          <NuxtLink
            to="/products"
            class="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-stone-300 bg-white px-5 py-3 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-50 focus:outline-none focus:ring-2 focus:ring-stone-400 focus:ring-offset-2"
          >
            View all products
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>
