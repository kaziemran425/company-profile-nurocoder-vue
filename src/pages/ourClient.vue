<template>
  <q-page class="dark-page text-white q-pb-xl">
    <section class="hero-header flex flex-center text-center q-pa-xl relative-position">
      <div class="grid-overlay"></div>
      <div class="z-2 max-w-800">
        <q-chip outline color="purple-4" class="q-mb-md text-weight-bold" icon="public">
          GLOBAL NETWORK
        </q-chip>
        <h1 class="text-h2 text-weight-bolder q-my-sm">
          Our <span class="gradient-text-purple">Partners</span>
        </h1>
        <p class="text-grey-4 text-subtitle1 q-my-lg">
          Powering enterprises worldwide. From Saudi Arabia to local conglomerates, trust in our robust digital infrastructure.
        </p>
      </div>
    </section>

    <section class="container-width q-px-md q-mt-xl">
      <div class="row q-col-gutter-lg justify-center items-stretch">
        <div v-for="(client, index) in clients" :key="index" class="col-12 col-sm-6 col-md-4">
          <q-card class="dark-card text-center q-pa-xl full-height flex column justify-center items-center">
            <q-icon :name="client.icon" size="60px" color="grey-7" class="q-mb-md client-icon transition-ease" />
            <div class="text-h6 text-weight-bold q-mt-sm">{{ client.name }}</div>
            <div class="text-purple-4 text-caption text-weight-bold q-mt-xs">{{ client.region }}</div>
          </q-card>
        </div>
      </div>
    </section>
  </q-page>
</template>

<script>
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'OurClientPage',
  setup() {
    const clients = [
      { name: 'Kazi HRM Supplyer Ltd', region: 'Saudi Arabia', icon: 'corporate_fare' },
      { name: 'NSGC General Contracting', region: 'Global', icon: 'engineering' },
      { name: 'CDRP Hospital Management', region: 'Healthcare Sector', icon: 'local_hospital' },
      { name: 'ICSL Cafe & Restaurant', region: 'F&B Sector', icon: 'restaurant' },
      { name: 'SBD Express POS', region: 'Retail Sector', icon: 'point_of_sale' },
      { name: 'Rentivo Management', region: 'Real Estate', icon: 'real_estate_agent' }
    ]
    return { clients }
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
.dark-card { background: #091322; border: 1px solid rgba(171, 71, 188, 0.15); border-radius: 12px; transition: all 0.4s; cursor: pointer; }
.dark-card:hover { transform: translateY(-5px); border-color: rgba(171, 71, 188, 0.6); box-shadow: 0 10px 30px rgba(171, 71, 188, 0.15); }
.dark-card:hover .client-icon { color: #ab47bc !important; transform: scale(1.1); }
.transition-ease { transition: all 0.3s ease; }
</style>
