<script setup lang="ts">
useRevealAnimation()

const testimonials = [
  {
    quote: 'A Vanessa transformou completamente nosso apartamento. Cada detalhe foi pensado com cuidado, o resultado superou todas as expectativas.',
    author: 'Mariana Costa',
    role: 'Cliente — Apartamento Residencial, SP',
    initial: 'M',
  },
  {
    quote: 'Profissionalismo e sensibilidade únicos. Nosso escritório ficou exatamente como imaginávamos — funcional, elegante e acolhedor.',
    author: 'Ricardo Almeida',
    role: 'Cliente — Escritório Corporativo, SP',
    initial: 'R',
  },
  {
    quote: 'A consultoria foi um investimento valioso. Em poucas horas, a Vanessa me deu clareza sobre o que o espaço precisava. Resultado incrível.',
    author: 'Fernanda Oliveira',
    role: 'Cliente — Consultoria Residencial, Campinas',
    initial: 'F',
  },
]

const current = ref(0)
const activeTestimonial = computed(() => testimonials[current.value]!)

function prev() { current.value = (current.value - 1 + testimonials.length) % testimonials.length }
function next() { current.value = (current.value + 1) % testimonials.length }
</script>

<template>
  <section class="section-padding bg-charcoal/95 overflow-hidden">
    <div class="max-w-7xl mx-auto px-6 lg:px-12">

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        <!-- Left: heading -->
        <div>
          <div class="flex items-center gap-4 mb-8 reveal">
            <span class="divider-gold" />
            <span class="font-body text-[0.65rem] tracking-widest3 uppercase text-wood/60">Depoimentos</span>
          </div>
          <h2
            class="font-display text-ivory leading-tight reveal"
            style="font-size: clamp(2.4rem, 5vw, 3.8rem); font-weight: 300;"
          >
            O que dizem<br />
            <em class="not-italic font-semibold">nossos clientes</em>
          </h2>
          <p class="font-body text-wood/50 text-[0.9rem] leading-relaxed mt-6 max-w-sm reveal">
            A satisfação de cada cliente é a maior prova do nosso trabalho.
          </p>
        </div>

        <!-- Right: testimonial card -->
        <div class="reveal">
          <Transition name="fade-quote" mode="out-in">
            <div :key="current" class="bg-natural/5 border border-natural/10 p-8 lg:p-10 relative">
              <!-- Quote mark -->
              <div class="font-display text-rosewood/20 text-8xl leading-none absolute top-4 right-8 select-none">"</div>

              <p class="font-display text-natural/80 text-xl lg:text-2xl font-light leading-relaxed mb-8 relative z-10">
                "{{ activeTestimonial.quote }}"
              </p>

              <div class="flex items-center gap-4">
                <div class="w-10 h-10 rounded-full bg-rosewood/20 border border-rosewood/30 flex items-center justify-center flex-shrink-0">
                  <span class="font-display text-rosewood text-sm">{{ activeTestimonial.initial }}</span>
                </div>
                <div>
                  <div class="font-body text-natural text-sm font-medium">{{ activeTestimonial.author }}</div>
                  <div class="font-body text-wood/50 text-[0.72rem]">{{ activeTestimonial.role }}</div>
                </div>
              </div>

              <!-- Navigation -->
              <div class="flex items-center gap-4 mt-8 pt-6 border-t border-natural/10">
                <button
                  class="w-9 h-9 border border-natural/20 flex items-center justify-center text-wood/60 hover:border-rosewood hover:text-rosewood transition-colors duration-300"
                  @click="prev"
                  aria-label="Depoimento anterior"
                >
                  <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                    <path d="M13 7H1M6 2L1 7l5 5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </button>
                <div class="flex gap-1.5">
                  <button
                    v-for="(_, i) in testimonials"
                    :key="i"
                    class="h-px transition-all duration-300"
                    :class="i === current ? 'w-6 bg-rosewood' : 'w-3 bg-natural/20'"
                    @click="current = i"
                  />
                </div>
                <button
                  class="w-9 h-9 border border-natural/20 flex items-center justify-center text-wood/60 hover:border-rosewood hover:text-rosewood transition-colors duration-300"
                  @click="next"
                  aria-label="Próximo depoimento"
                >
                  <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                    <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.fade-quote-enter-active,
.fade-quote-leave-active {
  transition: opacity 0.35s ease, transform 0.35s ease;
}
.fade-quote-enter-from { opacity: 0; transform: translateX(16px); }
.fade-quote-leave-to  { opacity: 0; transform: translateX(-16px); }
</style>
