<template>
  <section id="personal" class="mt-24 scroll-mt-24">
    <p class="font-mono text-xs font-medium uppercase tracking-[0.18em] text-forest-400">
      Personal
    </p>
    <div class="mt-3 flex items-center gap-6 sm:gap-12">
      <div>
        <h2 class="font-display text-3xl font-medium tracking-tight text-white sm:text-[2rem]">
          Outside of work
        </h2>
        <p class="mt-4 leading-7 text-zinc-300">
          I live in Raleigh, North Carolina. When I close the laptop, I like
          to put on a record or pick up my guitar. Lately I’ve been working
          on fingerpicking.
        </p>
      </div>
      <svg viewBox="0 0 120 120" aria-hidden="true" class="hidden w-32 shrink-0 sm:block">
        <circle cx="60" cy="60" r="58" fill="#18181b" stroke="#52525b" />
        <circle v-for="r in [27, 30, 34, 38, 41, 44, 48, 51, 54]" :key="r"
          cx="60" cy="60" :r="r" fill="none" stroke="#3f3f46" />
        <circle cx="60" cy="60" r="22" class="fill-forest-600" />
        <path d="M39 60a21 21 0 0 1 42 0Z" class="fill-forest-300" />
        <circle cx="60" cy="60" r="3" fill="#09090b" />
      </svg>
    </div>
  </section>
</template>
