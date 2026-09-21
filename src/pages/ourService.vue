<template>
  <q-page class="dark-page text-white q-pb-xl">
    <section class="hero-header flex flex-center text-center q-pa-xl relative-position">
      <div class="grid-overlay"></div>
      <div class="z-2 max-w-800">
        <q-chip outline color="cyan-13" class="q-mb-md text-weight-bold" icon="hub">
          SERVICE ECOSYSTEM
        </q-chip>
        <h1 class="text-h2 text-weight-bolder q-my-sm">
          Comprehensive <span class="gradient-text">Solutions</span>
        </h1>
        <p class="text-grey-4 text-subtitle1 q-my-lg">
          Explore our full suite of digital services designed to scale your operations from ground zero to enterprise dominance.
        </p>
      </div>
    </section>

    <section class="container-width q-px-md q-mt-xl">
      <q-tabs
        v-model="tab"
        dense
        class="text-grey-5 custom-tabs q-mb-xl"
        active-color="cyan-13"
        indicator-color="cyan-13"
        align="center"
        narrow-indicator
      >
        <q-tab name="software" icon="code" label="Software" />
        <q-tab name="web" icon="language" label="Web" />
        <q-tab name="marketing" icon="campaign" label="Marketing" />
      </q-tabs>

      <q-tab-panels v-model="tab" animated class="bg-transparent">
        <!-- Software Panel -->
        <q-tab-panel name="software" class="q-pa-none">
          <div class="row q-col-gutter-lg justify-center">
            <div v-for="(srv, i) in softwareServices" :key="i" class="col-12 col-md-4">
              <q-card class="dark-card q-pa-lg full-height">
                <q-icon :name="srv.icon" size="md" color="cyan-13" class="q-mb-md" />
                <h3 class="text-h6 text-weight-bold q-mt-none q-mb-sm">{{ srv.title }}</h3>
                <p class="text-grey-5 text-body2">{{ srv.desc }}</p>
                <q-btn flat color="cyan-13" label="View Details" to="/software-development" class="q-px-none q-mt-sm" />
              </q-card>
            </div>
          </div>
        </q-tab-panel>

        <!-- Web Panel -->
        <q-tab-panel name="web" class="q-pa-none">
          <div class="row q-col-gutter-lg justify-center">
            <div v-for="(srv, i) in webServices" :key="i" class="col-12 col-md-4">
              <q-card class="dark-card q-pa-lg full-height">
                <q-icon :name="srv.icon" size="md" color="purple-4" class="q-mb-md" />
                <h3 class="text-h6 text-weight-bold q-mt-none q-mb-sm">{{ srv.title }}</h3>
                <p class="text-grey-5 text-body2">{{ srv.desc }}</p>
                <q-btn flat color="purple-4" label="View Details" to="/website-development" class="q-px-none q-mt-sm" />
              </q-card>
            </div>
          </div>
        </q-tab-panel>

        <!-- Marketing Panel -->
        <q-tab-panel name="marketing" class="q-pa-none">
          <div class="row q-col-gutter-lg justify-center">
            <div class="col-12 col-md-6">
              <q-card class="dark-card q-pa-lg full-height text-center">
                <q-icon name="show_chart" size="xl" color="cyan-13" class="q-mb-md" />
                <h3 class="text-h5 text-weight-bold q-mt-none q-mb-md">Digital Marketing</h3>
                <p class="text-grey-5 text-body1 q-mb-lg">Omnichannel brand scaling, SEO, and targeted ad campaigns.</p>
                <q-btn outline color="cyan-13" label="Explore Marketing" to="/digital-marketing" />
              </q-card>
            </div>
            <div class="col-12 col-md-6">
              <q-card class="dark-card q-pa-lg full-height text-center">
                <q-icon name="business_center" size="xl" color="purple-4" class="q-mb-md" />
                <h3 class="text-h5 text-weight-bold q-mt-none q-mb-md">Business Development</h3>
                <p class="text-grey-5 text-body1 q-mb-lg">Strategic IT consulting for aggressive market growth and B2B expansion.</p>
                <q-btn outline color="purple-4" label="Explore Business" to="/digital-business" />
              </q-card>
            </div>
          </div>
        </q-tab-panel>
      </q-tab-panels>
    </section>
  </q-page>
</template>

<script>
import { defineComponent, ref } from 'vue'

export default defineComponent({
  name: 'OurServicePage',
  setup() {
    const tab = ref('software')

    const softwareServices = [
      { title: 'SaaS Platforms', icon: 'cloud', desc: 'Multi-tenant cloud applications built with Vue 3, Pinia, and robust backends.' },
      { title: 'WMS & Inventory', icon: 'inventory', desc: 'Warehouse management systems handling supply chains and real-time stock.' },
      { title: 'AI Integration', icon: 'psychology', desc: 'Embedded AI features like document verification and automated chatbots.' }
    ]

    const webServices = [
      { title: 'Corporate Websites', icon: 'domain', desc: 'High-performance, SEO-optimized business profiles.' },
      { title: 'E-Commerce Portals', icon: 'shopping_bag', desc: 'Subscription-based and multi-vendor online stores.' },
      { title: 'Custom Web Apps', icon: 'web', desc: 'Responsive PWAs using Quasar framework for cross-platform utility.' }
    ]

    return { tab, softwareServices, webServices }
  }
})
</script>

<style scoped>
.dark-page { background-color: #050b14; font-family: 'Roboto', sans-serif; min-height: 100vh; }
.container-width { max-width: 1200px; margin: 0 auto; }
.max-w-800 { max-width: 800px; margin: 0 auto; }
.z-2 { z-index: 2; position: relative; }
.hero-header { min-height: 40vh; border-bottom: 1px solid rgba(0, 242, 254, 0.1); }
.grid-overlay { position: absolute; top: 0; left: 0; right: 0; bottom: 0; background-image: linear-gradient(rgba(0, 242, 254, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 242, 254, 0.03) 1px, transparent 1px); background-size: 40px 40px; z-index: 1; }
.gradient-text { background: linear-gradient(90deg, #00f2fe 0%, #4facfe 50%, #00c6ff 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.dark-card { background: #091322; border: 1px solid rgba(0, 242, 254, 0.15); border-radius: 12px; transition: all 0.3s; }
.dark-card:hover { transform: translateY(-5px); border-color: rgba(0, 242, 254, 0.5); box-shadow: 0 10px 20px rgba(0, 242, 254, 0.15); }
.custom-tabs { border-bottom: 1px solid rgba(255,255,255,0.1); }
</style>
