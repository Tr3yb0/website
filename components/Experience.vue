<script setup lang="ts">
import { experienceItems } from "~/data/site";
</script>

<template>
  <section id="experience" class="mt-24 scroll-mt-24">
    <p
      class="font-mono text-xs font-medium uppercase tracking-[0.18em] text-forest-400"
    >
      Experience
    </p>
    <h2
      class="mt-3 font-display text-3xl font-medium tracking-tight text-white sm:text-[2rem]"
    >
      Where I’ve worked
    </h2>

    <div class="mt-10 space-y-8">
      <article
        v-for="item in experienceItems"
        :key="item.role"
        class="border-l-2 pl-5"
        :class="item.current ? 'border-forest-400' : 'border-zinc-700'"
      >
        <div class="flex flex-wrap items-center gap-2.5">
          <h3 class="text-lg font-semibold text-white">
            {{ item.role }}
          </h3>
          <span
            v-if="item.current"
            class="rounded-full border border-forest-400/30 bg-forest-400/10 px-2.5 py-0.5 font-mono text-xs text-forest-300"
          >
            Current
          </span>
        </div>
        <p class="mt-0.5 text-sm text-zinc-400">
          <template
            v-for="(company, index) in item.companies"
            :key="company.name"
          >
            <span v-if="index > 0"> · </span>
            <NuxtLink
              v-if="company.url"
              :to="company.url"
              target="_blank"
              rel="noopener noreferrer"
              class="rounded hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              :class="
                company.highlight
                  ? 'font-medium text-forest-400 hover:text-forest-300 focus-visible:outline-forest-400'
                  : 'text-zinc-300 hover:text-white focus-visible:outline-forest-400'
              "
            >
              {{ company.name }}<span class="sr-only"> (opens in new tab)</span>
            </NuxtLink>
            <span v-else>{{ company.name }}</span>
          </template>
        </p>
        <p class="mt-3 max-w-2xl leading-7 text-zinc-300">
          {{ item.description }}
        </p>
      </article>
    </div>

    <section class="mt-10 border-t border-forest-400/25 pt-8">
      <h3 class="font-display text-2xl font-medium tracking-tight text-white">
        Before software
      </h3>
      <div class="mt-4 max-w-2xl space-y-4 leading-7 text-zinc-300">
        <p>
          I’ve never had a particularly linear career. I’ve found that a lot of
          what looks like luck comes from being present, paying attention, and
          being willing to follow an opportunity when it appears.
        </p>
        <p>
          As a sommelier, I learned to ask the right questions, listen closely,
          build trust, and make a complex subject approachable. As a Building
          Information Modeling (BIM) manager, I helped teams adapt to an industry
          undergoing significant technological change.
        </p>
        <p>
          Both experiences shaped how I work today. I’m still drawn to unfamiliar
          problems, curious about how people work, and interested in where
          technology can make a difference.
        </p>
      </div>
    </section>
  </section>
</template>
