<template>
  <q-page class="dark-page text-white q-pb-xl relative-position overflow-hidden">
    <!-- HERO SECTION -->
    <section class="hero-header flex flex-center text-center q-pa-xl relative-position">
      <div class="grid-overlay"></div>

      <div class="z-2 max-w-800 q-px-md">
        <q-chip outline color="purple-4" class="q-mb-lg text-weight-bold floating-anim shadow-purple-sm bg-dark-transparent" icon="group_add">
          JOIN THE COMMAND CENTER
        </q-chip>

        <h1 class="text-h2 text-weight-bolder q-my-sm">
          Build the <span class="gradient-text-purple">Future</span>
        </h1>

        <p class="text-grey-4 text-subtitle1 q-mt-lg q-mb-xl line-height-relaxed max-w-700 mx-auto">
          We are looking for elite engineers, designers, and innovators to join our neural network. Help us architect next-generation enterprise systems and push the boundaries of digital logic.
        </p>
      </div>
    </section>

    <!-- PERKS & CULTURE SECTION -->
    <section class="container-width q-px-md q-mt-xl">
      <div class="text-center q-mb-xl">
        <div class="text-overline text-cyan-13 letter-spacing">WHY JOIN US</div>
        <h2 class="text-h4 text-weight-bold q-mt-sm">Life at Neuro Coders</h2>
        <div class="glow-divider mx-auto q-mt-md"></div>
      </div>

      <div class="row q-col-gutter-lg justify-center">
        <div v-for="(perk, index) in perks" :key="index" class="col-12 col-md-4">
          <q-card class="dark-card glass-card text-center q-pa-lg full-height flex column items-center perk-card">
            <div class="icon-box purple-glow q-mb-md">
              <q-icon :name="perk.icon" size="md" color="purple-4" class="perk-icon" />
            </div>
            <h3 class="text-h6 text-weight-bold q-mt-none q-mb-sm text-white">{{ perk.title }}</h3>
            <p class="text-grey-5 text-body2 line-height-relaxed q-mb-none">{{ perk.desc }}</p>
          </q-card>
        </div>
      </div>
    </section>

    <!-- OPEN POSITIONS SECTION -->
    <section class="container-width q-px-md q-mt-xl q-pt-xl">
      <div class="text-center q-mb-xl">
        <div class="text-overline text-purple-4 letter-spacing">JOIN THE TEAM</div>
        <h2 class="text-h4 text-weight-bold q-mt-sm">Open Positions</h2>
        <div class="glow-divider-purple mx-auto q-mt-md"></div>
      </div>

      <div class="row justify-center">
        <div class="col-12 col-md-10 q-gutter-y-lg">
          <q-card
            v-for="(job, index) in jobs"
            :key="index"
            class="dark-card glass-card job-card q-pa-lg flex items-center justify-between"
          >
            <div class="job-info">
              <div class="text-h5 text-weight-bold q-mb-xs">{{ job.title }}</div>

              <div class="flex items-center text-grey-5 q-mb-sm text-body2">
                <q-icon name="work_outline" color="cyan-13" class="q-mr-xs" />
                <span class="q-mr-md">{{ job.type }}</span>

                <q-icon name="place" color="purple-4" class="q-mr-xs" />
                <span>{{ job.location }}</span>
              </div>

              <!-- Tech Stack Chips -->
              <div class="flex q-gutter-sm q-mt-sm">
                <q-chip
                  v-for="tag in job.tags"
                  :key="tag"
                  dense
                  color="dark"
                  text-color="grey-4"
                  class="tech-chip"
                >
                  {{ tag }}
                </q-chip>
              </div>
            </div>

            <div class="q-mt-md q-mt-sm-none">
              <q-btn
                unelevated
                color="purple-4"
                text-color="white"
                label="APPLY NOW"
                icon-right="arrow_forward"
                class="action-btn text-weight-bold shadow-purple hover-glow-purple"
              />
            </div>
          </q-card>
        </div>
      </div>
    </section>

    <!-- CTA: SPONTANEOUS APPLICATION -->
    <section class="container-width q-px-md q-mt-xl q-pt-xl q-pb-xl">
      <div class="relative-position flex flex-center column z-2 glass-panel q-pa-xl mx-auto text-center">
        <div class="icon-box cyan-glow style-xl q-mb-lg pulse-fast-cyan">
          <q-icon name="connect_without_contact" size="40px" color="cyan-13" />
        </div>

        <h2 class="text-h4 text-weight-bolder text-white q-mb-sm">Don't See a Perfect Fit?</h2>
        <p class="text-body1 text-grey-4 q-mb-xl max-w-700">
          We are always on the lookout for exceptional talent. If you believe you can bring value to our neural network, open a channel and send us your resume.
        </p>

        <q-btn
          outline
          color="cyan-13"
          label="OPEN TRANSMISSION"
          icon-right="send"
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

const perks = ref([
  { title: 'Quantum-Ready Tech', icon: 'memory', desc: 'Work with the latest frameworks like Vue 3, Node.js, and AI-driven architectures.' },
  { title: 'Global Remote Culture', icon: 'public', desc: 'Work from anywhere in the world or join us at our Command HQ in Dhaka.' },
  { title: 'Continuous Growth', icon: 'trending_up', desc: 'Dedicated budget for courses, certifications, and elite hardware upgrades.' }
])

const jobs = ref([
  {
    title: 'Senior Vue 3 / Frontend Engineer',
    type: 'Full-Time',
    location: 'Dhaka / Remote',
    tags: ['Vue 3', 'Quasar', 'Pinia', 'JavaScript']
  },
  {
    title: 'UI/UX & Graphic Designer',
    type: 'Full-Time',
    location: 'On-site',
    tags: ['Figma', 'Adobe CC', 'Prototyping', 'Brand Identity']
  },
  {
    title: 'Backend Software Architect',
    type: 'Full-Time',
    location: 'Remote',
    tags: ['Node.js', 'NestJS', 'PostgreSQL', 'Docker']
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
  min-height: 55vh;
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
  width: 60px; height: 4px; background: #00f2fe; border-radius: 2px;
  box-shadow: 0 0 15px rgba(0, 242, 254, 0.6);
}
.glow-divider-purple {
  width: 60px; height: 4px; background: #ab47bc; border-radius: 2px;
  box-shadow: 0 0 15px rgba(171, 71, 188, 0.6);
}
.shadow-purple { box-shadow: 0 0 20px rgba(171, 71, 188, 0.4); }
.shadow-purple-sm { box-shadow: 0 0 10px rgba(171, 71, 188, 0.2); }

/* CARDS & GLASSMORPHISM */
.dark-card {
  background: #091322;
  border: 1px solid rgba(171, 71, 188, 0.15);
  border-radius: 16px;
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
.perk-card:hover {
  transform: translateY(-8px);
  border-color: rgba(171, 71, 188, 0.6);
  box-shadow: 0 15px 35px rgba(171, 71, 188, 0.15);
  background: linear-gradient(145deg, #091322 0%, #060510 100%);
}
.perk-card:hover .perk-icon {
  transform: scale(1.15) rotate(5deg);
  transition: all 0.3s ease;
}

.job-card {
  border-left: 4px solid #ab47bc;
}
.job-card:hover {
  transform: translateX(10px);
  border-color: rgba(171, 71, 188, 0.8);
  box-shadow: 0 15px 35px rgba(171, 71, 188, 0.2);
  background: linear-gradient(90deg, rgba(171, 71, 188, 0.05) 0%, rgba(9, 19, 34, 0.6) 100%);
}

.tech-chip {
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: #030810 !important;
}

/* ICON BOXES */
.icon-box {
  width: 60px; height: 60px;
  border-radius: 14px; display: flex;
  align-items: center; justify-content: center;
}
.icon-box.style-xl { width: 80px; height: 80px; border-radius: 50%; }
.purple-glow {
  background: rgba(171, 71, 188, 0.05);
  border: 1px solid rgba(171, 71, 188, 0.3);
  box-shadow: 0 0 15px rgba(171, 71, 188, 0.2);
}
.cyan-glow {
  background: rgba(0, 242, 254, 0.05);
  border: 2px solid rgba(0, 242, 254, 0.3);
  box-shadow: 0 0 20px rgba(0, 242, 254, 0.2);
}

/* BUTTONS */
.action-btn {
  border-radius: 8px;
  padding: 10px 24px;
  transition: all 0.3s ease;
}
.hover-glow-purple:hover {
  box-shadow: 0 0 30px rgba(171, 71, 188, 0.8);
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

.pulse-fast-cyan { animation: pulse-cyan 2s infinite; }
@keyframes pulse-cyan {
  0% { box-shadow: 0 0 0 0 rgba(0, 242, 254, 0.5); }
  70% { box-shadow: 0 0 0 20px rgba(0, 242, 254, 0); }
  100% { box-shadow: 0 0 0 0 rgba(0, 242, 254, 0); }
}

/* Responsive adjustments for job card */
@media (max-width: 599px) {
  .job-card {
    flex-direction: column;
    align-items: flex-start !important;
  }
  .job-info {
    margin-bottom: 20px;
  }
}
</style>
