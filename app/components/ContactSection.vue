<script setup lang="ts">
useRevealAnimation()

const form = reactive({
  name: '',
  email: '',
  phone: '',
  service: '',
  message: '',
})

const submitted = ref(false)
const loading = ref(false)

async function handleSubmit() {
  loading.value = true
  // Simulate submission — replace with real API call
  await new Promise(resolve => setTimeout(resolve, 1200))
  submitted.value = true
  loading.value = false
}
</script>

<template>
  <section id="contato" class="section-padding bg-cream overflow-hidden">
    <div class="max-w-7xl mx-auto px-6 lg:px-12">

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

        <!-- Info column -->
        <div>
          <div class="flex items-center gap-4 mb-8 reveal">
            <span class="divider-gold" />
            <span class="font-body text-[0.65rem] tracking-widest3 uppercase text-stone">Fale conosco</span>
          </div>

          <h2
            class="font-display text-charcoal leading-tight mb-6 reveal"
            style="font-size: clamp(2.4rem, 5vw, 3.8rem); font-weight: 300;"
          >
            Vamos criar<br />
            <em class="not-italic font-semibold">juntos</em>
          </h2>

          <p class="font-body text-graphite/70 leading-relaxed mb-10 reveal text-[0.95rem]">
            Conte-nos sobre o seu projeto. Agende uma conversa sem compromisso e descubra como podemos transformar seu espaço.
          </p>

          <!-- Contact details -->
          <div class="space-y-6 reveal">
            <div
              v-for="item in [
                { icon: '✦', label: 'WhatsApp', value: '+55 (11) 99999-9999', href: 'https://wa.me/5511999999999' },
                { icon: '◈', label: 'E-mail', value: 'contato@studiobolzoni.com.br', href: 'mailto:contato@studiobolzoni.com.br' },
                { icon: '◇', label: 'Instagram', value: '@studiobolzoni', href: 'https://instagram.com/studiobolzoni' },
              ]"
              :key="item.label"
            >
              <a :href="item.href" class="flex items-start gap-4 group">
                <span class="text-rosewood text-sm mt-0.5">{{ item.icon }}</span>
                <div>
                  <div class="font-body text-[0.6rem] tracking-widest uppercase text-stone mb-0.5">{{ item.label }}</div>
                  <div class="font-body text-graphite text-sm group-hover:text-rosewood transition-colors duration-300">{{ item.value }}</div>
                </div>
              </a>
            </div>
          </div>

          <!-- Decorative quote -->
          <blockquote class="mt-16 border-l-2 border-rosewood/40 pl-6 reveal">
            <p class="font-display text-charcoal/60 text-xl font-light italic leading-relaxed">
              "Espero que vocês se sintam em casa e venham sempre me visitar!"
            </p>
            <footer class="font-body text-[0.65rem] tracking-widest uppercase text-stone mt-3">— Nicole Bolzoni</footer>
          </blockquote>
        </div>

        <!-- Form column -->
        <div class="reveal">
          <Transition name="fade-form" mode="out-in">
            <!-- Success state -->
            <div v-if="submitted" class="flex flex-col items-center justify-center h-full text-center py-20">
              <div class="text-rosewood text-4xl mb-6">◈</div>
              <h3 class="font-display text-charcoal text-3xl font-light mb-3">Mensagem enviada!</h3>
              <p class="font-body text-graphite/60 text-sm leading-relaxed max-w-xs">
                Obrigada pelo contato. Entrarei em breve para conversarmos sobre o seu projeto.
              </p>
              <button
                class="btn-primary mt-8"
                @click="submitted = false; Object.assign(form, { name: '', email: '', phone: '', service: '', message: '' })"
              >
                Nova mensagem
              </button>
            </div>

            <!-- Form -->
            <form v-else class="space-y-5" @submit.prevent="handleSubmit">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label class="form-label">Nome *</label>
                  <input v-model="form.name" type="text" required placeholder="Seu nome completo" class="form-input" />
                </div>
                <div>
                  <label class="form-label">Telefone</label>
                  <input v-model="form.phone" type="tel" placeholder="(11) 99999-9999" class="form-input" />
                </div>
              </div>

              <div>
                <label class="form-label">E-mail *</label>
                <input v-model="form.email" type="email" required placeholder="seu@email.com" class="form-input" />
              </div>

              <div>
                <label class="form-label">Serviço de interesse</label>
                <select v-model="form.service" class="form-input">
                  <option value="">Selecione um serviço...</option>
                  <option value="projeto">Projeto de Interiores</option>
                  <option value="consultoria">Consultoria de Interiores</option>
                  <option value="obra">Gerenciamento de Obra</option>
                </select>
              </div>

              <div>
                <label class="form-label">Mensagem *</label>
                <textarea
                  v-model="form.message"
                  required
                  rows="5"
                  placeholder="Conte um pouco sobre o seu espaço e o que está buscando..."
                  class="form-input resize-none"
                />
              </div>

              <button
                type="submit"
                class="btn-primary w-full justify-center"
                :disabled="loading"
              >
                <span v-if="loading" class="animate-spin text-xs">◈</span>
                <span>{{ loading ? 'Enviando...' : 'Enviar mensagem' }}</span>
                <svg v-if="!loading" width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </button>
            </form>
          </Transition>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.form-label {
  @apply block font-body text-[0.6rem] tracking-widest uppercase text-stone mb-1.5;
}
.form-input {
  @apply w-full bg-natural border border-wood/40 text-charcoal font-body text-sm px-4 py-3
    placeholder:text-graphite/30 focus:outline-none focus:border-rosewood transition-colors duration-200;
  font-weight: 300;
}

.fade-form-enter-active,
.fade-form-leave-active {
  transition: opacity 0.3s ease;
}
.fade-form-enter-from,
.fade-form-leave-to {
  opacity: 0;
}
</style>
