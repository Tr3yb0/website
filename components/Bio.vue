<script setup lang="ts">
import { siteConfig } from "~/data/site";
</script>

<template>
  <section id="top" class="scroll-mt-24">
    <p
      class="font-mono text-xs font-medium uppercase leading-5 tracking-[0.18em] text-forest-400"
    >
      <span class="text-zinc-200">{{ siteConfig.name }}</span> ·
      {{ siteConfig.role }} ·
      <span class="text-forest-400">{{ siteConfig.company }}</span>
    </p>
    <h1
      class="mt-5 max-w-2xl text-balance font-display text-4xl font-medium leading-[1.12] tracking-tight text-white sm:text-5xl"
    >
      Taking technical products from idea to launch.
    </h1>
    <p class="mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
      I’m Trey. My work draws on my experience in software engineering and
      developer relations. At
      <NuxtLink
        :to="siteConfig.companyUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="rounded font-medium text-forest-400 transition-colors hover:text-forest-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-400"
      >
        {{ siteConfig.company
        }}<span class="sr-only"> (opens in new tab)</span></NuxtLink
      >, I work with customers, product managers, and engineers to take new
      products from the first conversation to a live integration. Then I help
      the team make the next launch easier.
    </p>

    <div class="mt-8 flex flex-wrap gap-3">
      <NuxtLink
        to="/#work"
        class="rounded bg-forest-600 ring-1 ring-inset ring-forest-400/40 px-5 py-3 font-medium text-white transition-colors hover:bg-forest-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-400"
      >
        Selected work
      </NuxtLink>
      <NuxtLink
        :to="siteConfig.linkedinUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="group inline-flex items-center gap-1.5 rounded border border-zinc-700 px-5 py-3 font-medium text-zinc-100 transition-colors hover:border-zinc-500 hover:bg-forest-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-400"
      >
        <span>LinkedIn</span>
        <span
          aria-hidden="true"
          class="text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-200"
          >↗</span
        >
        <span class="sr-only"> (opens in new tab)</span>
      </NuxtLink>
    </div>
  </section>
</template>
