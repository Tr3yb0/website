<script setup lang="ts">
import { speakingItems, type SpeakingItem } from "~/data/site";

const writingStyle = "border-forest-400/25 bg-forest-400/10 text-forest-300";
const formatStyles: Record<SpeakingItem["format"], string> = {
  Article: writingStyle,
  Articles: writingStyle,
  Talk: "border-sky-300/20 bg-sky-300/5 text-sky-200",
  Demo: "border-amber-300/20 bg-amber-300/5 text-amber-200",
  Podcast: "border-violet-300/20 bg-violet-300/5 text-violet-200",
  Advisory: "border-stone-300/20 bg-stone-300/5 text-stone-300",
};
</script>

<template>
  <section id="speaking" class="mt-24 scroll-mt-24">
    <p
      class="font-mono text-xs font-medium uppercase tracking-[0.18em] text-forest-400"
    >
      Elsewhere
    </p>
    <h2
      class="mt-3 font-display text-3xl font-medium tracking-tight text-white sm:text-[2rem]"
    >
      Speaking &amp; writing
    </h2>

    <ul class="mt-8 divide-y divide-zinc-800/80 border-y border-zinc-800/80">
      <li
        v-for="item in speakingItems"
        :key="item.title"
        class="flex flex-col gap-2 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
      >
        <div class="min-w-0">
          <NuxtLink
            v-if="item.url"
            :to="item.url"
            target="_blank"
            rel="noopener noreferrer"
            class="group inline-flex items-baseline gap-1.5 rounded font-medium text-zinc-200 transition-colors hover:text-forest-300 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-400"
          >
            <span>{{ item.title }}</span>
            <span
              aria-hidden="true"
              class="text-xs transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              >↗</span
            >
            <span class="sr-only"> (opens in new tab)</span>
          </NuxtLink>
          <span v-else class="font-medium text-white">{{ item.title }}</span>
          <p class="mt-1 text-sm text-zinc-400">
            {{ item.source }}
          </p>
        </div>

        <span
          class="w-fit shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-xs"
          :class="formatStyles[item.format]"
        >
          {{ item.format }}
        </span>
      </li>
    </ul>
  </section>
</template>
