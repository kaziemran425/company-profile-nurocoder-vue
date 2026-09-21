<template>
  <q-page class="dark-page text-white q-pb-xl">
    <section class="hero-header flex flex-center text-center q-pa-xl relative-position">
      <div class="grid-overlay"></div>
      <div class="z-2 max-w-800">
        <q-chip outline color="cyan-13" class="q-mb-md text-weight-bold" icon="terminal">
          ENTERPRISE ARCHITECTURE
        </q-chip>
        <h1 class="text-h2 text-weight-bolder q-my-sm">
          Software <span class="gradient-text">Development</span>
        </h1>
        <p class="text-grey-4 text-subtitle1 q-my-lg">
          We architect scalable SaaS solutions, robust APIs, and intelligent internal tools using Vue 3, Node.js, and multi-tenant database designs.
        </p>
      </div>
    </section>

    <section class="container-width q-px-md q-mt-xl">
      <div class="row q-col-gutter-xl items-center q-mb-xl">
        <div class="col-12 col-md-6">
          <div class="text-overline text-cyan-13 letter-spacing">OUR TECH STACK</div>
          <h2 class="text-h4 text-weight-bold q-my-md">Modernizing Core Systems</h2>
          <p class="text-grey-4 text-body1 q-mb-lg">
            We specialize in single-page applications (SPA) and progressive web apps (PWA) using the Quasar Framework, ensuring native-like performance across all devices.
          </p>
          <div class="row q-gutter-sm">
            <q-chip color="dark" text-color="cyan-13" icon="done">Vue.js 3 & Composition API</q-chip>
            <q-chip color="dark" text-color="cyan-13" icon="done">Quasar Framework</q-chip>
            <q-chip color="dark" text-color="cyan-13" icon="done">Pinia State Management</q-chip>
            <q-chip color="dark" text-color="cyan-13" icon="done">Node.js / Express / NestJS</q-chip>
            <q-chip color="dark" text-color="cyan-13" icon="done">PostgreSQL & Docker</q-chip>
          </div>
        </div>
        <div class="col-12 col-md-6 text-center">
          <div class="code-block-mockup text-left q-pa-md">
            <div class="flex q-gutter-xs q-mb-sm">
              <div class="dot red"></div><div class="dot yellow"></div><div class="dot green"></div>
            </div>
            <pre class="text-cyan-13 text-caption"><code>
import { defineStore } from 'pinia'

export const useSystemStore = defineStore('system', {
  state: () => ({
    status: 'QUANTUM_READY',
    nodesActive: 4,
  }),
  actions: {
    initializeSaaS() {
      this.status = 'DEPLOYED'
    }
  }
})
            </code></pre>
          </div>
        </div>
      </div>
    </section>
  </q-page>
</template>

<script>
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'SoftwareDevelopmentPage'
})
</script>

<style scoped>
.dark-page { background-color: #050b14; font-family: 'Roboto', sans-serif; min-height: 100vh; }
.container-width { max-width: 1200px; margin: 0 auto; }
.max-w-800 { max-width: 800px; margin: 0 auto; }
.z-2 { z-index: 2; position: relative; }
.hero-header { min-height: 50vh; border-bottom: 1px solid rgba(0, 242, 254, 0.1); }
.grid-overlay { position: absolute; top: 0; left: 0; right: 0; bottom: 0; background-image: linear-gradient(rgba(0, 242, 254, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 242, 254, 0.03) 1px, transparent 1px); background-size: 40px 40px; z-index: 1; }
.gradient-text { background: linear-gradient(90deg, #00f2fe 0%, #4facfe 50%, #00c6ff 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.letter-spacing { letter-spacing: 2px; }
.code-block-mockup { background: #030810; border: 1px solid rgba(0, 242, 254, 0.2); border-radius: 8px; font-family: monospace; box-shadow: 0 10px 30px rgba(0,0,0,0.5); }
.dot { width: 10px; height: 10px; border-radius: 50%; display: inline-block; }
.red { background: #ff5f56; } .yellow { background: #ffbd2e; } .green { background: #27c93f; }
</style>
