<template>
  <q-page class="dark-page text-white q-pb-xl">
    <section class="hero-header flex flex-center text-center q-pa-xl relative-position">
      <div class="grid-overlay"></div>
      <div class="z-2 max-w-800">
        <q-chip outline color="purple-4" class="q-mb-md text-weight-bold" icon="devices">
          DIGITAL PRESENCE
        </q-chip>
        <h1 class="text-h2 text-weight-bolder q-my-sm">
          Website <span class="gradient-text-purple">Development</span>
        </h1>
        <p class="text-grey-4 text-subtitle1 q-my-lg">
          Crafting lightning-fast, highly converting, and visually stunning web experiences tailored for modern audiences.
        </p>
      </div>
    </section>

    <section class="container-width q-px-md q-mt-xl">
      <div class="row q-col-gutter-lg justify-center">
        <div v-for="(feature, index) in webFeatures" :key="index" class="col-12 col-md-4">
          <q-card class="dark-card q-pa-xl text-center full-height">
            <div class="icon-box purple-glow mx-auto q-mb-lg">
              <q-icon :name="feature.icon" size="md" color="purple-4" />
            </div>
            <h3 class="text-h6 text-weight-bold q-mt-none q-mb-sm">{{ feature.title }}</h3>
            <p class="text-grey-5 text-body2">{{ feature.desc }}</p>
          </q-card>
        </div>
      </div>
    </section>
  </q-page>
</template>

<script>
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'WebsiteDevelopmentPage',
  setup() {
    const webFeatures = [
      { title: 'Responsive Design', icon: 'phone_iphone', desc: 'Flawless UI/UX across desktops, tablets, and mobile devices.' },
      { title: 'SEO Optimized', icon: 'speed', desc: 'Built with core web vitals in mind to rank higher on search engines.' },
      { title: 'Secure & Scalable', icon: 'security', desc: 'Protected against vulnerabilities, ready to handle massive traffic spikes.' }
    ]
    return { webFeatures }
  }
})
</script>

<style scoped>
.dark-page { background-color: #050b14; font-family: 'Roboto', sans-serif; min-height: 100vh; }
.container-width { max-width: 1200px; margin: 0 auto; }
.max-w-800 { max-width: 800px; margin: 0 auto; }
.z-2 { z-index: 2; position: relative; }
.hero-header { min-height: 40vh; border-bottom: 1px dashed rgba(171, 71, 188, 0.2); }
.grid-overlay { position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: radial-gradient(circle at center, rgba(171, 71, 188, 0.05) 0%, transparent 70%); z-index: 1; }
.gradient-text-purple { background: linear-gradient(90deg, #e040fb 0%, #ab47bc 50%, #8e24aa 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.dark-card { background: #091322; border: 1px solid rgba(171, 71, 188, 0.15); border-radius: 16px; transition: all 0.4s; }
.dark-card:hover { transform: translateY(-5px); border-color: rgba(171, 71, 188, 0.6); box-shadow: 0 10px 30px rgba(171, 71, 188, 0.15); }
.icon-box { width: 60px; height: 60px; border-radius: 16px; display: flex; align-items: center; justify-content: center; }
.mx-auto { margin-left: auto; margin-right: auto; }
.purple-glow { background: rgba(171, 71, 188, 0.05); border: 1px solid rgba(171, 71, 188, 0.3); }
</style>
