<template>
  <q-page class="dark-page text-white q-pb-xl relative-position">
    <!-- Background Tech Grid -->
    <div class="grid-overlay"></div>

    <section class="container-width q-px-md q-pt-xl q-mt-xl relative-position z-2">
      <div class="row q-col-gutter-xl items-center">

        <!-- Left: Contact Info -->
        <div class="col-12 col-md-5">
          <q-chip outline color="cyan-13" class="q-mb-md text-weight-bold" icon="radar">
            SECURE CHANNEL
          </q-chip>
          <h1 class="text-h2 text-weight-bolder q-mt-none q-mb-md">
            Initialize <span class="gradient-text">Contact</span>
          </h1>
          <p class="text-grey-4 text-body1 q-mb-xl line-height-relaxed">
            Deploy your requirements through our secure terminal. Our executives will analyze your request and establish a connection shortly.
          </p>

          <div class="q-gutter-y-lg">
            <div class="flex items-center info-row q-pa-sm">
              <div class="icon-box cyan-glow q-mr-md"><q-icon name="location_on" color="cyan-13" size="sm" /></div>
              <div>
                <div class="text-weight-bold text-subtitle1">Command HQ</div>
                <div class="text-grey-5">84/7 west bashantek, dhaka cant. 1206, Dhaka , Bangladesh</div>
              </div>
            </div>
            <div class="flex items-center info-row q-pa-sm">
              <div class="icon-box cyan-glow q-mr-md"><q-icon name="mail" color="cyan-13" size="sm" /></div>
              <div>
                <div class="text-weight-bold text-subtitle1">Encrypted Mail</div>
                <div class="text-grey-5">kaziemran425@gmail.com</div>
              </div>
            </div>
            <div class="flex items-center info-row q-pa-sm">
              <div class="icon-box cyan-glow q-mr-md"><q-icon name="phone" color="cyan-13" size="sm" /></div>
              <div>
                <div class="text-weight-bold text-subtitle1">Direct Line</div>
                <div class="text-grey-5">01677804254</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: Smart Contact Form -->
        <div class="col-12 col-md-7">
          <q-card class="dark-card glass-panel q-pa-xl form-container">
            <div class="flex justify-between items-center q-mb-lg">
              <h3 class="text-h5 text-weight-bold q-my-none text-white">Transmission Form</h3>
              <q-icon name="memory" color="cyan-13" size="md" class="pulse-icon" />
            </div>

            <q-form @submit="onSubmit" class="q-gutter-md">
              <!-- Name Input -->
              <q-input
                dark
                outlined
                v-model="form.name"
                label="System ID (Your Name)"
                color="cyan-13"
                bg-color="input-dark"
                :rules="[val => !!val || 'System ID is required']"
                lazy-rules
              >
                <template v-slot:prepend>
                  <q-icon name="person" color="cyan-13" />
                </template>
              </q-input>

              <!-- Email Input -->
              <q-input
                dark
                outlined
                v-model="form.email"
                type="email"
                label="Return Node (Email Address)"
                color="cyan-13"
                bg-color="input-dark"
                :rules="[
                  val => !!val || 'Return Node is required',
                  val => /.+@.+\..+/.test(val) || 'Invalid Node address format'
                ]"
                lazy-rules
              >
                <template v-slot:prepend>
                  <q-icon name="alternate_email" color="cyan-13" />
                </template>
              </q-input>

              <!-- Message Input -->
              <q-input
                dark
                outlined
                v-model="form.message"
                type="textarea"
                label="Data Payload (Message)"
                color="cyan-13"
                bg-color="input-dark"
                rows="5"
                :rules="[val => !!val || 'Data payload cannot be empty']"
                lazy-rules
              >
                <template v-slot:prepend>
                  <q-icon name="chat" color="cyan-13" />
                </template>
              </q-input>

              <!-- Submit Button -->
              <div class="q-mt-lg">
                <q-btn
                  unelevated
                  color="cyan-13"
                  text-color="dark"
                  label="TRANSMIT DATA"
                  type="submit"
                  icon-right="send"
                  class="full-width action-btn text-weight-bolder"
                  size="lg"
                  :loading="isSubmitting"
                >
                  <template v-slot:loading>
                    <q-spinner-puff class="on-left" />
                    Transmitting...
                  </template>
                </q-btn>
              </div>
            </q-form>
          </q-card>
        </div>

      </div>
    </section>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useQuasar } from 'quasar'

const $q = useQuasar()
const WHATSAPP_NUMBER = '8801677804254'

const form = ref({
  name: '',
  email: '',
  message: ''
})

const isSubmitting = ref(false)

const onSubmit = async () => {
  isSubmitting.value = true

  const payloadText = [
    '*New Transmission*',
    `Name: ${form.value.name.trim()}`,
    `Email: ${form.value.email.trim()}`,
    `Message: ${form.value.message.trim()}`
  ].join('\n')

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(payloadText)}`

  await new Promise(resolve => setTimeout(resolve, 400))

  const openedWindow = window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  if (!openedWindow) {
    window.location.href = whatsappUrl
  }

  isSubmitting.value = false

  $q.notify({
    color: 'cyan-13',
    textColor: 'dark',
    icon: 'task_alt',
    message: 'Redirecting to WhatsApp with your payload.',
    position: 'top-right',
    timeout: 3000,
    classes: 'notify-glow'
  })

  form.value = {
    name: '',
    email: '',
    message: ''
  }
}
</script>

<style scoped>
.dark-page {
  background-color: #050b14;
  font-family: 'Roboto', sans-serif;
  min-height: 100vh;
}

.container-width { max-width: 1200px; margin: 0 auto; }
.z-2 { z-index: 2; }
.line-height-relaxed { line-height: 1.6; }

/* Grid Background */
.grid-overlay {
  position: absolute; top: 0; left: 0; right: 0; bottom: 0;
  background-image: linear-gradient(rgba(0, 242, 254, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 242, 254, 0.03) 1px, transparent 1px);
  background-size: 40px 40px; z-index: 1;
}

.gradient-text {
  background: linear-gradient(90deg, #00f2fe 0%, #4facfe 50%, #00c6ff 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Glass Card */
.dark-card {
  background: #091322;
  border: 1px solid rgba(0, 242, 254, 0.2);
  border-radius: 20px;
}
.glass-panel {
  background: rgba(9, 19, 34, 0.6);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.6), inset 0 0 0 1px rgba(0, 242, 254, 0.1);
}
.form-container {
  transition: transform 0.3s ease;
}
.form-container:hover {
  box-shadow: 0 20px 40px rgba(0, 242, 254, 0.1), inset 0 0 0 1px rgba(0, 242, 254, 0.3);
}

/* Icons and Hover Info */
.info-row {
  border-radius: 8px;
  transition: background 0.3s ease;
}
.info-row:hover {
  background: rgba(0, 242, 254, 0.05);
}
.icon-box {
  width: 48px; height: 48px;
  border-radius: 12px;
  display: inline-flex; align-items: center; justify-content: center;
}
.cyan-glow {
  background: rgba(0, 242, 254, 0.05);
  border: 1px solid rgba(0, 242, 254, 0.3);
}

/* Form Inputs */
.bg-input-dark {
  background-color: #030810 !important;
}

/* Button */
.action-btn {
  border-radius: 8px;
  padding: 12px;
  transition: all 0.3s ease;
}
.action-btn:hover {
  box-shadow: 0 0 25px rgba(0, 242, 254, 0.6);
  transform: translateY(-2px);
}

.pulse-icon {
  animation: pulse 2s infinite;
}
@keyframes pulse {
  0% { text-shadow: 0 0 0 rgba(0, 242, 254, 0.4); }
  70% { text-shadow: 0 0 15px rgba(0, 242, 254, 0.8); }
  100% { text-shadow: 0 0 0 rgba(0, 242, 254, 0); }
}
</style>

<!-- Global CSS for Notify Plugin to match theme -->
<style>
.notify-glow {
  box-shadow: 0 0 20px rgba(0, 242, 254, 0.5) !important;
  border: 1px solid #00f2fe;
}
</style>
