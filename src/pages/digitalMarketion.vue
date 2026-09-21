<template>
  <q-page class="dark-page text-white q-pb-xl relative-position overflow-hidden">
    <!-- HERO SECTION -->
    <section class="hero-header flex flex-center text-center q-pa-xl relative-position">
      <!-- Background Tech Grid / Radial -->
      <div class="grid-overlay"></div>

      <div class="z-2 max-w-800 q-px-md">
        <q-chip outline color="purple-4" class="q-mb-lg text-weight-bold floating-anim shadow-purple-sm bg-dark-transparent" icon="campaign">
          AUDIENCE ACQUISITION
        </q-chip>

        <h1 class="text-h2 text-weight-bolder q-my-sm">
          Digital <span class="gradient-text-purple">Marketing</span>
        </h1>

        <p class="text-grey-4 text-subtitle1 q-mt-lg q-mb-xl line-height-relaxed max-w-700 mx-auto">
          Data-driven advertising, programmatic media buying, and advanced SEO architectures designed for aggressive brand scaling and maximum ROI.
        </p>

        <q-btn
          unelevated
          color="purple-4"
          text-color="white"
          label="LAUNCH CAMPAIGN"
          icon-right="rocket_launch"
          to="/contact-us"
          class="action-btn text-weight-bold hover-glow-purple shadow-purple"
          size="lg"
        />
      </div>
    </section>

    <!-- CORE CAPABILITIES SECTION -->
    <section class="container-width q-px-md q-mt-xl">
      <div class="text-center q-mb-xl">
        <div class="text-overline text-purple-4 letter-spacing">STRATEGIC PIPELINES</div>
        <h2 class="text-h3 text-weight-bold q-mt-sm">Acquisition Channels</h2>
        <div class="glow-divider mx-auto q-mt-md"></div>
      </div>

      <div class="row q-col-gutter-xl justify-center">
        <div v-for="(item, index) in marketingServices" :key="index" class="col-12 col-md-4">
          <q-card class="dark-card glass-card text-center q-pa-xl full-height flex column items-center feature-card">
            <div class="icon-box purple-glow q-mb-lg pulse-fast">
              <q-icon :name="item.icon" size="xl" color="purple-4" class="service-icon" />
            </div>
            <h3 class="text-h5 text-weight-bold q-mb-md text-white">{{ item.title }}</h3>
            <p class="text-grey-5 text-body1 line-height-relaxed q-mb-none">{{ item.desc }}</p>
          </q-card>
        </div>
      </div>
    </section>

    <!-- CALL TO ACTION (CTA) SECTION -->
    <section class="container-width q-px-md q-mt-xl q-pt-xl">
      <div class="relative-position flex flex-center column z-2 glass-panel q-pa-xl mx-auto text-center">
        <div class="icon-box cyan-glow style-xl q-mb-lg pulse-fast-cyan">
          <q-icon name="insights" size="40px" color="cyan-13" />
        </div>

        <h2 class="text-h3 text-weight-bolder text-white q-mb-sm">Ready to Dominate?</h2>
        <p class="text-body1 text-grey-4 q-mb-xl max-w-700">
          Turn raw data into actionable intelligence and raw traffic into active consumers. Let our team build your high-conversion marketing machine.
        </p>

        <q-btn
          outline
          color="cyan-13"
          label="INITIALIZE STRATEGY"
          icon-right="arrow_forward"
          to="/contact-us"
          class="action-btn text-weight-bolder hover-glow-cyan"
          size="lg"
        />
      </div>
    </section>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'

const marketingServices = ref([
  {
    title: 'Global SEO Architecture',
    icon: 'travel_explore',
    desc: 'Technical SEO optimization ensuring high geospatial ranking across search engines to capture high-intent organic traffic.'
  },
  {
    title: 'Programmatic Ads',
    icon: 'ads_click',
    desc: 'AI-driven ad placements across Google, Meta, and exclusive partner networks for maximum Return on Ad Spend (ROAS).'
  },
  {
    title: 'Conversion Optimization',
    icon: 'insights',
    desc: 'Rigorous A/B testing, heatmapping, and user behavior analysis to turn raw traffic into loyal, active consumers.'
  }
])
</script>

<style scoped>
/* BASE STYLES */
.dark-page {
  background-color: #050b14;
  font-family: 'Roboto', sans-serif;
  min-height: 100vh;
}
.container-width { max-width: 1200px; margin: 0 auto; }
.max-w-800 { max-width: 800px; margin: 0 auto; }
.max-w-700 { max-width: 700px; margin: 0 auto; }
.mx-auto { margin-left: auto; margin-right: auto; }
.z-2 { z-index: 2; position: relative; }
.line-height-relaxed { line-height: 1.7; }
.letter-spacing { letter-spacing: 2px; }

/* BACKGROUND GRID & HERO */
.hero-header {
  min-height: 60vh;
  border-bottom: 1px dashed rgba(171, 71, 188, 0.2);
}
.grid-overlay {
  position: absolute; top: 0; left: 0; right: 0; bottom: 0;
  background: radial-gradient(circle at center, rgba(171, 71, 188, 0.08) 0%, transparent 70%);
  z-index: 1;
}
.bg-dark-transparent {
  background: rgba(5, 11, 20, 0.6);
  backdrop-filter: blur(4px);
}

/* GRADIENTS & GLOWS */
.gradient-text-purple {
  background: linear-gradient(90deg, #e040fb 0%, #ab47bc 50%, #8e24aa 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.glow-divider {
  width: 60px;
  height: 4px;
  background: #ab47bc;
  border-radius: 2px;
  box-shadow: 0 0 15px rgba(171, 71, 188, 0.6);
}
.shadow-purple { box-shadow: 0 0 20px rgba(171, 71, 188, 0.4); }
.shadow-purple-sm { box-shadow: 0 0 10px rgba(171, 71, 188, 0.2); }

/* CARDS & GLASSMORPHISM */
.dark-card {
  background: #091322;
  border: 1px solid rgba(171, 71, 188, 0.15);
  border-radius: 20px;
  transition: all 0.4s ease;
}
.glass-card {
  background: rgba(9, 19, 34, 0.6);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}
.glass-panel {
  background: rgba(9, 19, 34, 0.7);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(0, 242, 254, 0.25);
  border-radius: 24px;
  box-shadow: 0 25px 50px rgba(0,0,0,0.6);
  width: 100%;
}

/* CARD HOVER EFFECTS */
.feature-card:hover {
  transform: translateY(-8px);
  border-color: rgba(171, 71, 188, 0.6);
  box-shadow: 0 15px 35px rgba(171, 71, 188, 0.2);
  background: linear-gradient(145deg, #091322 0%, #060510 100%);
}
.feature-card:hover .service-icon {
  transform: scale(1.15);
  transition: all 0.3s ease;
}

/* ICON BOXES */
.icon-box {
  width: 80px; height: 80px;
  border-radius: 50%; display: flex;
  align-items: center; justify-content: center;
}
.icon-box.style-xl { width: 80px; height: 80px; border-radius: 50%; }
.purple-glow {
  background: rgba(171, 71, 188, 0.05);
  border: 2px solid rgba(171, 71, 188, 0.3);
  box-shadow: 0 0 20px rgba(171, 71, 188, 0.2);
}
.cyan-glow {
  background: rgba(0, 242, 254, 0.05);
  border: 2px solid rgba(0, 242, 254, 0.3);
  box-shadow: 0 0 20px rgba(0, 242, 254, 0.2);
}

/* BUTTONS */
.action-btn {
  border-radius: 8px;
  padding: 12px 32px;
  transition: all 0.3s ease;
}
.hover-glow-purple:hover {
  box-shadow: 0 0 30px rgba(171, 71, 188, 0.7);
  transform: translateY(-2px);
}
.hover-glow-cyan:hover {
  background: rgba(0, 242, 254, 0.1) !important;
  box-shadow: 0 0 30px rgba(0, 242, 254, 0.6);
  transform: translateY(-2px);
}

/* ANIMATIONS */
.floating-anim {
  animation: float 4s ease-in-out infinite;
}
@keyframes float {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
  100% { transform: translateY(0px); }
}

.pulse-fast { animation: pulse-purple 2s infinite; }
@keyframes pulse-purple {
  0% { box-shadow: 0 0 0 0 rgba(171, 71, 188, 0.5); }
  70% { box-shadow: 0 0 0 20px rgba(171, 71, 188, 0); }
  100% { box-shadow: 0 0 0 0 rgba(171, 71, 188, 0); }
}

.pulse-fast-cyan { animation: pulse-cyan 2s infinite; }
@keyframes pulse-cyan {
  0% { box-shadow: 0 0 0 0 rgba(0, 242, 254, 0.5); }
  70% { box-shadow: 0 0 0 20px rgba(0, 242, 254, 0); }
  100% { box-shadow: 0 0 0 0 rgba(0, 242, 254, 0); }
}
</style>
