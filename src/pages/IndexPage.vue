<template>
  <q-page class="dark-landing-page text-white overflow-hidden">
    <!-- 1. HERO SECTION -->
    <section
      class="hero-section flex flex-center text-center q-pa-xl relative-position"
    >
      <!-- Background Tech Grid -->
      <div class="grid-overlay"></div>

      <div
        class="hero-content q-px-md relative-position z-2"
        style="max-width: 900px"
      >
        <q-chip
          outline
          color="cyan-13"
          class="q-mb-md text-weight-bold tech-chip floating-anim"
          icon="memory"
        >
          NEURO CODERS COMMAND CENTER
        </q-chip>

        <h1 class="text-h2 text-weight-bolder q-my-sm hero-title">
          Construct . <span class="text-cyan-13 glow-text">Build</span> .
          Deploy.
        </h1>

        <p
          class="text-grey-4 text-subtitle1 q-my-lg body-text max-w-700 mx-auto line-height-relaxed"
        >
          Step into a realm where visions materialize. We engineer intelligent
          enterprise systems to empower your ideas and accelerate remarkable
          growth across the globe.
        </p>

        <div class="q-gutter-md q-mt-xl flex flex-center">
          <q-btn
            unelevated
            color="cyan-13"
            text-color="dark"
            label="INITIALIZE PROJECT"
            icon-right="rocket_launch"
            to="/contact-us"
            class="action-btn text-weight-bold hover-glow"
            size="lg"
          />
          <q-btn
            outline
            color="cyan-13"
            label="EXPLORE ECOSYSTEM"
            icon-right="explore"
            to="/our-service"
            class="action-btn text-weight-bold"
            size="lg"
          />
        </div>
      </div>

      <!-- Animated Ticker Bar -->
      <div
        class="ticker-bar absolute-bottom flex items-center bg-dark-transparent q-py-sm"
      >
        <div
          class="ticker-content flex no-wrap text-cyan-13 text-weight-bold letter-spacing"
        >
          <span class="q-mx-xl">✸ SCHOOL MANAGEMENT</span>
          <span class="q-mx-xl">✸ WMS</span>
          <span class="q-mx-xl">✸ RESTAURANT AI</span>
          <span class="q-mx-xl">✸ ENTERPRISE WMS</span>
          <span class="q-mx-xl">✸ QUANTUM COMPUTE</span>
          <!-- Duplicate for seamless scrolling -->
          <span class="q-mx-xl">✸ SCHOOL MANAGEMENT</span>
          <span class="q-mx-xl">✸ WMS</span>
          <span class="q-mx-xl">✸ RESTAURANT AI</span>
          <span class="q-mx-xl">✸ ENTERPRISE WMS</span>
          <span class="q-mx-xl">✸ QUANTUM COMPUTE</span>
        </div>
      </div>
    </section>

    <!-- 2. FLAGSHIP INNOVATIONS -->
    <section class="q-py-xl q-px-md text-center container-width q-mt-xl">
      <div class="text-overline text-cyan-13 letter-spacing">
        PROPRIETARY SYSTEMS
      </div>
      <h2 class="text-h3 text-weight-bold q-mt-xs q-mb-xl">
        Flagship <span class="gradient-text">Innovations</span>
      </h2>

      <div class="row q-col-gutter-xl justify-center">
        <!-- Card 1: WMS -->
        <div class="col-12 col-md-4">
          <q-card
            class="dark-card glass-card q-pa-lg text-left full-height flex column justify-between"
          >
            <q-card-section class="q-pa-none width-100">
              <div class="icon-box cyan-glow q-mb-md">
                <q-icon name="cloud_sync" size="md" color="cyan-13" />
              </div>
              <div class="text-h5 text-weight-bold q-mb-xs">WMS</div>
              <div
                class="text-cyan-13 text-caption text-weight-bold q-mb-sm text-uppercase"
              >
                Enterprise WMS & HR
              </div>
              <p class="text-grey-5 text-body2 line-height-relaxed">
                Comprehensive Cloud HR, Payroll, and Enterprise Warehouse
                Management System designed for scalable operations.
              </p>
            </q-card-section>
            <q-card-actions class="q-pa-none q-mt-lg width-100">
              <q-btn
                outline
                block
                color="cyan-13"
                label="DEPLOY NOW"
                icon-right="open_in_new"
                :to="{ path: '/our-service', query: { tab: 'software' } }"
                class="full-width action-btn-sm text-weight-bold"
              />
            </q-card-actions>
          </q-card>
        </div>

        <!-- Card 2: Restaurant -->
        <div class="col-12 col-md-4">
          <q-card
            class="dark-card featured-card glass-card q-pa-lg text-left full-height flex column justify-between"
          >
            <q-card-section class="q-pa-none width-100 relative-position">
              <div class="absolute-top-right z-2">
                <q-badge
                  color="purple-4"
                  class="text-weight-bold q-pa-sm shadow-purple"
                  >V 2.0</q-badge
                >
              </div>
              <div class="icon-box purple-glow q-mb-md">
                <q-icon name="psychology" size="md" color="purple-4" />
              </div>
              <div class="text-h5 text-weight-bold q-mb-xs">Restaurant</div>
              <div
                class="text-purple-4 text-caption text-weight-bold q-mb-sm text-uppercase"
              >
                Restaurant & POS Agent
              </div>
              <p class="text-grey-5 text-body2 line-height-relaxed">
                Proprietary AI operating seamlessly as an intelligent sales, POS
                management, and executive automation agent.
              </p>
            </q-card-section>
            <q-card-actions class="q-pa-none q-mt-lg width-100">
              <q-btn
                unelevated
                block
                color="purple-4"
                text-color="white"
                label="EXPLORE AGENT"
                icon-right="smart_toy"
                :to="{ path: '/our-service', query: { tab: 'business' } }"
                class="full-width action-btn-sm text-weight-bold shadow-purple"
              />
            </q-card-actions>
          </q-card>
        </div>

        <!-- Card 3: School Management -->
        <div class="col-12 col-md-4">
          <q-card
            class="dark-card glass-card q-pa-lg text-left full-height flex column justify-between"
          >
            <q-card-section class="q-pa-none width-100">
              <div class="icon-box cyan-glow q-mb-md">
                <q-icon name="receipt_long" size="md" color="cyan-13" />
              </div>
              <div class="text-h5 text-weight-bold q-mb-xs">
                School Management
              </div>
              <div
                class="text-cyan-13 text-caption text-weight-bold q-mb-sm text-uppercase"
              >
                School & E-Invoicing
              </div>
              <p class="text-grey-5 text-body2 line-height-relaxed">
                Phase-2 compliant ZATCA e-invoicing system and institutional
                management explicitly built for scalable integration.
              </p>
            </q-card-section>
            <q-card-actions class="q-pa-none q-mt-lg width-100">
              <q-btn
                outline
                block
                color="cyan-13"
                label="GO INVOICE"
                icon-right="open_in_new"
                :to="{ path: '/our-service', query: { tab: 'software' } }"
                class="full-width action-btn-sm text-weight-bold"
              />
            </q-card-actions>
          </q-card>
        </div>
      </div>
    </section>

    <!-- 3. NEURAL NETWORK / ADVANCED AI -->
    <section class="q-py-xl q-px-md container-width border-top-glow q-mt-xl">
      <div class="row items-center q-col-gutter-xl">
        <div class="col-12 col-md-6 text-center">
          <div class="ai-graphic-container flex flex-center">
            <div class="outer-orbit rotating"></div>
            <div class="middle-orbit rotating-reverse"></div>
            <div class="inner-orbit flex flex-center pulsing shadow-cyan">
              <q-icon
                name="psychology"
                size="80px"
                color="cyan-13"
                class="glow-icon"
              />
            </div>
          </div>
        </div>

        <div class="col-12 col-md-6">
          <div class="text-overline text-cyan-13 letter-spacing">
            NEURAL NETWORK
          </div>
          <h2 class="text-h3 text-weight-bold q-my-sm">
            Advanced <span class="gradient-text">Artificial Intelligence</span>
          </h2>
          <p class="text-grey-4 q-mb-lg text-body1 line-height-relaxed">
            We have transcended traditional computing. Our proprietary AI
            functions not just as an assistant, but as an Autonomous Executive
            and Intelligent Sales Agent, driving revenue and efficiency
            independently.
          </p>

          <q-list class="text-grey-3 ai-features-list">
            <q-item class="q-px-none feature-item">
              <q-item-section avatar
                ><q-icon name="memory" color="cyan-13" size="sm"
              /></q-item-section>
              <q-item-section class="text-weight-medium text-body1"
                >Autonomous Executive Operations</q-item-section
              >
            </q-item>
            <q-item class="q-px-none feature-item">
              <q-item-section avatar
                ><q-icon name="show_chart" color="cyan-13" size="sm"
              /></q-item-section>
              <q-item-section class="text-weight-medium text-body1"
                >Predictive Sales & Data Analysis</q-item-section
              >
            </q-item>
            <q-item class="q-px-none feature-item">
              <q-item-section avatar
                ><q-icon name="hub" color="cyan-13" size="sm"
              /></q-item-section>
              <q-item-section class="text-weight-medium text-body1"
                >Cognitive Machine Learning</q-item-section
              >
            </q-item>
            <q-item class="q-px-none feature-item">
              <q-item-section avatar
                ><q-icon name="graphic_eq" color="cyan-13" size="sm"
              /></q-item-section>
              <q-item-section class="text-weight-medium text-body1"
                >Next-Gen Natural Language Models</q-item-section
              >
            </q-item>
          </q-list>
        </div>
      </div>
    </section>

    <!-- 4. INFRASTRUCTURE: QUANTUM-READY COMPUTE ENGINE -->
    <section class="q-py-xl q-px-md text-center container-width q-mt-xl">
      <div class="text-overline text-cyan-13 letter-spacing">
        INFRASTRUCTURE
      </div>
      <h2 class="text-h3 text-weight-bold q-mt-xs q-mb-xl">
        Quantum-Ready <span class="gradient-text">Compute Engine</span>
      </h2>

      <div
        class="dark-card compute-card glass-card q-pa-xl text-left row items-center q-col-gutter-xl relative-position"
      >
        <div class="card-glow-bg"></div>
        <div class="col-12 col-md-3 text-center z-2">
          <div class="icon-box cyan-glow style-xl mx-auto pulse-fast">
            <q-icon name="dns" size="48px" color="cyan-13" />
          </div>
        </div>
        <div class="col-12 col-md-9 z-2">
          <div class="q-mb-lg">
            <div
              class="flex justify-between text-subtitle1 text-weight-bold q-mb-sm"
            >
              <span class="text-white">Distributed GPU Clusters</span>
              <span class="text-cyan-13">Optimal (95%)</span>
            </div>
            <q-linear-progress
              :value="0.95"
              color="cyan-13"
              track-color="dark"
              class="rounded-borders"
              size="12px"
            />
          </div>
          <div class="q-mb-lg">
            <div
              class="flex justify-between text-subtitle1 text-weight-bold q-mb-sm"
            >
              <span class="text-white">Serverless Edge Functions</span>
              <span class="text-cyan-13">Global (88%)</span>
            </div>
            <q-linear-progress
              :value="0.88"
              color="cyan-13"
              track-color="dark"
              class="rounded-borders"
              size="12px"
            />
          </div>
          <div>
            <div
              class="flex justify-between text-subtitle1 text-weight-bold q-mb-sm"
            >
              <span class="text-white">NVIDIA Tensor Cores</span>
              <span class="text-purple-4">Max Capacity (99%)</span>
            </div>
            <q-linear-progress
              :value="0.99"
              color="purple-4"
              track-color="dark"
              class="rounded-borders"
              size="12px"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- 5. GLOBAL FOOTPRINT -->
    <section class="q-py-xl q-px-md text-center container-width q-mt-xl">
      <div class="text-overline text-cyan-13 letter-spacing">
        GLOBAL FOOTPRINT
      </div>
      <h2 class="text-h3 text-weight-bold q-mt-xs q-mb-xl">
        One Node. <span class="text-cyan-13 glow-text">Limitless Vision.</span>
      </h2>

      <div
        class="global-network-container flex flex-center relative-position mx-auto"
      >
        <div class="network-lines"></div>
        <div
          class="network-center-node flex flex-center column z-2 shadow-cyan"
        >
          <q-icon
            name="satellite_alt"
            size="36px"
            color="cyan-13"
            class="pulse-icon"
          />
          <span
            class="text-caption text-weight-bold q-mt-xs text-white letter-spacing text-center"
            style="line-height: 1.2"
            >COMMAND<br />HQ</span
          >
        </div>
        <div class="sat-node node-1 pulse-fast"></div>
        <div class="sat-node node-2 pulsing"></div>
        <div class="sat-node node-3 pulse-fast"></div>
        <div class="sat-node node-4 pulsing"></div>
      </div>
    </section>

    <!-- 6. ENTERPRISE SERVICES -->
    <section
      class="q-py-xl q-px-md text-center container-width border-top-glow q-mt-xl"
    >
      <div class="text-overline text-cyan-13 letter-spacing">OUR EXPERTISE</div>
      <h2 class="text-h3 text-weight-bold q-mt-xs q-mb-md">
        Enterprise <span class="gradient-text">Services</span>
      </h2>
      <p class="text-grey-4 q-mb-xl max-w-700 mx-auto line-height-relaxed">
        Comprehensive digital solutions tailored to accelerate your business
        growth. We build resilient architectures for tomorrow's challenges.
      </p>

      <div class="row q-col-gutter-lg justify-center">
        <div
          v-for="service in enterpriseServices"
          :key="service.title"
          class="col-12 col-sm-6 col-md-4"
        >
          <q-card
            class="dark-card glass-card service-card q-pa-lg text-left flex items-start no-wrap full-height"
          >
            <div class="icon-box cyan-glow q-mr-md flex-center flex-shrink-0">
              <q-icon :name="service.icon" size="sm" color="cyan-13" />
            </div>
            <div>
              <div
                class="text-h6 text-white text-weight-bold q-mb-xs"
                style="line-height: 1.3"
              >
                {{ service.title }}
              </div>
              <div class="text-body2 text-grey-5">{{ service.desc }}</div>
            </div>
          </q-card>
        </div>
      </div>
    </section>

    <!-- 7. BIG DATA ANALYTICS & READY TO INITIALIZE -->
    <section
      class="radar-container-section text-center relative-position flex flex-center column q-py-xl overflow-hidden q-mt-xl"
    >
      <div class="q-mb-xl relative-position z-2 max-w-800">
        <h3 class="text-h3 text-weight-bold q-mb-md">
          Big Data <span class="text-purple-4 glow-text-purple">Analytics</span>
        </h3>
        <p class="text-body1 text-grey-4 q-px-md line-height-relaxed">
          Transforming terabytes of raw information into visual, actionable
          intelligence. Our pipelines process streams instantly for high-level
          executive dashboards.
        </p>
        <div class="icon-box purple-glow mx-auto q-mt-lg pulse-fast">
          <q-icon name="query_stats" size="md" color="purple-4" />
        </div>
      </div>

      <!-- Concentric Radar Rings -->
      <div class="radar-rings-bg flex flex-center">
        <div class="radar-sweep"></div>
        <div class="ring ring-3"></div>
        <div class="ring ring-2"></div>
        <div class="ring ring-1"></div>
        <div class="radar-center-dot"></div>
      </div>

      <!-- Center Call to Action -->
      <div
        class="relative-position q-mt-xl flex flex-center column z-2 glass-panel q-pa-xl q-mx-md"
      >
        <div
          class="power-button-glow flex flex-center q-mb-lg hover-pulse cursor-pointer shadow-cyan"
        >
          <q-icon name="power_settings_new" size="40px" color="cyan-13" />
        </div>

        <h2 class="text-h3 text-weight-bolder text-white q-mb-sm text-center">
          Ready to Initialize?
        </h2>
        <p class="text-body1 text-grey-4 q-mb-xl text-center">
          Open a secure transmission channel with our command center today.
        </p>

        <q-btn
          unelevated
          color="cyan-13"
          text-color="dark"
          label="OPEN WHATSAPP TERMINAL"
          icon="fa-brands fa-whatsapp"
          size="lg"
          href="https://wa.me/8801234567890"
          target="_blank"
          class="text-weight-bolder action-btn hover-glow shadow-cyan"
        />
      </div>
    </section>
  </q-page>
</template>

<script setup>
import { ref } from "vue";

const enterpriseServices = ref([
  {
    title: "Software Development",
    icon: "code",
    desc: "Custom, highly scalable enterprise software engineering.",
  },
  {
    title: "Website Development",
    icon: "language",
    desc: "High-performance, modern web & cloud architectures.",
  },
  {
    title: "Business Development",
    icon: "business_center",
    desc: "Strategic IT consulting for aggressive market growth.",
  },
  {
    title: "Digital Advertising",
    icon: "campaign",
    desc: "Data-driven ad campaigns & programmatic media buying.",
  },
  {
    title: "Digital Marketing",
    icon: "show_chart",
    desc: "Omnichannel brand scaling & conversion rate optimization.",
  },
  {
    title: "Local & Global SEO",
    icon: "travel_explore",
    desc: "Advanced geospatial ranking and massive search visibility.",
  },
]);
</script>

<style scoped>
/* BASE STYLES */
.dark-landing-page {
  background-color: #050b14;
  font-family: "Roboto", sans-serif;
}
.container-width {
  max-width: 1200px;
  margin: 0 auto;
}
.max-w-700 {
  max-width: 700px;
}
.max-w-800 {
  max-width: 800px;
}
.width-100 {
  width: 100%;
}
.z-2 {
  z-index: 2;
  position: relative;
}
.mx-auto {
  margin-left: auto;
  margin-right: auto;
}
.letter-spacing {
  letter-spacing: 2px;
}
.line-height-relaxed {
  line-height: 1.7;
}
.flex-shrink-0 {
  flex-shrink: 0;
}

/* TEXT GRADIENTS & GLOWS */
.gradient-text {
  background: linear-gradient(90deg, #00f2fe 0%, #4facfe 50%, #00c6ff 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.glow-text {
  text-shadow: 0 0 20px rgba(0, 242, 254, 0.5);
}
.glow-text-purple {
  text-shadow: 0 0 20px rgba(171, 71, 188, 0.5);
}
.border-top-glow {
  border-top: 1px dashed rgba(0, 242, 254, 0.15);
}
.shadow-cyan {
  box-shadow: 0 0 20px rgba(0, 242, 254, 0.4);
}
.shadow-purple {
  box-shadow: 0 0 20px rgba(171, 71, 188, 0.4);
}

/* BUTTONS */
.action-btn {
  border-radius: 8px;
  padding: 12px 28px;
  transition: all 0.3s ease;
}
.action-btn-sm {
  border-radius: 6px;
  padding: 8px 16px;
  transition: all 0.3s ease;
}
.hover-glow:hover {
  box-shadow: 0 0 30px rgba(0, 242, 254, 0.7);
  transform: translateY(-3px);
}

/* CARDS & GLASSMORPHISM */
.dark-card {
  background: #091322;
  border: 1px solid rgba(0, 242, 254, 0.15);
  border-radius: 16px;
  transition: all 0.4s ease;
}
.glass-card {
  background: rgba(9, 19, 34, 0.6);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}
.dark-card:hover {
  border-color: rgba(0, 242, 254, 0.6);
  transform: translateY(-8px);
  box-shadow: 0 15px 35px rgba(0, 242, 254, 0.15);
  background: linear-gradient(145deg, #091322 0%, #060e1a 100%);
}
.featured-card {
  border: 1px solid rgba(171, 71, 188, 0.4);
  background: linear-gradient(145deg, #0a0b16 0%, #060510 100%);
}
.featured-card:hover {
  border-color: rgba(171, 71, 188, 0.8);
  box-shadow: 0 15px 35px rgba(171, 71, 188, 0.2);
}
.service-card:hover .icon-box {
  transform: scale(1.15) rotate(5deg);
}

/* ICON BOXES */
.icon-box {
  width: 50px;
  height: 50px;
  border-radius: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}
.icon-box.style-xl {
  width: 80px;
  height: 80px;
  border-radius: 20px;
}
.cyan-glow {
  background: rgba(0, 242, 254, 0.05);
  border: 1px solid rgba(0, 242, 254, 0.3);
  box-shadow: 0 0 15px rgba(0, 242, 254, 0.2);
}
.purple-glow {
  background: rgba(171, 71, 188, 0.05);
  border: 1px solid rgba(171, 71, 188, 0.3);
  box-shadow: 0 0 15px rgba(171, 71, 188, 0.2);
}

/* HERO SECTION */
.hero-section {
  min-height: 85vh;
  background: radial-gradient(circle at center, #0a1526 0%, #050b14 70%);
}
.grid-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image:
    linear-gradient(rgba(0, 242, 254, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 242, 254, 0.03) 1px, transparent 1px);
  background-size: 40px 40px;
  z-index: 1;
}
.tech-chip {
  background: rgba(0, 242, 254, 0.08);
  backdrop-filter: blur(5px);
}
.floating-anim {
  animation: float 4s ease-in-out infinite;
}
@keyframes float {
  0% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
  100% {
    transform: translateY(0px);
  }
}

/* TICKER ANIMATION */
.ticker-bar {
  width: 100%;
  border-top: 1px solid rgba(0, 242, 254, 0.2);
  border-bottom: 1px solid rgba(0, 242, 254, 0.1);
  background: rgba(5, 11, 20, 0.85);
  backdrop-filter: blur(10px);
  z-index: 10;
  overflow: hidden;
}
.ticker-content {
  display: flex;
  white-space: nowrap;
  animation: scroll-left 30s linear infinite;
}
@keyframes scroll-left {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

/* AI GRAPHIC (ORBITS) */
.ai-graphic-container {
  width: 300px;
  height: 300px;
  position: relative;
  margin: 0 auto;
}
.outer-orbit {
  position: absolute;
  width: 100%;
  height: 100%;
  border: 2px dashed rgba(0, 242, 254, 0.4);
  border-radius: 50%;
}
.middle-orbit {
  position: absolute;
  width: 80%;
  height: 80%;
  border: 1px solid rgba(171, 71, 188, 0.5);
  border-radius: 50%;
  top: 10%;
  left: 10%;
}
.inner-orbit {
  width: 160px;
  height: 160px;
  background: #091322;
  border: 2px solid #00f2fe;
  border-radius: 50%;
}
.rotating {
  animation: spin 15s linear infinite;
}
.rotating-reverse {
  animation: spin-reverse 10s linear infinite;
}
@keyframes spin {
  100% {
    transform: rotate(360deg);
  }
}
@keyframes spin-reverse {
  100% {
    transform: rotate(-360deg);
  }
}

/* COMPUTE ENGINE CARD */
.compute-card {
  overflow: hidden;
}
.card-glow-bg {
  position: absolute;
  top: -50%;
  left: -10%;
  width: 300px;
  height: 300px;
  background: radial-gradient(
    circle,
    rgba(0, 242, 254, 0.15) 0%,
    transparent 70%
  );
  z-index: 1;
}

/* GLOBAL NETWORK */
.global-network-container {
  width: 100%;
  max-width: 400px;
  height: 400px;
}
.network-center-node {
  width: 120px;
  height: 120px;
  background: #091322;
  border: 2px solid #00f2fe;
  border-radius: 50%;
}
.network-lines {
  position: absolute;
  width: 100%;
  height: 100%;
  border: 1px solid rgba(0, 242, 254, 0.15);
  border-radius: 50%;
}
.sat-node {
  position: absolute;
  width: 12px;
  height: 12px;
  background: #00f2fe;
  border-radius: 50%;
  box-shadow: 0 0 10px #00f2fe;
}
.node-1 {
  top: 0;
  left: 50%;
  transform: translateX(-50%);
}
.node-2 {
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
}
.node-3 {
  top: 50%;
  left: 0;
  transform: translateY(-50%);
}
.node-4 {
  top: 50%;
  right: 0;
  transform: translateY(-50%);
}

/* RADAR SECTION */
.radar-container-section {
  min-height: 800px;
  background: #030810;
  border-top: 1px solid rgba(171, 71, 188, 0.15);
}
.radar-rings-bg {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 900px;
  height: 900px;
  pointer-events: none;
}
.ring {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  border: 1px solid rgba(0, 242, 254, 0.15);
  border-radius: 50%;
}
.ring-1 {
  width: 350px;
  height: 350px;
}
.ring-2 {
  width: 600px;
  height: 600px;
}
.ring-3 {
  width: 900px;
  height: 900px;
  border-style: dashed;
}
.radar-center-dot {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 4px;
  height: 4px;
  background: #00f2fe;
  border-radius: 50%;
  box-shadow: 0 0 15px 5px rgba(0, 242, 254, 0.8);
}
.radar-sweep {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: conic-gradient(
    from 0deg,
    transparent 70%,
    rgba(0, 242, 254, 0.2) 100%
  );
  animation: sweep 4s linear infinite;
}
@keyframes sweep {
  100% {
    transform: rotate(360deg);
  }
}

/* GLASS PANEL FOR CTA */
.glass-panel {
  background: rgba(9, 19, 34, 0.7);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(0, 242, 254, 0.25);
  border-radius: 24px;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.6);
  width: 100%;
  max-width: 650px;
}

/* BIG CTA BUTTON */
.power-button-glow {
  width: 85px;
  height: 85px;
  border-radius: 50%;
  background: #091322;
  border: 2px solid #00f2fe;
  transition: all 0.3s ease;
}
.power-button-glow:hover {
  transform: scale(1.15);
  box-shadow: 0 0 50px rgba(0, 242, 254, 0.9);
  background: rgba(0, 242, 254, 0.15);
}

/* ANIMATIONS */
.pulse-fast {
  animation: pulse 2s infinite;
}
.pulsing {
  animation: pulse 3s infinite;
}
@keyframes pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(0, 242, 254, 0.5);
  }
  70% {
    box-shadow: 0 0 0 25px rgba(0, 242, 254, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(0, 242, 254, 0);
  }
}
</style>
