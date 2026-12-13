<script setup lang="ts">
import { selectedWorkItems } from "~/data/site";
</script>

<template>
  <section id="work" class="mt-24 scroll-mt-24">
    <p
      class="font-mono text-xs font-medium uppercase tracking-[0.18em] text-forest-400"
    >
      Selected work
    </p>
    <h2
      class="mt-3 font-display text-3xl font-medium tracking-tight text-white sm:text-[2rem]"
    >
      What I’ve built
    </h2>

    <div class="mt-8 space-y-6">
      <article
        v-for="item in selectedWorkItems"
        :key="item.title"
        class="rounded-lg border border-zinc-800 bg-forest-900/70 p-5 sm:p-6"
      >
        <p class="font-mono text-xs font-medium uppercase tracking-[0.16em] text-zinc-400">
          <span :class="item.organizationHighlight ? 'text-forest-400' : ''">{{
            item.organization
          }}</span>
          <span> · {{ item.category }}</span>
        </p>
        <h3 class="mt-2.5 text-xl font-semibold text-white">
          {{ item.title }}
        </h3>
        <p
          v-for="(paragraph, index) in item.paragraphs"
          :key="index"
          class="mt-4 max-w-2xl leading-7 text-zinc-300"
        >
          {{ paragraph }}
        </p>
        <div
          v-if="item.links?.length"
          class="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm"
        >
          <NuxtLink
            v-for="link in item.links"
            :key="link.url"
            :to="link.url"
            target="_blank"
            rel="noopener noreferrer"
            class="group inline-flex items-baseline gap-1 rounded font-medium text-forest-400 transition-colors hover:text-forest-300 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-400"
          >
            <span>{{ link.label }}</span>
            <span
              aria-hidden="true"
              class="text-xs transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              >↗</span
            >
            <span class="sr-only"> (opens in new tab)</span>
          </NuxtLink>
        </div>
        <ol
          v-if="item.workflow"
          aria-label="Planning workflow"
          class="mt-6 flex flex-col items-center gap-2 rounded-md border border-forest-400/20 bg-forest-800/40 px-4 py-5 text-sm text-forest-100 sm:flex-row sm:justify-evenly"
        >
          <li
            v-for="(step, index) in item.workflow"
            :key="step"
            class="flex flex-col items-center gap-2 sm:contents"
          >
            <span v-if="index" aria-hidden="true" class="rotate-90 text-forest-400 sm:rotate-0">→</span>
            {{ step }}
          </li>
        </ol>
      </article>
    </div>
  </section>
</template>
