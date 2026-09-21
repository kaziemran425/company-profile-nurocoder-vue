<template>
  <q-page class="dark-page text-white q-pb-xl relative-position overflow-hidden">
    <!-- HERO SECTION -->
    <section class="hero-header flex flex-center text-center q-pa-xl relative-position">
      <div class="grid-overlay"></div>

      <div class="z-2 max-w-800 q-px-md">
        <q-chip outline color="cyan-13" class="q-mb-lg text-weight-bold floating-anim shadow-cyan-sm bg-dark-transparent" icon="trending_up">
          GROWTH & STRATEGY
        </q-chip>

        <h1 class="text-h2 text-weight-bolder q-my-sm">
          Business <span class="gradient-text">Development</span>
        </h1>

        <p class="text-grey-4 text-subtitle1 q-mt-lg q-mb-xl line-height-relaxed max-w-700 mx-auto">
          Strategic IT consulting and market expansion frameworks. We don't just build software; we architect ecosystems designed to accelerate your enterprise growth globally.
        </p>

        <q-btn
          unelevated
          color="cyan-13"
          text-color="dark"
          label="SCHEDULE STRATEGY CALL"
          icon-right="call_made"
          to="/contact-us"
          class="action-btn text-weight-bold hover-glow shadow-cyan"
          size="lg"
        />
      </div>
    </section>

    <!-- CORE CAPABILITIES SECTION -->
    <section class="container-width q-px-md q-mt-xl">
      <div class="text-center q-mb-xl">
        <div class="text-overline text-cyan-13 letter-spacing">OUR EXPERTISE</div>
        <h2 class="text-h3 text-weight-bold q-mt-sm">Core Capabilities</h2>
        <div class="glow-divider mx-auto q-mt-md"></div>
      </div>

      <div class="row q-col-gutter-xl justify-center">
        <div v-for="(service, index) in services" :key="index" class="col-12 col-sm-6 col-md-4">
          <q-card class="dark-card glass-card q-pa-xl full-height flex column items-start feature-card">
            <div class="icon-box cyan-glow q-mb-lg">
              <q-icon :name="service.icon" size="lg" color="cyan-13" class="service-icon" />
            </div>
            <h3 class="text-h5 text-weight-bold q-mb-sm text-white">{{ service.title }}</h3>
            <p class="text-grey-5 text-body1 line-height-relaxed q-mb-none">{{ service.desc }}</p>
          </q-card>
        </div>
      </div>
    </section>

    <!-- CALL TO ACTION (CTA) SECTION -->
    <section class="container-width q-px-md q-mt-xl q-pt-xl">
      <div class="relative-position flex flex-center column z-2 glass-panel q-pa-xl mx-auto text-center">
        <div class="icon-box purple-glow style-xl q-mb-lg pulse-fast">
          <q-icon name="rocket_launch" size="40px" color="purple-4" />
        </div>

        <h2 class="text-h3 text-weight-bolder text-white q-mb-sm">Ready to Scale?</h2>
        <p class="text-body1 text-grey-4 q-mb-xl max-w-700">
          Let’s discuss how our strategic frameworks and digital architectures can optimize your operations and dominate your market.
        </p>

        <q-btn
          outline
          color="purple-4"
          label="INITIALIZE CONTACT"
          icon-right="arrow_forward"
          to="/contact-us"
          class="action-btn text-weight-bolder hover-glow-purple"
          size="lg"
        />
      </div>
    </section>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'

const services = ref([
  {
    title: 'Market Expansion',
    icon: 'public',
    desc: 'Data-driven strategies to penetrate new markets, analyze competitor landscapes, and scale your operations globally with confidence.'
  },
  {
    title: 'Strategic Partnerships',
    icon: 'handshake',
    desc: 'Building high-value corporate networks and B2B channels to create sustainable, long-term revenue streams.'
  },
  {
    title: 'Process Optimization',
    icon: 'account_tree',
    desc: 'Streamlining internal workflows with smart automation and AI integration to drastically reduce operational costs.'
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

/* BACKGROUND GRID */
.hero-header {
  min-height: 60vh;
  border-bottom: 1px solid rgba(0, 242, 254, 0.1);
}
.grid-overlay {
  position: absolute; top: 0; left: 0; right: 0; bottom: 0;
  background-image: linear-gradient(rgba(0, 242, 254, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 242, 254, 0.03) 1px, transparent 1px);
  background-size: 40px 40px;
  z-index: 1;
}
.bg-dark-transparent {
  background: rgba(5, 11, 20, 0.6);
  backdrop-filter: blur(4px);
}

/* GRADIENTS & GLOWS */
.gradient-text {
  background: linear-gradient(90deg, #00f2fe 0%, #4facfe 50%, #00c6ff 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.glow-divider {
  width: 60px;
  height: 4px;
  background: #00f2fe;
  border-radius: 2px;
  box-shadow: 0 0 15px rgba(0, 242, 254, 0.6);
}
.shadow-cyan { box-shadow: 0 0 20px rgba(0, 242, 254, 0.4); }
.shadow-cyan-sm { box-shadow: 0 0 10px rgba(0, 242, 254, 0.2); }

/* CARDS & GLASSMORPHISM */
.dark-card {
  background: #091322;
  border: 1px solid rgba(0, 242, 254, 0.15);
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
  border: 1px solid rgba(171, 71, 188, 0.25);
  border-radius: 24px;
  box-shadow: 0 25px 50px rgba(0,0,0,0.6);
  width: 100%;
}

/* CARD HOVER EFFECTS */
.feature-card:hover {
  transform: translateY(-8px);
  border-color: rgba(0, 242, 254, 0.6);
  box-shadow: 0 15px 35px rgba(0, 242, 254, 0.15);
  background: linear-gradient(145deg, #091322 0%, #060e1a 100%);
}
.feature-card:hover .service-icon {
  transform: scale(1.15) rotate(5deg);
  transition: all 0.3s ease;
}

/* ICON BOXES */
.icon-box {
  width: 60px; height: 60px;
  border-radius: 14px;
  display: inline-flex; align-items: center; justify-content: center;
  transition: all 0.3s ease;
}
.icon-box.style-xl { width: 80px; height: 80px; border-radius: 50%; }
.cyan-glow {
  background: rgba(0, 242, 254, 0.05);
  border: 1px solid rgba(0, 242, 254, 0.3);
  box-shadow: 0 0 15px rgba(0, 242, 254, 0.2);
}
.purple-glow {
  background: rgba(171, 71, 188, 0.05);
  border: 1px solid rgba(171, 71, 188, 0.3);
  box-shadow: 0 0 20px rgba(171, 71, 188, 0.3);
}

/* BUTTONS */
.action-btn {
  border-radius: 8px;
  padding: 12px 32px;
  transition: all 0.3s ease;
}
.hover-glow:hover {
  box-shadow: 0 0 30px rgba(0, 242, 254, 0.7);
  transform: translateY(-2px);
}
.hover-glow-purple:hover {
  background: rgba(171, 71, 188, 0.1) !important;
  box-shadow: 0 0 30px rgba(171, 71, 188, 0.6);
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

.pulse-fast { animation: pulse 2s infinite; }
@keyframes pulse {
  0% { box-shadow: 0 0 0 0 rgba(171, 71, 188, 0.5); }
  70% { box-shadow: 0 0 0 20px rgba(171, 71, 188, 0); }
  100% { box-shadow: 0 0 0 0 rgba(171, 71, 188, 0); }
}
</style>
