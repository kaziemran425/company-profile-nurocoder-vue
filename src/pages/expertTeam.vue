<template>
  <q-page class="dark-page text-white q-pb-xl">
    <!-- HERO SECTION -->
    <section class="hero-header flex flex-center text-center q-pa-xl relative-position">
      <div class="grid-overlay"></div>
      <div class="z-2 max-w-800">
        <q-chip outline color="cyan-13" class="q-mb-md text-weight-bold" icon="military_tech">
          NEURAL ARCHITECTS
        </q-chip>
        <h1 class="text-h2 text-weight-bolder q-my-sm">
          Expert <span class="gradient-text">Team</span>
        </h1>
        <p class="text-grey-4 text-subtitle1 q-my-lg">
          Meet the elite engineers, strategists, and visionaries driving our quantum-ready compute engines and enterprise systems.
        </p>
      </div>
    </section>

    <!-- DEPARTMENT: EXECUTIVE LEADERSHIP -->
    <section class="container-width q-px-md q-mt-xl">
      <div class="text-center q-mb-xl">
        <h2 class="text-h4 text-weight-bold">Executive Leadership</h2>
        <div class="glow-divider mx-auto q-mt-sm"></div>
      </div>

      <div class="row q-col-gutter-xl justify-center q-mb-xl">
        <div v-for="(leader, index) in leadership" :key="index" class="col-12 col-sm-6 col-md-4">
          <q-card class="dark-card text-center q-pa-xl full-height flex column items-center executive-card">
            <!-- Image Wrapper Fixed for Perfect Circle -->
            <div class="image-wrapper q-mb-lg">
              <q-img :src="leader.img" :ratio="1" class="team-img" fit="cover" />
            </div>
            <div class="text-h5 text-weight-bold q-mt-sm">{{ leader.name }}</div>
            <div class="text-cyan-13 text-caption text-weight-bold q-mb-md text-uppercase letter-spacing">{{ leader.role }}</div>
            <p class="text-grey-5 text-body2 q-mb-lg">{{ leader.bio }}</p>

            <div class="flex q-gutter-sm justify-center q-mt-auto">
              <q-btn round outline size="sm" color="cyan-13" icon="fa-brands fa-linkedin-in" />
              <q-btn round outline size="sm" color="cyan-13" icon="mail" />
            </div>
          </q-card>
        </div>
      </div>
    </section>

    <!-- DEPARTMENT: ENGINEERING & DEVELOPMENT -->
    <section class="container-width q-px-md q-mt-xl">
      <div class="text-center q-mb-xl">
        <h2 class="text-h4 text-weight-bold">Engineering & Development</h2>
        <div class="glow-divider mx-auto q-mt-sm"></div>
      </div>

      <div class="row q-col-gutter-lg justify-center q-mb-xl">
        <div v-for="(dev, index) in development" :key="index" class="col-12 col-sm-6 col-md-3">
          <q-card class="dark-card text-center q-pa-lg full-height flex column items-center standard-card">
            <!-- Image Wrapper Fixed for Perfect Circle -->
            <div class="image-wrapper q-mb-md">
              <q-img :src="dev.img" :ratio="1" class="team-img" fit="cover" />
            </div>
            <div class="text-h6 text-weight-bold q-mt-sm">{{ dev.name }}</div>
            <div class="text-purple-4 text-caption text-weight-bold q-mb-md text-uppercase">{{ dev.role }}</div>

            <div class="flex q-gutter-sm justify-center q-mt-auto">
              <q-btn round flat size="sm" color="grey-5" icon="fa-brands fa-linkedin" class="hover-cyan" />
              <q-btn round flat size="sm" color="grey-5" icon="fa-brands fa-github" class="hover-cyan" />
            </div>
          </q-card>
        </div>
      </div>
    </section>

    <!-- DEPARTMENT: MARKETING & STRATEGY -->
    <section class="container-width q-px-md q-mt-xl q-pb-xl">
      <div class="text-center q-mb-xl">
        <h2 class="text-h4 text-weight-bold">Marketing & Strategy</h2>
        <div class="glow-divider mx-auto q-mt-sm"></div>
      </div>

      <div class="row q-col-gutter-lg justify-center">
        <div v-for="(marketer, index) in marketing" :key="index" class="col-12 col-sm-6 col-md-3">
          <q-card class="dark-card text-center q-pa-lg full-height flex column items-center standard-card">
            <!-- Image Wrapper Fixed for Perfect Circle -->
            <div class="image-wrapper q-mb-md">
              <q-img :src="marketer.img" :ratio="1" class="team-img" fit="cover" />
            </div>
            <div class="text-h6 text-weight-bold q-mt-sm">{{ marketer.name }}</div>
            <div class="text-teal-4 text-caption text-weight-bold q-mb-md text-uppercase">{{ marketer.role }}</div>

            <div class="flex q-gutter-sm justify-center q-mt-auto">
              <q-btn round flat size="sm" color="grey-5" icon="fa-brands fa-linkedin" class="hover-cyan" />
              <q-btn round flat size="sm" color="grey-5" icon="campaign" class="hover-cyan" />
            </div>
          </q-card>
        </div>
      </div>
    </section>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'

// Executive Leadership Data
const leadership = ref([
  {
    name: 'John Doe',
    role: 'Chief Executive Officer (CEO)',
    bio: 'Visionary leader driving global scale and enterprise partnerships.',
    img: 'https://cdn.quasar.dev/img/avatar.png' // আপনার বাকি ছবিগুলো না থাকলে এরর এড়াতে ডামি লিংক দেওয়া হলো
  },
  {
    name: 'Jane Smith',
    role: 'Chief Technology Officer (CTO)',
    bio: 'Architecting scalable cloud infrastructure and quantum-ready engines.',
    img: 'https://cdn.quasar.dev/img/avatar3.jpg'
  }
])

// Development Team Data
const development = ref([
  {
    name: 'Kazi Emran',
    role: 'Frontend & System Architect',
    // Webpack-এ src/assets থেকে ছবি লোড করার সঠিক নিয়ম: require ব্যবহার করা
    img: require('assets/kazi.jpeg')
  },
  {
    name: 'Alpha Node',
    role: 'Backend API Developer',
    img: 'https://cdn.quasar.dev/img/avatar2.jpg'
  },
  {
    name: 'Beta Code',
    role: 'Full Stack Engineer',
    img: 'https://cdn.quasar.dev/img/avatar4.jpg'
  }
])

// Marketing & Strategy Team Data
const marketing = ref([
  {
    name: 'Gamma Reach',
    role: 'Digital Marketing Lead',
    img: require('assets/kazi.jpeg')
  },
  {
    name: 'Delta Growth',
    role: 'SEO & Content Strategist',
    img: 'https://cdn.quasar.dev/img/avatar6.jpg'
  },
  {
    name: 'Sigma Design',
    role: 'UI/UX & Graphic Designer',
    img: 'https://cdn.quasar.dev/img/avatar.png'
  }
])
</script>

<style scoped>
.dark-page { background-color: #050b14; font-family: 'Roboto', sans-serif; min-height: 100vh; }
.container-width { max-width: 1200px; margin: 0 auto; }
.max-w-800 { max-width: 800px; margin: 0 auto; }
.z-2 { z-index: 2; position: relative; }
.mx-auto { margin-left: auto; margin-right: auto; }
.letter-spacing { letter-spacing: 1px; }

.hero-header { min-height: 40vh; border-bottom: 1px solid rgba(0, 242, 254, 0.1); }
.grid-overlay {
  position: absolute; top: 0; left: 0; right: 0; bottom: 0;
  background-image: linear-gradient(rgba(0, 242, 254, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 242, 254, 0.03) 1px, transparent 1px);
  background-size: 40px 40px; z-index: 1;
}
.gradient-text { background: linear-gradient(90deg, #00f2fe 0%, #4facfe 50%, #00c6ff 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }

.glow-divider {
  width: 80px;
  height: 4px;
  background: #00f2fe;
  border-radius: 2px;
  box-shadow: 0 0 15px rgba(0, 242, 254, 0.6);
}

/* Base Card Styling */
.dark-card {
  background: #091322;
  border: 1px solid rgba(0, 242, 254, 0.15);
  border-radius: 16px;
  transition: all 0.4s ease;
}

/* Hover Effects */
.executive-card:hover {
  transform: translateY(-8px);
  border-color: rgba(0, 242, 254, 0.6);
  box-shadow: 0 15px 35px rgba(0, 242, 254, 0.2);
}
.standard-card:hover {
  transform: translateY(-5px);
  border-color: rgba(171, 71, 188, 0.5);
  box-shadow: 0 10px 25px rgba(171, 71, 188, 0.15);
}

/*
 * FIXED: Image Wrapper & Glow to Ensure Perfect Circle
 */
.image-wrapper {
  width: 140px;
  height: 140px;
  border-radius: 50% !important; /* Force circle on wrapper */
  padding: 4px;
  background: linear-gradient(145deg, #00f2fe, #ab47bc);
  box-shadow: 0 0 20px rgba(0, 242, 254, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.team-img {
  width: 100%;
  height: 100%;
  border-radius: 50% !important; /* Force circle on inner image */
  border: 4px solid #050b14;
  background-color: #030810;
  overflow: hidden;
}

.hover-cyan:hover { color: #00f2fe !important; transform: scale(1.1); transition: all 0.2s; }
</style>
