<template>
  <nav
    class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-6 md:py-5 xl:px-8"
    aria-label="Main navigation"
  >
    <!-- Logo / title -->
    <NuxtLink
      to="/"
      class="text-lg font-semibold tracking-tight text-stone-900 transition-opacity hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-stone-400 focus:ring-offset-2 md:text-xl"
    >
      Lakásdekor
    </NuxtLink>

    <!-- Nav links – touch-friendly min height -->
    <ul class="flex items-center gap-1 md:gap-2">
      <li>
        <NuxtLink
          to="/"
          class="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg px-4 py-2 text-sm font-medium text-stone-600 transition-colors hover:bg-stone-100 hover:text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-400 focus:ring-offset-2 md:min-h-[40px] md:min-w-0 md:px-4"
          active-class="!bg-stone-100 !text-stone-900"
        >
          Home
        </NuxtLink>
      </li>
      <li>
        <NuxtLink
          to="/products"
          class="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg px-4 py-2 text-sm font-medium text-stone-600 transition-colors hover:bg-stone-100 hover:text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-400 focus:ring-offset-2 md:min-h-[40px] md:min-w-0 md:px-4"
          active-class="!bg-stone-100 !text-stone-900"
        >
          Products
        </NuxtLink>
      </li>
      <li>
        <NuxtLink
          to="/cart"
          class="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg px-4 py-2 text-sm font-medium text-stone-600 transition-colors hover:bg-stone-100 hover:text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-400 focus:ring-offset-2 md:min-h-[40px] md:min-w-0 md:px-4"
          active-class="!bg-stone-100 !text-stone-900"
        >
          Cart
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
// AppNavbar: logo left, Home / Products / Cart. Mobile-first, responsive.
</script>
