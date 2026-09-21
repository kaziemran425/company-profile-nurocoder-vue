<template>
  <q-layout view="lHh Lpr lFf" class="bg-dark text-white">
    <!-- 1. TOP NAVIGATION HEADER -->
    <q-header elevated class="bg-dark-header text-white border-bottom-cyan">
      <q-toolbar>
        <q-btn
          flat
          dense
          round
          icon="menu"
          aria-label="Menu"
          color="cyan-13"
          @click="toggleLeftDrawer"
        />

        <q-toolbar-title class="text-weight-bolder text-cyan-13">
          NEURO CODERS
        </q-toolbar-title>

        <!-- Navbar Links -->
        <div class="q-gutter-xs gt-xs row items-center">
          <q-btn flat label="Home" to="/" class="nav-btn" />

          <!-- Services Dropdown -->
          <q-btn-dropdown flat label="Service Area" auto-close class="nav-btn">
            <q-list style="min-width: 220px" class="bg-dark-card text-white">

              <q-separator dark />
              <q-item clickable v-ripple to="/our-service/software">
                <q-item-section avatar>
                  <q-icon name="developer_mode" color="cyan-13" />
                </q-item-section>
                <q-item-section>Software Development</q-item-section>
              </q-item>
              <q-item clickable v-ripple to="/our-service/website">
                <q-item-section avatar>
                  <q-icon name="language" color="cyan-13" />
                </q-item-section>
                <q-item-section>Website Development</q-item-section>
              </q-item>
              <q-item clickable v-ripple to="/our-service/business">
                <q-item-section avatar>
                  <q-icon name="trending_up" color="cyan-13" />
                </q-item-section>
                <q-item-section>Business Development</q-item-section>
              </q-item>
              <q-item clickable v-ripple to="/our-service/advertising">
                <q-item-section avatar>
                  <q-icon name="campaign" color="cyan-13" />
                </q-item-section>
                <q-item-section>Digital Advertising</q-item-section>
              </q-item>
              <q-item clickable v-ripple to="/our-service/marketing">
                <q-item-section avatar>
                  <q-icon name="storefront" color="cyan-13" />
                </q-item-section>
                <q-item-section>Digital Marketing</q-item-section>
              </q-item>
            </q-list>
          </q-btn-dropdown>

          <q-btn flat label="Our Clients" to="/our-client" class="nav-btn" />
          <q-btn flat label="Expert Team" to="/expert-team" class="nav-btn" />
          <q-btn flat label="Contact" to="/contact-us" class="nav-btn" />
          <q-btn flat label="Career" to="/careers" class="nav-btn" />
        </div>
      </q-toolbar>
    </q-header>

    <!-- 2. SIDEBAR DRAWER -->
    <q-drawer v-model="leftDrawerOpen" bordered dark class="bg-dark-drawer text-white">
      <q-list class="q-py-md">
        <q-item-label header class="text-cyan-13 text-weight-bold letter-spacing">
          NAVIGATION LINKS
        </q-item-label>

        <q-item clickable v-ripple to="/" exact active-class="text-cyan-13 bg-dark-active" class="drawer-item">
          <q-item-section avatar>
            <q-icon name="home" />
          </q-item-section>
          <q-item-section class="text-weight-medium">Home</q-item-section>
        </q-item>

        <!-- Services Expansion Menu -->
        <q-expansion-item
          icon="build"
          label="Service Area"
          header-class="drawer-item text-weight-medium"
          dark
          default-opened
        >
          <q-list class="q-pl-md">
            <q-item clickable v-ripple to="/our-service" active-class="text-cyan-13" class="drawer-item">
              <q-item-section avatar>
                <q-icon name="dashboard" />
              </q-item-section>
              <q-item-section>All Services</q-item-section>
            </q-item>
            <q-item clickable v-ripple to="/our-service/software" active-class="text-cyan-13" class="drawer-item">
              <q-item-section avatar>
                <q-icon name="developer_mode" />
              </q-item-section>
              <q-item-section>Software Development</q-item-section>
            </q-item>
            <q-item clickable v-ripple to="/our-service/website" active-class="text-cyan-13" class="drawer-item">
              <q-item-section avatar>
                <q-icon name="language" />
              </q-item-section>
              <q-item-section>Website Development</q-item-section>
            </q-item>
            <q-item clickable v-ripple to="/our-service/business" active-class="text-cyan-13" class="drawer-item">
              <q-item-section avatar>
                <q-icon name="trending_up" />
              </q-item-section>
              <q-item-section>Business Development</q-item-section>
            </q-item>
            <q-item clickable v-ripple to="/our-service/advertising" active-class="text-cyan-13" class="drawer-item">
              <q-item-section avatar>
                <q-icon name="campaign" />
              </q-item-section>
              <q-item-section>Digital Advertising</q-item-section>
            </q-item>
            <q-item clickable v-ripple to="/our-service/marketing" active-class="text-cyan-13" class="drawer-item">
              <q-item-section avatar>
                <q-icon name="storefront" />
              </q-item-section>
              <q-item-section>Digital Marketing</q-item-section>
            </q-item>
          </q-list>
        </q-expansion-item>

        <q-item clickable v-ripple to="/our-clients" active-class="text-cyan-13 bg-dark-active" class="drawer-item">
          <q-item-section avatar>
            <q-icon name="people" />
          </q-item-section>
          <q-item-section class="text-weight-medium">Our Clients</q-item-section>
        </q-item>

        <q-item clickable v-ripple to="/expert-team" active-class="text-cyan-13 bg-dark-active" class="drawer-item">
          <q-item-section avatar>
            <q-icon name="groups" />
          </q-item-section>
          <q-item-section class="text-weight-medium">Expert Team</q-item-section>
        </q-item>

        <q-item clickable v-ripple to="/contact-us" active-class="text-cyan-13 bg-dark-active" class="drawer-item">
          <q-item-section avatar>
            <q-icon name="contact_mail" />
          </q-item-section>
          <q-item-section class="text-weight-medium">Contact</q-item-section>
        </q-item>

        <q-item clickable v-ripple to="/careers" active-class="text-cyan-13 bg-dark-active" class="drawer-item">
          <q-item-section avatar>
            <q-icon name="work" />
          </q-item-section>
          <q-item-section class="text-weight-medium">Career</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <!-- 3. MAIN PAGE CONTAINER -->
    <q-page-container>
      <router-view />
    </q-page-container>

    <!-- 4. GLOBAL FOOTER SECTION -->
    <footer class="footer-section q-pa-xl text-left bg-dark-footer border-top-cyan">
      <div class="container-width row q-col-gutter-xl">
        <!-- Col 1: Logo & Network -->
        <div class="col-12 col-md-3">
          <div class="text-h5 text-weight-bolder text-cyan-13 q-mb-xs">NEURO CODERS</div>
          <div class="text-caption text-grey-5 q-mb-md">SECURITY & FUTURE TECH SPECIALIST</div>

          <div class="text-overline text-grey-4">GLOBAL NETWORK</div>
          <div class="q-gutter-xs q-mt-xs">
            <q-btn round flat icon="thumb_up" color="cyan-13" size="sm" class="footer-social-btn" />
            <q-btn round flat icon="business_center" color="cyan-13" size="sm" class="footer-social-btn" />
            <q-btn round flat icon="tag" color="cyan-13" size="sm" class="footer-social-btn" />
            <q-btn round flat icon="play_arrow" color="cyan-13" size="sm" class="footer-social-btn" />
          </div>
          <div class="text-caption text-grey-4 q-mt-md flex items-center">
            <q-icon name="email" color="cyan-13" class="q-mr-xs" /> contact@neurocoders.com
          </div>
        </div>

        <!-- Col 2: Service Area -->
        <div class="col-12 col-sm-6 col-md-3">
          <div class="text-subtitle1 text-weight-bold q-mb-md text-white">Service Area</div>
          <div class="text-caption text-grey-4 column q-gutter-y-xs">
            <div class="footer-link" @click="$router.push('/our-service/software')">Software Development</div>
            <div class="footer-link" @click="$router.push('/our-service/website')">Website Development</div>
            <div class="footer-link" @click="$router.push('/our-service/business')">Business Development</div>
            <div class="footer-link" @click="$router.push('/our-service/advertising')">Digital Advertising</div>
            <div class="footer-link" @click="$router.push('/our-service/marketing')">Digital Marketing</div>
          </div>
        </div>

        <!-- Col 3: Core Tech Stack -->
        <div class="col-12 col-sm-6 col-md-3">
          <div class="text-subtitle1 text-weight-bold q-mb-md text-white">Core Tech Stack</div>
          <div class="row q-col-gutter-xs">
            <div class="col-6"><q-chip dense outline color="cyan-13" text-color="white" label="Vue 3" class="full-width text-center tech-chip" /></div>
            <div class="col-6"><q-chip dense outline color="cyan-13" text-color="white" label="Node JS" class="full-width text-center tech-chip" /></div>
            <div class="col-6"><q-chip dense outline color="cyan-13" text-color="white" label="Angular" class="full-width text-center tech-chip" /></div>
            <div class="col-6"><q-chip dense outline color="cyan-13" text-color="white" label="TensorFlow" class="full-width text-center tech-chip" /></div>
            <div class="col-6"><q-chip dense outline color="cyan-13" text-color="white" label="Python" class="full-width text-center tech-chip" /></div>
            <div class="col-6"><q-chip dense outline color="cyan-13" text-color="white" label="Postgres" class="full-width text-center tech-chip" /></div>
          </div>
        </div>

        <!-- Col 4: Command Centers -->
        <div class="col-12 col-md-3">
          <div class="text-subtitle1 text-weight-bold q-mb-md text-white">Command Centers</div>
          <div class="text-caption text-grey-4 q-mb-sm">📍 Dhaka Base</div>
          <q-btn outline color="cyan-13" size="xs" label="Maps ↗" class="q-mb-md footer-map-btn" />

          <div class="text-caption text-grey-4 q-mb-sm">📍 Global HQ</div>
          <q-btn outline color="cyan-13" size="xs" label="Maps ↗" class="footer-map-btn" />
        </div>
      </div>
    </footer>
  </q-layout>
</template>

<script>
import { ref } from 'vue'

export default {
  name: 'MainLayout',
  setup () {
    const leftDrawerOpen = ref(false)

    return {
      leftDrawerOpen,
      toggleLeftDrawer () {
        leftDrawerOpen.value = !leftDrawerOpen.value
      }
    }
  }
}
</script>

<style scoped>
.bg-dark {
  background-color: #050b14;
}

.bg-dark-header {
  background-color: #030810;
}

.bg-dark-drawer {
  background-color: #050b14 !important;
}

.bg-dark-card {
  background-color: #091322;
}

.bg-dark-footer {
  background-color: #02050a;
}

.bg-dark-active {
  background-color: rgba(0, 242, 254, 0.1);
  border-right: 3px solid #00f2fe;
}

.container-width {
  max-width: 1200px;
  margin: 0 auto;
}

.border-bottom-cyan {
  border-bottom: 1px solid rgba(0, 242, 254, 0.2);
}

.border-top-cyan {
  border-top: 1px solid rgba(0, 242, 254, 0.2);
}

.letter-spacing {
  letter-spacing: 1.5px;
}

.nav-btn {
  font-weight: 500;
  letter-spacing: 0.5px;
  transition: all 0.3s ease;
}

.nav-btn:hover {
  text-shadow: 0 0 10px rgba(0, 242, 254, 0.6);
}

.drawer-item {
  color: #b0bec5;
  transition: all 0.3s ease;
}

.drawer-item:hover {
  color: #ffffff;
  background-color: rgba(0, 242, 254, 0.05);
  padding-left: 20px;
}

.footer-link {
  cursor: pointer;
  transition: color 0.3s ease;
}
.footer-link:hover {
  color: #00f2fe !important;
}

.footer-social-btn:hover {
  background: rgba(0, 242, 254, 0.1);
  box-shadow: 0 0 10px rgba(0, 242, 254, 0.3);
}

.tech-chip {
  background: rgba(0, 242, 254, 0.05);
}
.tech-chip:hover {
  background: rgba(0, 242, 254, 0.2);
  box-shadow: 0 0 8px rgba(0, 242, 254, 0.4);
}

.footer-map-btn {
  transition: all 0.3s ease;
}
.footer-map-btn:hover {
  box-shadow: 0 0 10px rgba(0, 242, 254, 0.4);
}
</style>
