<template>
  <q-page class="dark-page text-white q-pb-xl relative-position overflow-hidden">
    <!-- HERO SECTION -->
    <section class="hero-header flex flex-center text-center q-pa-xl relative-position">
      <div class="grid-overlay"></div>

      <div class="z-2 max-w-800 q-px-md">
        <q-chip outline color="cyan-13" class="q-mb-lg text-weight-bold floating-anim shadow-cyan-sm bg-dark-transparent" icon="business">
          ENTERPRISE TRANSFORMATION
        </q-chip>

        <h1 class="text-h2 text-weight-bolder q-my-sm">
          Digital <span class="gradient-text">Business</span>
        </h1>

        <p class="text-grey-4 text-subtitle1 q-mt-lg q-mb-xl line-height-relaxed max-w-700 mx-auto">
          Migrate legacy infrastructure to modern, highly scalable digital ecosystems. We digitize core operations for absolute efficiency, speed, and security.
        </p>

        <q-btn
          unelevated
          color="cyan-13"
          text-color="dark"
          label="INITIATE TRANSFORMATION"
          icon-right="rocket_launch"
          to="/contact-us"
          class="action-btn text-weight-bold hover-glow-cyan shadow-cyan"
          size="lg"
        />
      </div>
    </section>

    <!-- CORE FEATURES SECTION -->
    <section class="container-width q-px-md q-mt-xl">
      <div class="text-center q-mb-xl">
        <div class="text-overline text-cyan-13 letter-spacing">DIGITAL ECOSYSTEMS</div>
        <h2 class="text-h3 text-weight-bold q-mt-sm">Transformation Pillars</h2>
        <div class="glow-divider mx-auto q-mt-md"></div>
      </div>

      <div class="row q-col-gutter-xl justify-center">
        <div v-for="(feature, index) in features" :key="index" class="col-12 col-md-6">
          <q-card class="dark-card glass-card q-pa-xl flex items-start no-wrap full-height feature-card">
            <div class="icon-box cyan-glow q-mr-lg flex-shrink-0 pulse-fast-cyan">
              <q-icon :name="feature.icon" size="lg" color="cyan-13" class="feature-icon" />
            </div>
            <div>
              <h3 class="text-h5 text-weight-bold q-mt-none q-mb-sm text-white">{{ feature.title }}</h3>
              <p class="text-grey-5 text-body1 line-height-relaxed q-mb-none">{{ feature.desc }}</p>
            </div>
          </q-card>
        </div>
      </div>
    </section>

    <!-- CALL TO ACTION (CTA) SECTION -->
    <section class="container-width q-px-md q-mt-xl q-pt-xl">
      <div class="relative-position flex flex-center column z-2 glass-panel q-pa-xl mx-auto text-center">
        <div class="icon-box cyan-glow style-xl q-mb-lg shadow-cyan">
          <q-icon name="hub" size="40px" color="cyan-13" />
        </div>

        <h2 class="text-h3 text-weight-bolder text-white q-mb-sm">Ready to Upgrade?</h2>
        <p class="text-body1 text-grey-4 q-mb-xl max-w-700">
          Leave legacy systems behind. Connect with our architects to build a secure, scalable, and automated future for your enterprise.
        </p>

        <q-btn
          outline
          color="cyan-13"
          label="OPEN SECURE CHANNEL"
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

const features = ref([
  {
    title: 'Cloud Infrastructure Migration',
    icon: 'cloud_sync',
    desc: 'Securely move your on-premise data and applications to scalable cloud networks with zero operational downtime.'
  },
  {
    title: 'Automated CRM Systems',
    icon: 'support_agent',
    desc: 'Deploy intelligent customer relationship platforms for streamlined client management, tracking, and retention.'
  },
  {
    title: 'E-Commerce Ecosystems',
    icon: 'shopping_cart',
    desc: 'Build high-conversion, multi-vendor online stores integrated with automated inventory and payment pipelines.'
  },
  {
    title: 'Data Security & Compliance',
    icon: 'security',
    desc: 'Implement enterprise-grade encryption, zero-trust architectures, and strict access controls across all digital assets.'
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
.container-width { max-width: 1000px; margin: 0 auto; }
.max-w-800 { max-width: 800px; margin: 0 auto; }
.max-w-700 { max-width: 700px; margin: 0 auto; }
.mx-auto { margin-left: auto; margin-right: auto; }
.z-2 { z-index: 2; position: relative; }
.line-height-relaxed { line-height: 1.7; }
.letter-spacing { letter-spacing: 2px; }
.flex-shrink-0 { flex-shrink: 0; }

/* BACKGROUND GRID & HERO */
.hero-header {
  min-height: 60vh;
  border-bottom: 1px dashed rgba(0, 242, 254, 0.2);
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
  border: 1px solid rgba(0, 242, 254, 0.25);
  border-radius: 24px;
  box-shadow: 0 25px 50px rgba(0,0,0,0.6);
  width: 100%;
}

/* CARD HOVER EFFECTS */
.feature-card:hover {
  transform: translateY(-8px);
  border-color: rgba(0, 242, 254, 0.6);
  box-shadow: 0 15px 35px rgba(0, 242, 254, 0.15);
  background: linear-gradient(145deg, #091322 0%, #060510 100%);
}
.feature-card:hover .feature-icon {
  transform: scale(1.15) rotate(5deg);
  transition: all 0.3s ease;
}

/* ICON BOXES */
.icon-box {
  width: 70px; height: 70px;
  border-radius: 16px; display: flex;
  align-items: center; justify-content: center;
}
.icon-box.style-xl { width: 80px; height: 80px; border-radius: 50%; }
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

.pulse-fast-cyan { animation: pulse-cyan 2s infinite; }
@keyframes pulse-cyan {
  0% { box-shadow: 0 0 0 0 rgba(0, 242, 254, 0.5); }
  70% { box-shadow: 0 0 0 20px rgba(0, 242, 254, 0); }
  100% { box-shadow: 0 0 0 0 rgba(0, 242, 254, 0); }
}
</style>
