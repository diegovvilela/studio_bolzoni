<script setup lang="ts">
const mounted = ref(false)

onMounted(() => { setTimeout(() => { mounted.value = true }, 100) })

function scrollToSection(href: string) {
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section
    id="inicio"
    class="relative min-h-screen flex items-end overflow-hidden bg-charcoal"
  >
    <!-- Background video -->
    <div class="absolute inset-0">
      <video
        src="/video-hero.mp4"
        autoplay
        muted
        playsinline
        preload="auto"
        class="w-full h-full object-cover opacity-80"
      />
      <!-- Gradient overlay -->
      <div class="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/70 to-charcoal/30" style="opacity: 0.25" />
      <div class="absolute inset-0 bg-gradient-to-r from-charcoal/60 via-charcoal/20 to-transparent" style="opacity: 0.25" />
    </div>

    <!-- Content -->
    <div class="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pb-24 pt-40 w-full">
      <div class="max-w-2xl">

        <!-- Logo -->
        <div
          class="mb-12 transition-all duration-700 delay-100"
          :class="mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
        >
          <img
            src="/logo-mark.png"
            alt="Studio Bolzoni"
            class="h-16 md:h-20 w-auto"
          />
        </div>

        <!-- Headline -->
        <h1
          class="font-display text-ivory leading-[1.05] transition-all duration-700 delay-200"
          :class="mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
          style="font-size: clamp(3.2rem, 8vw, 6rem); font-weight: 300;"
        >
          Espaços que<br />
          <em class="not-italic font-semibold text-ivory">contam histórias</em>
        </h1>

        <!-- Subtitle -->
        <p
          class="font-body text-ivory/55 mt-6 text-base leading-relaxed max-w-xl transition-all duration-700 delay-300"
          :class="mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
        >
          Projetos personalizados que unem funcionalidade e estética, com atenção a cada detalhe e foco nas necessidades únicas de cada cliente.
        </p>

        <!-- CTA Buttons -->
        <div
          class="flex flex-wrap gap-4 mt-10 transition-all duration-700 delay-500"
          :class="mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
        >
          <button class="btn-outline" @click="scrollToSection('#contato')">
            Iniciar Projeto
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
          <button
            class="font-body text-[0.7rem] tracking-widest uppercase text-ivory/50 hover:text-ivory transition-colors duration-300 flex items-center gap-3"
            @click="scrollToSection('#portfolio')"
          >
            Ver Portfólio
          </button>
        </div>
      </div>

      <!-- Stats bar -->
      <div
        class="mt-20 pt-8 border-t border-ivory/10 grid grid-cols-3 gap-8 max-w-lg transition-all duration-700 delay-700"
        :class="mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
      >
        <div v-for="stat in [
          { number: '7+', label: 'Anos de experiência' },
          { number: '150+', label: 'Projetos entregues' },
          { number: '100%', label: 'Personalizado' },
        ]" :key="stat.label">
          <div class="font-display text-ivory text-3xl font-light">{{ stat.number }}</div>
          <div class="font-body text-[0.6rem] tracking-widest uppercase text-ivory/40 mt-1">{{ stat.label }}</div>
        </div>
      </div>
    </div>

    <!-- Scroll indicator -->
    <div
      class="absolute bottom-8 right-8 md:right-12 flex flex-col items-center gap-3 transition-all duration-700 delay-1000"
      :class="mounted ? 'opacity-100' : 'opacity-0'"
    >
      <span class="font-body text-[0.55rem] tracking-widest3 uppercase text-ivory/30 whitespace-nowrap" style="transform: rotate(90deg) translateX(12px);">Rolar</span>
      <div class="w-px h-14 bg-gradient-to-b from-ivory/30 to-transparent animate-pulse" />
    </div>
  </section>
</template>
